package com.aibelajar.localai;

import android.content.res.AssetManager;
import android.content.res.AssetFileDescriptor;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import org.json.JSONObject;

@CapacitorPlugin(name = "LocalAi")
public class LocalAiPlugin extends Plugin {
    private static final String MODEL_ID = "qwen3.5-2b-instruct-q4-k-m";
    private static final String MODEL_ASSET = "models/Qwen3.5-2B-Q4_K_M.gguf";
    private static boolean loaded = false;
    private static native boolean nativeLoad(String path);
    private static native String nativeGenerate(String prompt, int maxTokens, float temperature);
    private static native void nativeUnload();
    static { System.loadLibrary("aibelajar_localai"); }

    private File modelFile() { return new File(getContext().getFilesDir(), "Qwen3.5-2B-Q4_K_M.gguf"); }
    private boolean ensureModelCopied() throws Exception {
        File target = modelFile();
        AssetManager assets = getContext().getAssets();
        long expectedBytes;
        try (AssetFileDescriptor descriptor = assets.openFd(MODEL_ASSET)) {
            expectedBytes = descriptor.getLength();
        }
        if (expectedBytes <= 1_000_000_000L) throw new Exception("Ukuran model di dalam APK tidak valid.");
        if (target.exists() && target.length() == expectedBytes) return true;
        File directory = target.getParentFile();
        if (directory == null || !directory.exists() && !directory.mkdirs()) {
            throw new Exception("Folder penyimpanan model tidak dapat dibuat.");
        }
        long requiredBytes = expectedBytes + (128L * 1024L * 1024L);
        if (directory.getUsableSpace() < requiredBytes) {
            throw new Exception("Penyimpanan internal tidak cukup. Sediakan setidaknya " +
                String.format(java.util.Locale.US, "%.2f GB", requiredBytes / 1_000_000_000.0) +
                " ruang kosong untuk menyiapkan model AI.");
        }
        File temporary = new File(directory, target.getName() + ".tmp");
        if (temporary.exists()) temporary.delete();
        try (InputStream in = assets.open(MODEL_ASSET); FileOutputStream out = new FileOutputStream(temporary)) {
            byte[] buffer = new byte[1024 * 1024]; int read;
            while ((read = in.read(buffer)) != -1) out.write(buffer, 0, read);
            out.getFD().sync();
        } catch (Exception error) {
            temporary.delete();
            throw error;
        }
        if (temporary.length() != expectedBytes) {
            temporary.delete();
            throw new Exception("Penyalinan model tidak lengkap. Silakan coba lagi.");
        }
        if (target.exists() && !target.delete()) {
            temporary.delete();
            throw new Exception("File model lama tidak dapat diganti.");
        }
        if (!temporary.renameTo(target)) {
            temporary.delete();
            throw new Exception("File model tidak dapat dipindahkan ke penyimpanan aplikasi.");
        }
        return true;
    }
    private JSObject status(String state, String message) {
        JSObject result = new JSObject(); result.put("available", true); result.put("loaded", loaded);
        result.put("modelId", MODEL_ID); result.put("state", state); result.put("message", message); return result;
    }
    @PluginMethod public void getStatus(PluginCall call) {
        boolean present = false;
        try (InputStream stream = getContext().getAssets().open(MODEL_ASSET)) { present = stream != null; } catch (Exception ignored) { }
        JSObject result = status(loaded ? "ready" : (present ? "model-ready" : "model-missing"), present ? "Model tersedia di dalam aplikasi." : "Model belum disertakan dalam paket aplikasi.");
        result.put("available", present); call.resolve(result);
    }
    @PluginMethod public void load(PluginCall call) {
        new Thread(() -> {
            try {
                if (!ensureModelCopied()) throw new Exception("File model tidak lengkap.");
                loaded = nativeLoad(modelFile().getAbsolutePath());
                if (!loaded) throw new Exception("llama.cpp gagal memuat model. Periksa kompatibilitas GGUF dan memori perangkat.");
                call.resolve(status("ready", "Qwen3.5 siap digunakan secara lokal."));
            } catch (Exception e) { loaded = false; call.reject(e.getMessage()); }
        }).start();
    }
    @PluginMethod public void unload(PluginCall call) { new Thread(() -> { nativeUnload(); loaded = false; call.resolve(); }).start(); }
    @PluginMethod public void generate(PluginCall call) {
        if (!loaded) { call.reject("Model belum dimuat. Panggil load terlebih dahulu."); return; }
        new Thread(() -> {
            try {
                String question = call.getString("prompt", "");
                String system = call.getString("systemPrompt", "");
                StringBuilder prompt = new StringBuilder("<|im_start|>system\n").append(system).append("\n<|im_end|>\n");
                JSArray context = call.getArray("context");
                if (context != null) for (int i = 0; i < context.length(); i++) {
                    JSONObject item = context.getJSONObject(i);
                    prompt.append("[SUMBER: ").append(item.optString("source", "Materi pengguna")).append(" | Dokumen: ").append(item.optString("document", "Dokumen")).append(" | Bagian: ").append(item.optString("section", "Tidak diketahui"));
                    if (item.has("page") && !item.isNull("page")) prompt.append(" | Halaman ").append(item.opt("page"));
                    prompt.append("]\n").append(item.optString("text", "")).append("\n\n");
                }
                prompt.append("<|im_end|>\n<|im_start|>user\n").append(question).append("\n<|im_end|>\n<|im_start|>assistant\n");
                String answer = nativeGenerate(prompt.toString(), call.getData().optInt("maxTokens", 900), (float) call.getData().optDouble("temperature", 0.3));
                if (answer == null || answer.trim().isEmpty()) throw new Exception("Model tidak menghasilkan jawaban. Periksa batas konteks atau format prompt.");
                JSObject result = new JSObject(); result.put("text", answer); result.put("modelId", MODEL_ID); call.resolve(result);
            } catch (Exception e) { call.reject(e.getMessage()); }
        }).start();
    }
}
