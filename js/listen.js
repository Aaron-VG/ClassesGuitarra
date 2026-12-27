// Live listening: microphone (or a demo guitar) in, 'chord' / 'note' / 'pitch' / 'level' events out.
import { chroma, nameChord, pitch, rms } from './detect.js';
import { strum } from './music.js';

const SIZE = 8192;

export class Listener extends EventTarget {
  mode = 'chord'; // 'chord': name each strum. 'note': name each plucked string. 'tuner': follow the pitch.
  micOn = false;
  #ctx; #analyser; #micGain; #stream; #buf = new Float32Array(SIZE);
  #levels = []; #floor = 0.003; #onset = 0; #heard = true; #demoUntil = 0; #sources = new Set();

  async #audio() {
    if (!this.#ctx) {
      this.#ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.#analyser = this.#ctx.createAnalyser();
      this.#analyser.fftSize = SIZE;
      this.#micGain = this.#ctx.createGain();
      this.#micGain.connect(this.#analyser);
      setInterval(() => this.#tick(), 25);
    }
    if (this.#ctx.state !== 'running') await this.#ctx.resume();
  }

  async startMic() {
    // Call clean-up filters are made for voices: they would eat the guitar's sustain
    this.#stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    });
    await this.#audio();
    this.#ctx.createMediaStreamSource(this.#stream).connect(this.#micGain);
    this.micOn = true;
  }

  stopMic() {
    this.#stream?.getTracks().forEach((t) => t.stop());
    this.#stream = null;
    this.micOn = false;
  }

  // The demo guitar goes through exactly the same detector as the real one
  async play(notes, { seconds = 1.5, muffled = false } = {}) {
    await this.#audio();
    this.#sources.forEach((s) => s.stop());
    const ctx = this.#ctx, data = strum(notes, ctx.sampleRate, { seconds: muffled ? 0.2 : seconds });
    if (muffled) for (let i = 0; i < data.length; i++) data[i] *= Math.exp(-i / 350);
    const buffer = ctx.createBuffer(1, data.length, ctx.sampleRate);
    buffer.copyToChannel(data, 0);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(this.#analyser);
    src.connect(ctx.destination);
    src.onended = () => this.#sources.delete(src);
    this.#sources.add(src);
    this.#demoUntil = performance.now() + seconds * 1000 + 200;
    this.#micGain.gain.value = 0; // do not let the microphone hear the loudspeaker
    this.#onset = performance.now();
    this.#heard = false;
    src.start();
  }

  get playing() { return performance.now() < this.#demoUntil; } // the demo guitar, not him

  hush() { this.#sources.forEach((s) => s.stop()); this.#heard = true; }

  #emit(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail })); }

  #tick() {
    const now = performance.now(), sr = this.#ctx.sampleRate, buf = this.#buf;
    const demo = now < this.#demoUntil;
    this.#micGain.gain.value = demo ? 0 : 1;
    if (!demo && !this.micOn) { this.#emit('level', 0); return; }
    this.#analyser.getFloatTimeDomainData(buf);
    const level = rms(buf, SIZE - 1024);
    this.#emit('level', level);
    this.#levels.push(level);
    if (this.#levels.length > 5) this.#levels.shift();
    if (!demo) {
      this.#floor = level < this.#floor ? level : Math.min(0.02, this.#floor * 1.002 + 1e-7);
      const rise = level / (Math.min(...this.#levels) + 1e-5);
      if (level > Math.max(0.004, this.#floor * 3) && rise > 1.5 && now - this.#onset > 300) {
        this.#onset = now;
        this.#heard = false;
      }
    }
    if (this.mode === 'tuner') {
      const p = level > 0.003 && pitch(buf.slice(SIZE - 4096), sr);
      if (p && p.clarity > 0.9) this.#emit('pitch', p);
      return;
    }
    if (this.#heard) return;
    const age = now - this.#onset;
    if (this.mode === 'chord' && age > 330) {
      this.#heard = true;
      this.#emit('chord', nameChord(chroma(buf, sr)));
    } else if (this.mode === 'note' && age > 170) {
      const p = level > 0.003 ? pitch(buf.slice(SIZE - 4096), sr) : null;
      if (!p && age < 380) return; // give a slow string a little longer to settle
      this.#heard = true;
      this.#emit('note', p);
    }
  }
}
