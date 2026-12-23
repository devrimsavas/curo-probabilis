/** Music and small sounds. Nothing plays before the first click; the music loops without a seam. */
const FILES = ['the-beaked-doctor', 'knock', 'page', 'coin', ...['honey', 'snow', 'willow', 'vinegar', 'garlic', 'pepper', 'thyme', 'salt'].map(n => 'note-' + n)];

export class Sound {
  on = true;
  private ctx?: AudioContext;
  private music?: GainNode;
  private buf = new Map<string, Promise<AudioBuffer | undefined>>();

  constructor() { try { this.on = localStorage.getItem('curo-sound') !== 'off'; } catch { /* private window */ } }

  /** Call from a click. */
  start() {
    if (this.ctx) { if (this.on) void this.ctx.resume(); return; }
    try { this.ctx = new AudioContext(); } catch { return; }
    if (!this.on) void this.ctx.suspend();
    for (const f of FILES) this.buf.set(f, this.load(f));
    this.music = this.ctx.createGain(); this.music.gain.value = 0; this.music.connect(this.ctx.destination);
    void this.buf.get(FILES[0])!.then(b => {
      if (!b || !this.ctx || !this.music) return;
      // an mp3 carries a little silence at both ends: loop inside it
      const d = b.getChannelData(0); let a = 0, z = d.length - 1;
      while (a < z && Math.abs(d[a]) < 1e-4) a++; while (z > a && Math.abs(d[z]) < 1e-4) z--;
      const s = this.ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = a / b.sampleRate; s.loopEnd = z / b.sampleRate;
      s.connect(this.music); s.start(0, s.loopStart); this.music.gain.linearRampToValueAtTime(.5, this.ctx.currentTime + 3);
    });
  }
  private async load(f: string) {
    try { const r = await fetch(`./sound/${f}.mp3`); return await this.ctx!.decodeAudioData(await r.arrayBuffer()); } catch { return undefined; }
  }
  play(f: string, gain = .7) {
    if (!this.on || !this.ctx) return;
    void this.buf.get(f)?.then(b => { if (!b || !this.ctx) return; const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; g.gain.value = gain; s.connect(g).connect(this.ctx.destination); s.start(); });
  }
  toggle() {
    this.on = !this.on; try { localStorage.setItem('curo-sound', this.on ? 'on' : 'off'); } catch { /* ignore */ }
    if (this.on) { this.start(); void this.ctx?.resume(); } else void this.ctx?.suspend();
  }
  /** Quiet while the page is hidden. */
  hidden(h: boolean) { if (this.ctx && this.on) void (h ? this.ctx.suspend() : this.ctx.resume()); }
}
