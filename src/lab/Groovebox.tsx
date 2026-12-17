import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { colour, projects, skills, skillsFor, useVisible } from "./data";

// Each skill gets a fixed 16-step rhythm, and each category its own voice.
const patterns = skills.map((s, i) => {
  const hits = s.cat === "data" ? 4 + (i % 3) * 2 : s.cat === "quant" ? 3 + (i % 2) : s.cat === "delivery" ? 1 + (i % 2) : 2 + (i % 3);
  return Array.from({ length: 16 }, (_, n) => (((n + i * 3) * hits) % 16) < hits);
});
const scale = [0, 3, 5, 7, 10];
const hz = (octave: number, i: number) => 55 * 2 ** (octave + (scale[i % 5] + 12 * Math.floor((i % 10) / 5)) / 12);

function voice(ctx: AudioContext, out: AudioNode, i: number, t: number) {
  const s = skills[i];
  const g = ctx.createGain();
  g.connect(out);
  const env = (peak: number, dur: number, attack = 0.004) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  };
  if (s.cat === "data") {
    const len = 0.05;
    const buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let n = 0; n < d.length; n++) d[n] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = "highpass";
    f.frequency.value = 4000 + i * 900;
    src.connect(f).connect(g);
    env(0.12, len);
    src.start(t);
    return;
  }
  const o = ctx.createOscillator();
  const set = { ba: ["triangle", 3, 0.16, 0.28], decision: ["sine", 4, 0.14, 0.45], quant: ["triangle", 0, 0.4, 0.35], delivery: ["sine", 2, 0.12, 1.1] } as const;
  const [type, oct, peak, dur] = set[s.cat];
  o.type = type;
  o.frequency.value = hz(oct, i);
  o.connect(g);
  env(peak, dur, s.cat === "delivery" ? 0.12 : 0.004);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export function Groovebox() {
  const sec = useRef<HTMLElement>(null);
  const visible = useVisible(sec, 0.1);
  const audio = useRef<{ ctx: AudioContext; out: GainNode } | null>(null);
  const [project, setProject] = useState<string | null>("01");
  const [armed, setArmed] = useState(() => new Set(skillsFor("01").map((s) => s.i)));
  const armedRef = useRef(armed);
  armedRef.current = armed;
  const [playing, setPlaying] = useState(false);
  const [bpm, setBpm] = useState(104);
  const [step, setStep] = useState(-1);

  const open = () => {
    if (!audio.current) {
      const ctx = new AudioContext();
      const out = ctx.createGain();
      out.gain.value = 0.7;
      const comp = ctx.createDynamicsCompressor();
      out.connect(comp).connect(ctx.destination);
      audio.current = { ctx, out };
    }
    void audio.current.ctx.resume();
    return audio.current;
  };

  useEffect(() => {
    if (!visible) setPlaying(false);
  }, [visible]);
  useEffect(() => () => void audio.current?.ctx.close(), []);

  useEffect(() => {
    if (!playing) {
      setStep(-1);
      return;
    }
    const { ctx, out } = open();
    let n = 0;
    let next = ctx.currentTime + 0.06;
    const timers = new Set<number>();
    const id = window.setInterval(() => {
      while (next < ctx.currentTime + 0.12) {
        const at = n % 16;
        armedRef.current.forEach((i) => patterns[i][at] && voice(ctx, out, i, next));
        const t = window.setTimeout(() => {
          timers.delete(t);
          setStep(at);
        }, Math.max(0, (next - ctx.currentTime) * 1000));
        timers.add(t);
        next += 60 / bpm / 4;
        n += 1;
      }
    }, 25);
    return () => {
      window.clearInterval(id);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [playing, bpm]);

  const load = (id: string) => {
    setProject(id);
    setArmed(new Set(skillsFor(id).map((s) => s.i)));
    open();
    setPlaying(true);
  };
  const toggle = (i: number) => {
    const { ctx, out } = open();
    if (!armed.has(i)) voice(ctx, out, i, ctx.currentTime + 0.01);
    const next = new Set(armed);
    if (!next.delete(i)) next.add(i);
    setArmed(next);
    setProject(null);
  };

  const p = projects.find((x) => x.id === project);
  return (
    <section id="b" ref={sec} className="lab-sec gb-sec">
      <header className="lab-head">
        <p className="mono-tag">B · THE GROOVEBOX</p>
        <h2>Play my projects.</h2>
        <p>Each skill is a sound. Load a project and the skills I used on it become the track. Tap the pads to make your own mix.</p>
      </header>
      <div className="gb">
        <div className="gb-top">
          <div className="gb-screen" aria-live="polite">
            <span>{p ? `TRACK ${p.code}` : "YOUR MIX"}</span>
            <strong>{p ? p.name : `${armed.size} skills`}</strong>
            <em>{[...armed].map((i) => skills[i].cap).join(" · ") || "Tap a pad"}</em>
            <div className="gb-steps" aria-hidden="true">
              {Array.from({ length: 16 }, (_, n) => (
                <i key={n} className={n === step ? "on" : ""} style={{ "--lv": [...armed].filter((i) => patterns[i][n]).length } as CSSProperties} />
              ))}
            </div>
          </div>
          <div className="gb-ctl">
            <button type="button" className="gb-play" aria-pressed={playing} onClick={() => setPlaying(!playing)}>
              <i className={playing ? "stop" : "go"} />
              {playing ? "Stop" : "Play"}
            </button>
            <label>
              Tempo {bpm}
              <input type="range" min="70" max="150" value={bpm} onChange={(e) => setBpm(+e.target.value)} />
            </label>
          </div>
        </div>
        <div className="gb-tracks" role="group" aria-label="Projects">
          {projects.map((x) => (
            <button type="button" key={x.id} aria-pressed={x.id === project} onClick={() => load(x.id)}>
              <small>{x.code}</small>
              {x.name}
            </button>
          ))}
        </div>
        <div className="gb-pads">
          {skills.map((s, i) => (
            <button
              type="button"
              key={s.cap}
              className={`pad ${armed.has(i) ? "armed" : ""} ${armed.has(i) && step >= 0 && patterns[i][step] ? "hit" : ""}`}
              style={{ "--c": colour[s.cat] } as CSSProperties}
              aria-pressed={armed.has(i)}
              aria-label={`${s.name}. Used in ${s.usedIn}`}
              title={`${s.name}: ${s.usedIn}`}
              onClick={() => toggle(i)}
            >
              {s.cap}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
