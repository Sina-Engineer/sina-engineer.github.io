/* Optional local inference worker. No microphone access or remote inference API exists here. */
let transcriber;
async function prepare() {
  if (!transcriber) {
    transcriber = (async () => {
      const runtime = new URL('./runtime/', import.meta.url);
      // Built and copied from the exact npm version by voice-prepare.mjs.
      const { env, AutoModelForSpeechSeq2Seq, AutoProcessor, AutoTokenizer } = await import(
        new URL('transformers.mjs', runtime).href
      );
      env.allowRemoteModels = false;
      env.allowLocalModels = true;
      env.localModelPath = '/voice/models/';
      env.useBrowserCache = true; // Public model files only.
      env.useWasmCache = false;
      // GitHub Pages does not provide COOP/COEP for shared-memory WASM.
      // Single-thread CPU execution works on standard secure static origins.
      env.backends.onnx.wasm.numThreads = 1;
      env.backends.onnx.wasm.proxy = false;
      env.backends.onnx.wasm.wasmPaths = {
        mjs: new URL('ort-wasm-simd-threaded.mjs', runtime).href,
        wasm: new URL('ort-wasm-simd-threaded.wasm', runtime).href,
      };
      const modelId = 'onnx-community/moonshine-tiny-ONNX';
      const options = { device: 'wasm', dtype: 'q8', local_files_only: true };
      const [model, processor, tokenizer] = await Promise.all([
        AutoModelForSpeechSeq2Seq.from_pretrained(modelId, options),
        AutoProcessor.from_pretrained(modelId, options),
        AutoTokenizer.from_pretrained(modelId, options),
      ]);
      return { model, processor, tokenizer };
    })();
  }
  return transcriber;
}
self.addEventListener('message', async (event) => {
  const message = event.data;
  if (!message || typeof message !== 'object') return;
  try {
    if (message.type === 'prepare') {
      await prepare();
      self.postMessage({ type: 'ready' });
      return;
    }
    if (message.type === 'transcribe' && message.audio instanceof Float32Array) {
      // Never transcribe more than 20 seconds of mono PCM, even if a caller
      // somehow supplies a larger buffer. Keep output bounded for the editor.
      const samples = message.audio.subarray(0, 320_000);
      if (samples.length < 1600) {
        self.postMessage({ type: 'transcript', text: '' });
        return;
      }
      const { model, processor, tokenizer } = await prepare();
      const inputs = await processor(samples);
      // Moonshine recommends six tokens per second for short spoken requests.
      const max_new_tokens = Math.max(2, Math.min(128, Math.ceil((samples.length / 16_000) * 6)));
      const ids = await model.generate({ ...inputs, max_new_tokens });
      const output = tokenizer.batch_decode(ids, { skip_special_tokens: true })[0];
      self.postMessage({
        type: 'transcript',
        text: String(output ?? '')
          .trim()
          .slice(0, 512),
      });
    }
  } catch {
    // Never echo raw audio, prompts, arbitrary error values or internal paths.
    self.postMessage({ type: 'error' });
  }
});
