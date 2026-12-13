/* AI BELAJAR V2 — local Capacitor plugin bridge. No network inference or fabricated fallback. */
(function () {
  "use strict";

  const MODEL_ID = "qwen3.5-2b-instruct-q4-k-m";

  async function nativePlugin() {
    const legacy = window.Capacitor?.Plugins?.LocalAi;
    if (legacy) return legacy;
    if (!window.Capacitor?.isNativePlatform?.()) return null;
    try {
      const bridge = await import("./vendor/local-ai-plugin.mjs");
      return bridge.LocalAi || window.AIBelajarLocalAIPlugin?.LocalAi || null;
    } catch (error) {
      console.error("AI BELAJAR: plugin bridge gagal dimuat", error);
      return null;
    }
  }

  async function getStatus() {
    const plugin = await nativePlugin();
    if (!plugin || typeof plugin.getStatus !== "function") {
      return {
        available: false,
        loaded: false,
        modelId: MODEL_ID,
        state: "runtime-not-installed",
        message: "Mesin AI lokal belum terpasang pada aplikasi ini."
      };
    }

    try {
      const status = await plugin.getStatus();
      return {
        available: Boolean(status?.available),
        loaded: Boolean(status?.loaded),
        modelId: status?.modelId || MODEL_ID,
        state: status?.state || "unknown",
        message: status?.message || ""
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
    if (!plugin || typeof plugin.load !== "function") throw new Error("Plugin AI lokal belum terpasang.");
    return plugin.load();
  }

  async function unload() {
    const plugin = await nativePlugin();
    if (plugin && typeof plugin.unload === "function") return plugin.unload();
  }

  async function generate({ prompt, context = [], systemPrompt, maxTokens = 900, temperature = 0.3 }) {
    const plugin = await nativePlugin();
    if (!plugin || typeof plugin.generate !== "function") {
      throw new Error("Runtime AI lokal belum tersedia. Pencarian materi lokal tetap dapat digunakan.");
    }
    const status = await getStatus();
    if (!status.loaded) await load();
    const result = await plugin.generate({
      modelId: MODEL_ID,
      prompt: String(prompt || ""),
      context: Array.isArray(context) ? context : [],
      systemPrompt: String(systemPrompt || ""),
      maxTokens,
      temperature
    });
    if (!result || typeof result.text !== "string" || !result.text.trim()) {
      throw new Error("Mesin AI lokal tidak menghasilkan jawaban.");
    }
    return result;
  }

  window.AIBelajarLocalAI = Object.freeze({ getStatus, load, unload, generate, modelId: MODEL_ID });
})();
