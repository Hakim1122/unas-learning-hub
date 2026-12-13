/* AI BELAJAR V2 — on-device Android bridge + loopback-only desktop llama.cpp bridge. No cloud inference. */
(function () {
  "use strict";

  const MODEL_ID = "qwen3.5-2b-instruct-q4-k-m";
  const DESKTOP_API = "http://127.0.0.1:8080";
  let bridgeError = "";
  let lastError = "";

  function isNative() {
    return Boolean(window.Capacitor?.isNativePlatform?.());
  }

  async function nativePlugin() {
    const legacy = window.Capacitor?.Plugins?.LocalAi;
    if (legacy) return legacy;
    if (!isNative()) return null;
    try {
      const bridge = await import("./vendor/local-ai-plugin.mjs");
      return bridge.LocalAi || window.AIBelajarLocalAIPlugin?.LocalAi || null;
    } catch (error) {
      bridgeError = error?.message || String(error);
      console.error("AI BELAJAR: plugin bridge gagal dimuat", error);
      return null;
    }
  }

  async function desktopRequest(path, options = {}, timeoutMs = 2500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(DESKTOP_API + path, {
        ...options,
        mode: "cors",
        cache: "no-store",
        signal: controller.signal
      });
    } finally {
      clearTimeout(timer);
    }
  }

  async function desktopStatus() {
    try {
      const response = await desktopRequest("/health");
      if (!response.ok) throw new Error("llama-server merespons HTTP " + response.status);
      const health = await response.json().catch(() => ({}));
      return {
        available: true,
        loaded: true,
        modelId: MODEL_ID,
        state: "desktop-server-ready",
        message: health?.status || "Server AI lokal aktif di komputer ini."
      };
    } catch (error) {
      return {
        available: false,
        loaded: false,
        modelId: MODEL_ID,
        state: "desktop-server-offline",
        message: error?.name === "AbortError"
          ? "Pemeriksaan server AI lokal melewati batas waktu."
          : "Server AI lokal belum aktif di 127.0.0.1:8080. Jalankan scripts/start-desktop-ai.ps1 setelah menyiapkan llama-server dan model Qwen."
      };
    }
  }

  async function getStatus() {
    const plugin = await nativePlugin();
    if (!plugin) {
      if (!isNative()) return desktopStatus();
      return {
        available: false,
        loaded: false,
        modelId: MODEL_ID,
        state: "plugin-bridge-error",
        message: bridgeError || "Plugin AI lokal belum terpasang pada aplikasi ini."
      };
    }

    try {
      const status = await plugin.getStatus();
      if (status?.loaded) lastError = "";
      return {
        available: Boolean(status?.available),
        loaded: Boolean(status?.loaded),
        modelId: status?.modelId || MODEL_ID,
        state: status?.state || "unknown",
        message: lastError || status?.message || ""
      };
    } catch (error) {
      return {
        available: false,
        loaded: false,
        modelId: MODEL_ID,
        state: "runtime-error",
        message: error?.message || "Status mesin AI lokal tidak dapat dibaca."
      };
    }
  }

  async function load() {
    const plugin = await nativePlugin();
    if (!plugin) {
      if (!isNative()) {
        const status = await desktopStatus();
        if (status.available) return status;
        throw new Error(status.message);
      }
      throw new Error("Plugin AI lokal belum terpasang.");
    }
    try { const result = await plugin.load(); lastError = ""; return result; }
    catch (error) { lastError = error?.message || String(error); throw error; }
  }

  async function unload() {
    const plugin = await nativePlugin();
    if (plugin && typeof plugin.unload === "function") { await plugin.unload(); lastError = ""; }
  }

  async function generateDesktop({ prompt, context = [], systemPrompt, maxTokens = 900, temperature = 0.3 }) {
    const sourceContext = Array.isArray(context) && context.length
      ? "\n\nKUTIPAN MATERI PENGGUNA (gunakan metadata persis, jangan mengarang):\n" +
        context.map(item => "[" + item.id + "] Arsip: " + (item.source || "Tidak diketahui") +
          " | Dokumen: " + (item.document || "Tidak diketahui") +
          " | Bagian: " + (item.section || "Tidak diketahui") +
          " | Halaman: " + (item.page ?? "Tidak diketahui") + "\n" + (item.text || "")).join("\n\n")
      : "\n\nTidak ada kutipan materi pengguna yang relevan.";
    const response = await desktopRequest("/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL_ID,
        messages: [
          { role: "system", content: String(systemPrompt || "") + sourceContext },
          { role: "user", content: String(prompt || "") }
        ],
        max_tokens: Math.min(1200, Math.max(1, Number(maxTokens) || 900)),
        temperature: Number(temperature) || 0.3,
        stream: false
      })
    }, 180000);
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      throw new Error("Server AI lokal HTTP " + response.status + (detail ? ": " + detail.slice(0, 500) : ""));
    }
    const payload = await response.json();
    const text = payload?.choices?.[0]?.message?.content;
    if (typeof text !== "string" || !text.trim()) throw new Error("Server AI lokal tidak menghasilkan teks jawaban.");
    return { text: text.trim(), model: payload.model || MODEL_ID };
  }

  async function generate({ prompt, context = [], systemPrompt, maxTokens = 900, temperature = 0.3 }) {
    const plugin = await nativePlugin();
    if (!plugin) {
      if (isNative()) throw new Error("Runtime AI lokal Android belum tersedia. Pencarian materi lokal tetap dapat digunakan.");
      try { return await generateDesktop({ prompt, context, systemPrompt, maxTokens, temperature }); }
      catch (error) { lastError = error?.message || String(error); throw error; }
    }
    const status = await getStatus();
    if (!status.loaded) await load();
    let result;
    try {
      result = await plugin.generate({
        modelId: MODEL_ID,
        prompt: String(prompt || ""),
        context: Array.isArray(context) ? context : [],
        systemPrompt: String(systemPrompt || ""),
        maxTokens,
        temperature
      });
    } catch (error) { lastError = error?.message || String(error); throw error; }
    if (!result || typeof result.text !== "string" || !result.text.trim()) {
      throw new Error("Mesin AI lokal tidak menghasilkan jawaban.");
    }
    return result;
  }

  window.AIBelajarLocalAI = Object.freeze({ getStatus, load, unload, generate, modelId: MODEL_ID });
})();
