/**
 * Three tunes, the fire under the cauldron, an owl now and then, and the small sounds.
 * Browsers allow no sound before the first touch, so everything is fetched ahead and begins with it.
 */
export type Tune = 'the-beaked-doctor' | 'candle-hours' | 'cauldron-dance';
export type Place = 'fire' | '';
const LEVEL: Record<string, number> = { 'the-beaked-doctor': .6, 'candle-hours': .62, 'cauldron-dance': .42, fire: .42 };
const SMALL = ['knock', 'page', 'coin', 'charm', 'coins', 'book', 'ring', 'cured', 'uncured', 'evening', 'fanfare', 'owl-1', 'owl-2', ...['honey', 'snow', 'willow', 'vinegar', 'garlic', 'pepper', 'thyme', 'salt'].map(n => 'note-' + n)];

const url = (f: string) => `./sound/${f}.mp3`;
const recall = (k: string) => { try { return localStorage.getItem(k) !== 'off'; } catch { return true; } };
const keep = (k: string, on: boolean) => { try { localStorage.setItem(k, on ? 'on' : 'off'); } catch { /* private window */ } };

/** One endless recording that can fade in and out, and goes on where it stopped. */
class Loop {
  private gain?: GainNode; private src?: AudioBufferSourceNode; private el?: HTMLAudioElement;
  private at = 0; private since = 0; private a = 0; private z = 0; private want = 0;
  constructor(private s: Sound, readonly name: string) {}

  async to(level: number, secs: number) {
    this.want = level; const ctx = this.s.ctx; if (!ctx) return;
    if (level > 0 && !this.src && !this.el) {
      const b = await this.s.buffer(this.name);
      if (this.src || this.el) return void this.to(this.want, secs);
      if (!this.want) return;
      if (b) {
        // an mp3 carries a little silence at both ends: turn round inside it
        if (!this.z) { const d = b.getChannelData(0); let i = 0, j = d.length - 1; while (i < j && Math.abs(d[i]) < 1e-4) i++; while (j > i && Math.abs(d[j]) < 1e-4) j--; this.a = i / b.sampleRate; this.z = j / b.sampleRate; this.at = this.a; }
        const n = this.src = ctx.createBufferSource(), g = this.gain = ctx.createGain(); n.buffer = b; n.loop = true; n.loopStart = this.a; n.loopEnd = this.z;
        g.gain.value = 0; n.connect(g).connect(ctx.destination); n.start(0, this.at); this.since = ctx.currentTime;
      } else {
        // no decoded sound: let the browser play the file by itself
        this.el = new Audio(url(this.name)); this.el.loop = true; this.el.volume = 0; void this.el.play().catch(() => { this.el = undefined; });
      }
      level = this.want;
    }
    if (this.gain && this.src) {
      const g = this.gain.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(level, t + secs);
      if (!level) { const n = this.src; setTimeout(() => { if (!this.want && this.src === n) { const l = this.z - this.a; this.at = this.a + (this.at - this.a + ctx.currentTime - this.since) % l; n.stop(); this.src = this.gain = undefined; } }, secs * 1000 + 80); }
    } else if (this.el) { if (level) { this.el.volume = level; void this.el.play().catch(() => {}); } else this.el.pause(); }
  }
}

export class Sound {
  music = recall('curo-music'); effects = recall('curo-effects');
  ctx?: AudioContext;
  private bytes = new Map<string, Promise<ArrayBuffer | undefined>>();
  private ready = new Map<string, Promise<AudioBuffer | undefined>>();
  private loops = new Map<string, Loop>();
  private tune: Tune = 'the-beaked-doctor'; private place: Place = ''; private low = false;

  /** Fetch ahead: the first tune and the small sounds, then the rest. */
  constructor() {
    void Promise.all(['the-beaked-doctor', ...SMALL].map(f => this.get(f))).then(() => ['candle-hours', 'cauldron-dance', 'fire'].forEach(f => void this.get(f)));
  }
  private get(f: string) {
    if (!this.bytes.has(f)) this.bytes.set(f, fetch(url(f)).then(r => (r.ok ? r.arrayBuffer() : undefined)).catch(() => undefined));
    return this.bytes.get(f)!;
  }
  buffer(f: string) {
    if (!this.ready.has(f)) this.ready.set(f, this.get(f).then(b => (b && this.ctx ? this.ctx.decodeAudioData(b.slice(0)) : undefined)).catch(() => undefined));
    return this.ready.get(f)!;
  }
  /** Somewhere over the roofs, when nobody expects it. */
  private owl() {
    setTimeout(() => { if (this.tune === 'candle-hours' && !this.low && !document.hidden) this.play(Math.random() < .5 ? 'owl-1' : 'owl-2', .22 + Math.random() * .16); this.owl(); }, 22000 + Math.random() * 48000);
  }
  /** Call from the first touch or key. */
  start() {
    if (!this.ctx) { this.owl(); try { this.ctx = new AudioContext(); } catch { return; } this.mix(1.2); }
    if (this.ctx.state !== 'running' && !document.hidden) void this.ctx.resume();
  }
  /** Where we are: which tune, which place, and whether the game waits. */
  scene(tune: Tune, place: Place, low = false) {
    if (tune === this.tune && place === this.place && low === this.low) return;
    this.tune = tune; this.place = place; this.low = low; this.mix(2.4);
  }
  private mix(secs: number) {
    if (!this.ctx) return;
    for (const n of Object.keys(LEVEL)) {
      const on = n === this.tune ? this.music : n === this.place && this.effects; if (!on && !this.loops.has(n)) continue;
      if (!this.loops.has(n)) this.loops.set(n, new Loop(this, n));
      void this.loops.get(n)!.to(on ? LEVEL[n] * (this.low ? .35 : 1) : 0, secs);
    }
  }
  play(f: string, gain = .8, wait = 0) {
    if (!this.effects || !this.ctx) return;
    void this.buffer(f).then(b => {
      if (!b || !this.ctx) { const e = new Audio(url(f)); e.volume = Math.min(1, gain); setTimeout(() => void e.play().catch(() => {}), wait * 1000); return; }
      const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; g.gain.value = gain; s.connect(g).connect(this.ctx.destination); s.start(this.ctx.currentTime + wait);
    });
  }
  toggle(what: 'music' | 'effects') { this[what] = !this[what]; keep('curo-' + what, this[what]); this.start(); this.mix(.4); }
  hidden(h: boolean) { if (this.ctx) void (h ? this.ctx.suspend() : this.ctx.resume()); }
}
