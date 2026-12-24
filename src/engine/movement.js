/* ---------- 움직임 ---------- */
const v2 = new T.Vector2(),
  turn = (a, b, k) => {
    let d = ((((b - a + PI) % (PI * 2)) + PI * 2) % (PI * 2)) - PI;
    return a + d * k;
  };
/* 길찾기: 0.5칸 격자에서 갈 수 있는 가장 가까운 곳까지 */
const GW = 212,
  gx = (v) => cl(Math.round((v + 53) * 2), 0, GW - 1),
  gv = (i) => i / 2 - 53,
  wall = new Uint8Array(GW * GW);
for (let j = 0; j < GW; j++)
  for (let i = 0; i < GW; i++) {
    const x = gv(i),
      z = gv(j);
    wall[j * GW + i] =
      (Math.hypot(x, z) > RAD - 2 && !(Math.abs(x - 5) < 1.1 && z > 40 && z < 51)) ||
      blocks.some((b) => Math.hypot(x - b[0], z - b[1]) < b[2] + 0.28)
        ? 1
        : 0;
  }
const free = (x, z) => !wall[gx(z) * GW + gx(x)],
  from = new Int32Array(GW * GW),
  cost = new Float32Array(GW * GW);
const clear = (a, b) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n = Math.ceil(d * 4);
  for (let i = 0; i <= n; i++) if (!free(mix(a[0], b[0], i / n), mix(a[1], b[1], i / n))) return false;
  return true;
};
function route(p, to) {
  const P = [p.x, p.y];
  if (clear(P, to)) return [to];
  from.fill(-1);
  const s0 = gx(p.y) * GW + gx(p.x);
  from[s0] = s0;
  cost[s0] = 0;
  const q = [s0];
  let best = s0,
    bd = 1e9;
  for (let h = 0; h < q.length; h++) {
    const c = q[h],
      ci = c % GW,
      cj = (c / GW) | 0,
      d = Math.hypot(gv(ci) - to[0], gv(cj) - to[1]);
    if (!wall[c] && d < bd - 0.01) {
      bd = d;
      best = c;
    }
    for (let k = 0; k < 8; k++) {
      const di = [1, -1, 0, 0, 1, 1, -1, -1][k],
        dj = [0, 0, 1, -1, 1, -1, 1, -1][k],
        i = ci + di,
        j = cj + dj;
      if (i < 0 || j < 0 || i >= GW || j >= GW) continue;
      const n = j * GW + i;
      if (from[n] >= 0 || (wall[n] && !wall[c])) continue;
      if (k > 3 && (wall[cj * GW + i] || wall[j * GW + ci]) && !wall[c]) continue;
      from[n] = c;
      q.push(n);
    }
  }
  const r = [];
  for (let c = best; c != s0; c = from[c]) r.unshift([gv(c % GW), gv((c / GW) | 0)]);
  const o = [];
  let a = P,
    i = 0;
  while (i < r.length) {
    let k = i;
    for (let n = Math.min(r.length - 1, i + 40); n > i; n--)
      if (clear(a, r[n])) {
        k = n;
        break;
      }
    o.push((a = r[k]));
    i = k + 1;
  }
  return o;
}
function walk(f, dt, sp) {
  if (!f.to) return 0;
  let mx, mz;
  if (f.kb) {
    mx = f.to[0] - f.p.x;
    mz = f.to[1] - f.p.y;
  } else {
    if (f.key !== f.to) {
      f.key = f.to;
      f.path = route(f.p, f.to);
      f.tt = 0;
    }
    f.tt = (f.tt || 0) + dt;
    while (f.path.length && Math.hypot(f.path[0][0] - f.p.x, f.path[0][1] - f.p.y) < 0.2) f.path.shift();
    if (!f.path.length || f.tt > 40) {
      f.to = null;
      return 0;
    }
    mx = f.path[0][0] - f.p.x;
    mz = f.path[0][1] - f.p.y;
  }
  const d = Math.hypot(mx, mz) || 1;
  mx /= d;
  mz /= d;
  const fx = mx,
    fz = mz;
  if (!f.me)
    for (const o of folk)
      if (o !== f && !o.gone) {
        const ax = f.p.x - o.p.x,
          az = f.p.y - o.p.y,
          q = Math.hypot(ax, az) || 0.01;
        if (q < 1) {
          mx += (ax / q) * (1 - q);
          mz += (az / q) * (1 - q);
        }
      }
  const l = Math.min(sp * dt, f.kb ? 9 : d),
    x = f.p.x + mx * l,
    z = f.p.y + mz * l,
    here = !free(f.p.x, f.p.y);
  if (here || free(x, z)) f.p.set(x, z);
  else if (free(x, f.p.y)) f.p.x = x;
  else if (free(f.p.x, z)) f.p.y = z;
  else if (!f.kb) f.p.set(f.p.x + fx * l, f.p.y + fz * l);
  f.dir = turn(f.dir, Math.atan2(fx, fz), 1 - Math.exp(-9 * dt));
  return sp;
}
function moveFolk(f, dt, night) {
  const o = f.o,
    sel = st.sel == f.i,
    low = st.mood < 45;
  let v = 0;
  if (f.to) v = walk(f, dt, (o.speed || 1.15) * (low ? 0.7 : 1) * (f.user ? 1.5 : 1));
  else {
    f.user = 0;
    f.wait -= dt;
    if (!f.me && !sel && f.wait < 0) {
      if (st.h >= 21) {
        f.to = o.home;
        f.wait = 1;
        if (Math.hypot(f.p.x - o.home[0], f.p.y - o.home[1]) < 3) {
          f.gone = 1;
          f.to = null;
        }
      } else if (night > 0.55 && !o.far) {
        const a = (f.i / 15) * PI * 2;
        const x = Math.cos(a) * 3.1,
          z = 1 + Math.sin(a) * 3.1;
        if (Math.hypot(f.p.x - x, f.p.y - z) > 0.5) f.to = [x, z];
        else f.dir = turn(f.dir, Math.atan2(-f.p.x, 1 - f.p.y), 0.3);
        f.wait = 2;
      } else {
        const s = o.spots[(Math.random() * o.spots.length) | 0];
        f.to = [s[0] + Math.random() * 1.4 - 0.7, s[1] + Math.random() * 1.4 - 0.7];
        f.wait = 3 + Math.random() * 6;
      }
    }
    if (sel || f.look) f.dir = turn(f.dir, Math.atan2(cam.position.x - f.p.x, cam.position.z - f.p.y), 1 - Math.exp(-6 * dt));
  }
  const on = v > 0;
  f.g = mix(f.g || 0, on ? 1 : 0, 1 - Math.exp(-10 * dt));
  f.ph += dt * (on ? Math.min(v, 2) * 5.4 : 1.6);
  const s = Math.sin(f.ph),
    g = f.g,
    T0 = U.uT.value;
  f.root.position.set(f.p.x, 0, f.p.y);
  f.root.rotation.y = f.dir;
  f.lL.rotation.x = s * 0.75 * g;
  f.lR.rotation.x = -s * 0.75 * g;
  f.lL.position.y = 0.44 + Math.max(0, s) * 0.05 * g;
  f.lR.position.y = 0.44 + Math.max(0, -s) * 0.05 * g;
  const br = Math.sin(T0 * 2.2 + f.i);
  f.hi = Math.max(0, f.hi - dt);
  const bow = f.hi > 0 ? Math.sin(cl(f.hi / 1.6) * PI) : 0;
  f.bob.position.y = Math.abs(s) * 0.055 * g;
  f.bob.scale.set(1 - 0.012 * br * (1 - g), 1 + 0.014 * br * (1 - g) + 0.02 * Math.abs(s) * g, 1 - 0.012 * br * (1 - g));
  f.bob.rotation.set(0.05 * g + bow * 0.55 + (low ? 0.07 : 0), 0, s * 0.05 * g);
  const talk = f.talk > 0;
  f.talk = Math.max(0, (f.talk || 0) - dt);
  f.aL.rotation.set(-s * 0.8 * g - bow * 0.6 - (talk ? 0.35 + 0.3 * Math.sin(T0 * 7) : 0), 0, -0.3 - 0.05 * br);
  f.aR.rotation.set(
    (o.cane ? -0.25 : s * 0.8 * g) -
      bow * 0.6 -
      (o.fan && !g ? 0.9 : 0) -
      (o.hoe && !on && !sel && night < 0.5 ? 0.8 + 0.6 * Math.sin(T0 * 3.4) : 0),
    0,
    0.3 + 0.05 * br,
  );
  f.head.rotation.set(
    (talk ? 0.07 * Math.sin(T0 * 9) : 0) + (low ? 0.12 : 0) + 0.02 * br,
    (1 - g) * 0.22 * Math.sin(T0 * 0.55 + f.i * 2) * (sel ? 0.2 : 1),
    s * -0.04 * g + 0.03 * Math.sin(T0 * 0.8 + f.i),
  );
  if (o._sk) o._sk.rotation.x = 0.03 * s * g;
  f.blink -= dt;
  const base = low ? 'sad' : night > 0.55 && !on && f.i % 3 == 0 ? 'happy' : f.smile > 0 ? 'happy' : 'calm';
  f.smile = Math.max(0, (f.smile || 0) - dt);
  if (f.blink < -0.13) f.blink = 2 + Math.random() * 3.5;
  f.face(talk ? (Math.sin(T0 * 14) > 0 ? 'talk' : base) : f.blink < 0 ? 'blink' : base);
}
function moveBeast(b, dt, sp, r, home) {
  let v = 0;
  if (b.to) v = walk(b, dt, sp);
  else if ((b.wait -= dt) < 0) {
    b.wait = 2 + Math.random() * 5;
    const h = home();
    b.to = [h[0] + (Math.random() - 0.5) * r, h[1] + (Math.random() - 0.5) * r];
  }
  b.g = mix(b.g || 0, v ? 1 : 0, 1 - Math.exp(-9 * dt));
  b.ph += dt * (b.hen ? 16 : 8);
  const s = Math.sin(b.ph) * b.g;
  b.root.position.set(b.p.x, b.hen ? Math.abs(s) * 0.06 : 0, b.p.y);
  b.root.rotation.y = b.dir;
  if (b.hen) {
    b.root.rotation.x = b.g < 0.2 && Math.sin(U.uT.value * 2 + b.ph) > 0.3 ? 0.5 + 0.3 * Math.sin(U.uT.value * 12) : 0;
    return;
  }
  b.legs.forEach((l, i) => (l.rotation.x = (i == 0 || i == 3 ? s : -s) * 0.6));
  b.bob.position.y = Math.abs(s) * 0.04;
  b.head.rotation.set(
    b.ox && b.g < 0.3 ? 0.35 + 0.15 * Math.sin(U.uT.value * 3) : 0.05 * Math.sin(U.uT.value * 2),
    0.25 * Math.sin(U.uT.value * 0.7),
    0,
  );
}
