import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const calls = [];
const fakeFetch = async (url, options = {}) => {
  calls.push({ url: String(url), options });
  if (String(url).endsWith("/health")) return { ok: true, status: 200, json: async () => ({ status: "ok" }) };
  if (String(url).endsWith("/v1/chat/completions")) {
    const payload = JSON.parse(options.body);
    assert.equal(payload.messages[1].content, "Jelaskan konsep deadlock.");
    assert.match(payload.messages[0].content, /Modul Sistem Operasi/);
    assert.match(payload.messages[0].content, /Bagian: Deadlock/);
    return { ok: true, status: 200, json: async () => ({ model: "qwen-local", choices: [{ message: { content: "Deadlock adalah kondisi saling menunggu." } }] }) };
  }
  throw new Error("Unexpected URL: " + url);
};
const window = {};
const context = { window, fetch: fakeFetch, AbortController, setTimeout, clearTimeout, console };
vm.runInNewContext(readFileSync(new URL("../local-ai.js", import.meta.url), "utf8"), context);
const ai = window.AIBelajarLocalAI;
assert.ok(ai, "local AI bridge must register on window");
const status = await ai.getStatus();
assert.equal(status.available, true);
assert.equal(status.loaded, true);
assert.equal(status.state, "desktop-server-ready");
const result = await ai.generate({
  prompt: "Jelaskan konsep deadlock.",
  systemPrompt: "Jawab berdasarkan materi pengguna.",
  context: [{ id: 1, source: "Arsip SO", document: "Modul Sistem Operasi", section: "Deadlock", page: 12, text: "Deadlock adalah kondisi..." }],
  maxTokens: 120,
  temperature: 0.2
});
assert.equal(result.text, "Deadlock adalah kondisi saling menunggu.");
assert.ok(calls.every(call => call.url.startsWith("http://127.0.0.1:8080/")), "desktop AI must use loopback only");
assert.equal(calls.length, 2);
console.log("Desktop local AI bridge tests passed.");
