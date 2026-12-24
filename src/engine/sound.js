/* ---------- 소리: 가야금 풍의 뜯는 소리, 바람, 새, 풀벌레 ---------- */
let ac,
  bus,
  snd = true,
  mus = null;
try {
  snd = localStorage.getItem('eosa-sound') != 'off';
} catch (e) {}
const audio = () => {
  if (!ac) {
    ac = new AudioContext();
    bus = ac.createGain();
    bus.gain.value = snd ? 1 : 0;
    bus.connect(ac.destination);
  }
  if (ac.state == 'suspended') ac.resume();
  return ac;
};
const strings = {};
function string(f) {
  if (strings[f]) return strings[f];
  const sr = ac.sampleRate,
    n = (sr * 2.4) | 0,
    b = ac.createBuffer(1, n, sr),
    d = b.getChannelData(0),
    p = Math.round(sr / f),
    r = new Float32Array(p);
  for (let i = 0; i < p; i++) r[i] = (Math.random() * 2 - 1) * (1 - (0.3 * i) / p);
  let y = 0;
  for (let i = 0; i < n; i++) {
    const k = i % p,
      v = r[k];
    r[k] = 0.4982 * (v + r[(k + 1) % p]);
    y += 0.42 * (v - y);
    d[i] = y * Math.min(1, i / 60);
  }
  return (strings[f] = b);
}
function pluck(f, t, v) {
  const s = ac.createBufferSource(),
    g = ac.createGain();
  s.buffer = string(f);
  g.gain.setValueAtTime(v, t);
  s.connect(g).connect(mus.out);
  /* 농현: 끝을 살짝 떤다 */ if (v > 0.2) {
    s.playbackRate.setValueAtTime(1, t);
    for (let i = 1; i < 9; i++) s.playbackRate.linearRampToValueAtTime(1 + (i % 2 ? 0.011 : -0.006), t + 0.25 + i * 0.07);
  }
  s.start(t);
}
const MODE = [
  [146.8, 174.6, 196, 220, 261.6, 293.7, 349.2, 392],
  [130.8, 155.6, 174.6, 196, 233.1, 261.6, 311.1, 349.2],
  [146.8, 164.8, 196, 220, 246.9, 293.7, 329.6, 392],
  [130.8, 146.8, 174.6, 196, 220, 261.6, 293.7, 349.2],
];
function music() {
  if (mus) return;
  audio();
  const out = ac.createGain(),
    dl = ac.createDelay(1),
    fb = ac.createGain(),
    wet = ac.createGain();
  out.gain.value = 0.34;
  dl.delayTime.value = 0.31;
  fb.gain.value = 0.34;
  wet.gain.value = 0.3;
  out.connect(bus);
  out.connect(dl);
  dl.connect(fb).connect(dl);
  dl.connect(wet).connect(bus);
  const nb = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate),
    d = nb.getChannelData(0);
  let l = 0;
  for (let i = 0; i < d.length; i++) {
    l = 0.985 * l + 0.015 * (Math.random() * 2 - 1);
    d[i] = l * 4;
  }
  const w = ac.createBufferSource(),
    wf = ac.createBiquadFilter(),
    wg = ac.createGain();
  w.buffer = nb;
  w.loop = true;
  wf.type = 'bandpass';
  wf.frequency.value = 420;
  wg.gain.value = 0.05;
  w.connect(wf).connect(wg).connect(bus);
  w.start();
  mus = { out, wf, wg, next: ac.currentTime + 0.4, i: 3, n: 0, bird: 0 };
  setInterval(() => {
    if (document.hidden || !snd || ac.state != 'running') return;
    const t = ac.currentTime,
      M0 = MODE[G.ch],
      beat = [0.52, 0.66, 0.46, 0.56][G.ch],
      nt = st.h >= 20 || st.h < 6;
    const wet = G.ch == 3 && st.s == 1;
    wf.frequency.setTargetAtTime(wet ? 1500 : 380 + 160 * Math.sin(t * 0.4), t, 1);
    wf.Q.value = wet ? 0.35 : 1;
    wg.gain.setTargetAtTime(wet ? (G.storm ? 0.62 : 0.34) : G.ch == 1 ? 0.11 : 0.05, t, 1);
    if (mus.next < t) mus.next = t + 0.05;
    while (mus.next < t + 0.6) {
      const k = mus.n % 16,
        ph = ((mus.n / 16) | 0) % 4;
      if (k == 0) pluck(M0[0] / 2, mus.next, 0.32);
      if (k == 8 && ph % 2) pluck(M0[2] / 2, mus.next, 0.2);
      if (ph != 3 && (k % 4 == 0 || Math.random() < (nt ? 0.22 : 0.42))) {
        mus.i = cl(mus.i + [-2, -1, -1, 1, 1, 2][(Math.random() * 6) | 0], 0, 7);
        if (k == 14) mus.i = 3;
        pluck(M0[mus.i], mus.next, 0.16 + 0.14 * Math.random());
        if (Math.random() < 0.13) pluck(M0[Math.min(7, mus.i + 1)], mus.next + beat * 0.25, 0.12);
      }
      mus.next += beat * (k % 2 ? 0.48 : 0.52);
      mus.n++;
    }
    if (t > mus.bird) {
      mus.bird = t + (nt ? 0.9 : 3) + Math.random() * (nt ? 1 : 5);
      const b = (f, at, du, v) => {
        const o = ac.createOscillator(),
          g = ac.createGain();
        o.frequency.setValueAtTime(f, at);
        o.frequency.linearRampToValueAtTime(f * 1.18, at + du);
        g.gain.setValueAtTime(0, at);
        g.gain.linearRampToValueAtTime(v, at + du * 0.3);
        g.gain.linearRampToValueAtTime(0, at + du);
        o.connect(g).connect(bus);
        o.start(at);
        o.stop(at + du);
      };
      if (G.ch == 3 && !G.storm) for (let i = 0; i < 4; i++) b(620 + Math.random() * 80, t + i * 0.16, 0.09, 0.02);
      else if (nt && G.ch != 1) for (let i = 0; i < 5; i++) b(4300, t + i * 0.07, 0.045, 0.008);
      else if (G.ch == 2) for (let i = 0; i < 3; i++) b(2300 + Math.random() * 900, t + i * 0.13, 0.09, 0.018);
    }
  }, 130);
}
const tone = (f, t = 0, d = 0.5, v = 0.12, type = 'triangle') => {
  try {
    audio();
    const o = ac.createOscillator(),
      g = ac.createGain(),
      n = ac.currentTime + t;
    o.type = type;
    o.frequency.setValueAtTime(f, n);
    if (type == 'sine') o.frequency.exponentialRampToValueAtTime(f * 0.45, n + d);
    g.gain.setValueAtTime(v, n);
    g.gain.exponentialRampToValueAtTime(0.0008, n + d);
    o.connect(g).connect(bus);
    o.start(n);
    o.stop(n + d);
  } catch (e) {}
};
addEventListener(
  'pointerdown',
  () => {
    try {
      music();
      audio();
    } catch (e) {}
  },
  { once: true },
);
const setSnd = (v) => {
  snd = v;
  try {
    localStorage.setItem('eosa-sound', v ? 'on' : 'off');
  } catch (e) {}
  if (bus) bus.gain.setTargetAtTime(v ? 1 : 0, ac.currentTime, 0.05);
};
