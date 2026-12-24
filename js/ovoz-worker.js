/* Nutqni matnga aylantiriş: Whisper modeli şu qurilmaning özida işlaydi, ovoz tarmoqqa çiqmaydi.
   Model birinçi marta yuklanadi va brauzer xotirasida qoladi. */
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
env.allowLocalModels = false;
let asr = null;
self.onmessage = async (e) => {
  const { id, type, model, audio } = e.data;
  try {
    if (type === 'load') {
      asr = await pipeline('automatic-speech-recognition', model, {
        device: 'wasm', dtype: 'q8',
        progress_callback: (p) => { if (p.status === 'progress' && p.total) self.postMessage({ file: p.file, loaded: p.loaded, total: p.total }); }
      });
      self.postMessage({ id, ok: true });
    } else {
      const r = await asr(audio, audio.length > 16000 * 29 ? { chunk_length_s: 30, stride_length_s: 5 } : {});
      self.postMessage({ id, text: (r.text || '').trim() });
    }
  } catch (err) { self.postMessage({ id, error: String((err && err.message) || err) }); }
};
