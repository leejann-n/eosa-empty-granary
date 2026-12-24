const folk = WHO.map((o, i) => {
  const f = makeFolk(o);
  f.i = i;
  f.p = new T.Vector2(...o.spots[0]);
  f.to = null;
  f.wait = i * 0.8;
  f.ph = i;
  f.mood = 'calm';
  f.dir = 0;
  f.hi = 0;
  f.blink = 2 + i * 0.37;
  f.root.position.set(f.p.x, 0, f.p.y);
  return f;
});

/* ---------- 동물 ---------- */
function beast(o) {
  const root = new T.Group(),
    bob = new T.Group(),
    k = new Kit(),
    h = new Kit(),
    head = new T.Group();
  root.add(bob);
  const c = o.c,
    l = o.l;
  k.add(caps(0.3, 0.55), (x, y, z) => c, [0, 0.62, 0], [PI / 2, 0, 0], [1, 1, 0.95]);
  k.add(ball(0.27, 20, 14), l, [0, 0.52, 0.25], [0, 0, 0], [0.9, 0.8, 1]);
  h.add(ball(0.29, 26, 18), c, [0, 0, 0], [0, 0, 0], [1.02, 0.92, 1]);
  if (o.ox) {
    h.add(ball(0.2, 20, 14), l, [0, -0.1, 0.27], [0, 0, 0], [1.05, 0.78, 0.8]);
    for (const s of [-1, 1]) {
      h.add(ball(0.026, 8, 6), '#7a4a3a', [s * 0.08, -0.07, 0.42]);
      h.add(
        tube(
          [
            [s * 0.18, 0.2, 0],
            [s * 0.3, 0.32, 0.02],
            [s * 0.26, 0.46, 0.08],
          ],
          0.045,
          8,
          8,
        ),
        '#efe3c8',
      );
      h.add(ball(0.1, 12, 8), c, [s * 0.36, 0.08, -0.02], [0, 0, s * -0.3], [1.4, 0.6, 0.5]);
      k.add(ball(0.05, 8, 6), '#d6402f', [s * 0.1, 0.62, 0.62]);
    }
    h.add(ball(0.075, 12, 8), '#f2c14b', [0, -0.33, 0.12]);
    k.add(
      tube(
        [
          [0, 0.75, -0.55],
          [0.05, 0.6, -0.7],
          [0.03, 0.32, -0.68],
        ],
        0.025,
        8,
        6,
      ),
      c,
    );
    k.add(ball(0.05, 8, 6), '#6b4326', [0.03, 0.3, -0.68]);
  } else {
    h.add(ball(0.14, 18, 12), l, [0, -0.07, 0.25], [0, 0, 0], [1, 0.8, 1.05]);
    h.add(ball(0.045, 12, 8), '#2a201c', [0, -0.02, 0.39], [0, 0, 0], [1.2, 0.85, 0.8]);
    h.add(
      tube(
        [
          [-0.06, -0.11, 0.37],
          [0, -0.09, 0.395],
          [0.06, -0.11, 0.37],
        ],
        0.009,
        8,
        5,
      ),
      '#5a3328',
    );
    for (const s of [-1, 1]) {
      h.add(new T.ConeGeometry(0.1, 0.22, 14), c, [s * 0.17, 0.29, -0.02], [0.1, 0, -s * 0.2], [1, 1, 0.6]);
      h.add(new T.ConeGeometry(0.055, 0.14, 10), '#f3b3a0', [s * 0.17, 0.28, 0.03], [0.1, 0, -s * 0.2], [1, 1, 0.4]);
    }
    k.add(
      tube(
        [
          [0, 0.72, -0.5],
          [0, 0.98, -0.66],
          [0, 1.12, -0.5],
          [0, 1.02, -0.4],
        ],
        0.085,
        14,
        10,
      ),
      l,
    );
    k.add(tor(0.2, 0.03), '#d6402f', [0, 0.72, 0.47], [0.5, 0, 0]);
  }
  for (const s of [-1, 1]) {
    h.add(ball(0.044, 12, 10), '#1f1612', [s * 0.125, 0.05, 0.245], [0, 0, 0], [0.9, 1.15, 0.6]);
    h.add(ball(0.014, 6, 5), '#fff', [s * 0.125 + 0.012, 0.075, 0.275]);
    h.add(ball(0.05, 10, 8), '#f7a08c', [s * 0.2, -0.05, 0.19], [0, 0, 0], [0.8, 0.5, 0.5]);
  }
  head.position.set(0, 0.92, 0.55);
  head.add(h.mesh(M.folk));
  bob.add(k.mesh(M.folk), head);
  const legs = [
    [-0.16, 0.27],
    [0.16, 0.27],
    [-0.16, -0.3],
    [0.16, -0.3],
  ].map(([x, z]) => {
    const g = new T.Group(),
      q = new Kit();
    q.add(caps(0.085, 0.24), c, [0, -0.2, 0]);
    q.add(ball(0.095, 12, 8), o.ox ? '#4a3426' : l, [0, -0.38, 0.02], [0, 0, 0], [1, 0.55, 1.15]);
    g.add(q.mesh(M.folk));
    g.position.set(x, 0.44, z);
    root.add(g);
    return g;
  });
  root.scale.setScalar(o.s);
  S.add(root);
  return { root, bob, head, legs, p: new T.Vector2(...o.at), dir: 0, wait: 1, ph: 0, to: null, ...o };
}
const dog = beast({ c: '#fff6e4', l: '#ffffff', s: 0.95, at: [-1.5, 4.6] }),
  ox = beast({ c: '#c98545', l: '#f0d3a4', s: 1.9, ox: 1, at: [4, 12.3] });
const hens = [0, 1, 2, 3].map((i) => {
  const k = new Kit(),
    c = ['#fff', '#c9783f', '#fff3dc', '#8a4a2c'][i];
  k.add(ball(0.2, 18, 12), c, [0, 0.28, 0], [-0.15, 0, 0], [0.85, 0.9, 1.15]);
  k.add(ball(0.115, 14, 10), c, [0, 0.5, 0.16]);
  k.add(new T.ConeGeometry(0.035, 0.09, 8), '#f0a23a', [0, 0.49, 0.29], [PI / 2, 0, 0]);
  for (let j = 0; j < 3; j++) k.add(ball(0.032, 8, 6), '#d6402f', [0, 0.61 - 0.01 * j, 0.2 - j * 0.05]);
  k.add(ball(0.026, 8, 6), '#d6402f', [0, 0.42, 0.26]);
  for (const s of [-1, 1]) {
    k.add(ball(0.017, 8, 6), '#111', [s * 0.09, 0.53, 0.21]);
    k.add(ball(0.13, 12, 8), new T.Color(c).multiplyScalar(0.88), [s * 0.15, 0.3, -0.02], [0, 0, 0], [0.35, 0.7, 1.05]);
    k.add(cyl(0.013, 0.013, 0.14, 5), '#f0a23a', [s * 0.07, 0.07, 0]);
  }
  for (let j = -1; j < 2; j++) k.add(ball(0.09, 10, 8), j ? c : '#3a4a44', [j * 0.05, 0.42, -0.24], [-0.7, 0, 0], [0.35, 1.3, 0.6]);
  const m = k.mesh(M.folk);
  S.add(m);
  return { root: m, p: new T.Vector2(7 + i * 0.6, -4 + i * 0.3), dir: i, wait: i, to: null, ph: i, hen: 1 };
});
