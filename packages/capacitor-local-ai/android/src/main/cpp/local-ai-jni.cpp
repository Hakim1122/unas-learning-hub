#include <jni.h>
#include <string>
#include <vector>
#include <mutex>
#include <algorithm>
#include <thread>
#include "llama.h"

namespace {
std::mutex engine_mutex;
llama_model * model = nullptr;
llama_context * context = nullptr;
std::string active_path;
void release_engine() {
    if (context) { llama_free(context); context = nullptr; }
    if (model) { llama_model_free(model); model = nullptr; }
    active_path.clear();
}
std::string from_jstring(JNIEnv * env, jstring value) {
    if (!value) return {};
    const char * chars = env->GetStringUTFChars(value, nullptr);
    std::string result(chars ? chars : "");
    if (chars) env->ReleaseStringUTFChars(value, chars);
    return result;
}
}

extern "C" JNIEXPORT jboolean JNICALL
Java_com_aibelajar_localai_LocalAiPlugin_nativeLoad(JNIEnv * env, jclass, jstring path) {
    std::lock_guard<std::mutex> lock(engine_mutex);
    const std::string file = from_jstring(env, path);
    if (model && active_path == file && context) return JNI_TRUE;
    release_engine();
    llama_backend_init();
    auto mp = llama_model_default_params();
    mp.n_gpu_layers = 0;
    model = llama_model_load_from_file(file.c_str(), mp);
    if (!model) return JNI_FALSE;
    auto cp = llama_context_default_params();
    cp.n_ctx = 4096;
    cp.n_batch = 512;
    cp.n_ubatch = 128;
    cp.n_threads = std::max(2, (int) std::thread::hardware_concurrency() - 1);
    cp.n_threads_batch = cp.n_threads;
    context = llama_init_from_model(model, cp);
    if (!context) { release_engine(); return JNI_FALSE; }
    active_path = file;
    return JNI_TRUE;
}

extern "C" JNIEXPORT jstring JNICALL
Java_com_aibelajar_localai_LocalAiPlugin_nativeGenerate(JNIEnv * env, jclass, jstring promptValue, jint maxTokens, jfloat temperature) {
    std::lock_guard<std::mutex> lock(engine_mutex);
    if (!model || !context) return env->NewStringUTF("");
    const std::string prompt = from_jstring(env, promptValue);
    const llama_vocab * vocab = llama_model_get_vocab(model);
    std::vector<llama_token> tokens(32768);
    int32_t count = llama_tokenize(vocab, prompt.c_str(), (int32_t) prompt.size(), tokens.data(), (int32_t) tokens.size(), true, true);
    if (count < 0 || count > (int32_t) tokens.size()) return env->NewStringUTF("");
    tokens.resize(count);
    if (tokens.empty() || tokens.size() >= llama_n_ctx(context)) return env->NewStringUTF("");
    llama_memory_clear(llama_get_memory(context), true);
    auto batch = llama_batch_get_one(tokens.data(), (int32_t) tokens.size());
    if (llama_decode(context, batch) != 0) return env->NewStringUTF("");
    auto sp = llama_sampler_chain_default_params();
    llama_sampler * sampler = llama_sampler_chain_init(sp);
    llama_sampler_chain_add(sampler, llama_sampler_init_top_k(40));
    llama_sampler_chain_add(sampler, llama_sampler_init_top_p(0.9f, 1));
    llama_sampler_chain_add(sampler, llama_sampler_init_temp(std::max(0.05f, (float) temperature)));
    llama_sampler_chain_add(sampler, llama_sampler_init_dist(LLAMA_DEFAULT_SEED));
    std::string output;
    char piece[8192];
    for (int i = 0; i < std::min((int) maxTokens, 900); ++i) {
        llama_token token = llama_sampler_sample(sampler, context, -1);
        if (llama_vocab_is_eog(vocab, token)) break;
        int n = llama_token_to_piece(vocab, token, piece, sizeof(piece), 0, true);
        if (n > 0) output.append(piece, n);
        batch = llama_batch_get_one(&token, 1);
        if (llama_decode(context, batch) != 0) break;
    }
    llama_sampler_free(sampler);
    return env->NewStringUTF(output.c_str());
}

extern "C" JNIEXPORT void JNICALL
Java_com_aibelajar_localai_LocalAiPlugin_nativeUnload(JNIEnv *, jclass) {
    std::lock_guard<std::mutex> lock(engine_mutex);
    release_engine();
}
