// Game sounds and background music, synthesised in the browser with the Web Audio API
// so the prototype needs no audio files. Browser-only: call from handlers and effects.

export type SfxName =
  | "correct"
  | "wrong"
  | "pick"
  | "drop"
  | "discover"
  | "complete"
  | "achievement"
  | "xp"
  | "levelup"
  | "tap";

let ctx: AudioContext | null = null;
let sfxOn = true;
let sfxVol = 0.6;
let musicOn = false;
let musicVol = 0.25;
let musicGain: GainNode | null = null;
let musicTimer: ReturnType<typeof setInterval> | null = null;
let step = 0;

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(
  freq: number,
  start: number,
  dur: number,
  vol: number,
  type: OscillatorType = "triangle",
  dest?: AudioNode,
  slideTo?: number,
) {
  const c = ac();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  const t0 = c.currentTime + start;
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g);
  g.connect(dest ?? c.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

export function sfx(name: SfxName) {
  if (!sfxOn) return;
  const v = sfxVol * 0.35;
  switch (name) {
    case "correct":
      tone(660, 0, 0.12, v);
      tone(880, 0.09, 0.14, v);
      tone(1320, 0.18, 0.22, v);
      break;
    case "wrong":
      tone(220, 0, 0.18, v, "sawtooth", undefined, 150);
      tone(160, 0.14, 0.24, v * 0.8, "sawtooth", undefined, 110);
      break;
    case "pick":
      tone(520, 0, 0.07, v * 0.7, "square");
      break;
    case "drop":
      tone(300, 0, 0.09, v * 0.8, "square", undefined, 420);
      break;
    case "tap":
      tone(740, 0, 0.05, v * 0.5);
      break;
    case "discover":
      tone(523, 0, 0.1, v);
      tone(784, 0.08, 0.1, v);
      tone(1047, 0.16, 0.3, v, "sine");
      break;
    case "xp":
      tone(988, 0, 0.08, v * 0.8, "square");
      tone(1319, 0.07, 0.16, v * 0.8, "square");
      break;
    case "complete":
      [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.25, v));
      break;
    case "achievement":
      [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.09, 0.3, v, "sine"));
      tone(1568, 0.45, 0.5, v, "triangle");
      break;
    case "levelup":
      [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.08, 0.3, v, "square"));
      break;
  }
}

// A gentle generative loop: a minor-pentatonic arpeggio over a slow bass note.
const SCALE = [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33];
const PATTERN = [0, 2, 4, 3, 5, 4, 2, 3, 1, 3, 5, 4, 6, 5, 3, 2];

function musicTick() {
  const c = ac();
  if (!c || !musicGain) return;
  const n = PATTERN[step % PATTERN.length] ?? 0;
  tone(SCALE[n] ?? 220, 0, 0.5, 0.16, "sine", musicGain);
  if (step % 8 === 0) tone(step % 16 === 0 ? 110 : 98, 0, 2.2, 0.2, "triangle", musicGain);
  step++;
}

function startMusic() {
  const c = ac();
  if (!c || musicTimer) return;
  musicGain = c.createGain();
  musicGain.gain.value = musicVol;
  musicGain.connect(c.destination);
  musicTimer = setInterval(musicTick, 300);
}

function stopMusic() {
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = null;
  musicGain?.disconnect();
  musicGain = null;
}

export function configureAudio(o: {
  sfx: boolean;
  sfxVolume: number;
  music: boolean;
  musicVolume: number;
}) {
  sfxOn = o.sfx;
  sfxVol = o.sfxVolume;
  musicVol = o.musicVolume * 0.6;
  if (musicGain) musicGain.gain.value = musicVol;
  if (o.music !== musicOn) {
    musicOn = o.music;
    if (musicOn) startMusic();
    else stopMusic();
  }
}

/** Browsers only allow sound after a tap or key press; call this from the first one. */
export function resumeAudio() {
  if (musicOn && !musicTimer) startMusic();
  else ac();
}
