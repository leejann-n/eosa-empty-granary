const PI = Math.PI,
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed = 7;
const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  },
  rr = (a, b) => a + (b - a) * rnd();
const mix = (a, b, t) => a + (b - a) * t,
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const U = {
  uSnow: { value: 0 },
  uT: { value: 0 },
  uGrow: { value: 0.5 },
  uDay: { value: 1 },
  uGold: { value: 0 },
  uMe: { value: new T.Vector3(0, -99, 0) },
};
