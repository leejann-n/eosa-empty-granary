/* ---------- 나무와 풀 ---------- */
let treeK = new Kit(),
  leafK = new Kit(),
  bloomK = new Kit(),
  pineK = new Kit(),
  fruitK = new Kit();
const shade = (a, b) => (x, y) =>
  _c
    .set(a)
    .lerp(new T.Color(b), cl(y * 0.5 + 0.5))
    .clone();
function tree(x, z, s, kind) {
  blocks.push([x, z, 0.8 * s, s]);
  if (kind == 'pine') {
    const c = [
      [x, 0, z],
      [x + 0.35 * s, 1.5 * s, z],
      [x - 0.15 * s, 2.8 * s, z + 0.1],
      [x + 0.25 * s, 4.1 * s, z],
    ];
    treeK.add(tube(c, 0.2 * s, 14, 9), '#8d5238');
    for (const [a, y, b, r] of [
      [0.9, 2.6, 0.3, 1],
      [-1, 3.2, -0.2, 1.05],
      [0.3, 4.3, 0, 1.3],
      [0.2, 3.5, -0.9, 0.9],
    ]) {
      pineK.add(blobs[0], shade('#23593f', '#5a9a5c'), [x + a * s, y * s, z + b * s], [0, a, 0], [r * s, 0.42 * r * s, r * 0.9 * s]);
      pineK.add(
        blobs[1],
        shade('#2f6d49', '#79b468'),
        [x + a * s, (y + 0.27) * s, z + b * s],
        [0, a + 1, 0],
        [r * 0.65 * s, 0.3 * r * s, r * 0.6 * s],
      );
    }
    return;
  }
  const K = kind == 'cherry' ? bloomK : leafK;
  treeK.add(
    tube(
      [
        [x, 0, z],
        [x + 0.08 * s, 1 * s, z],
        [x - 0.05 * s, 2 * s, z],
        [x, 3 * s, z],
      ],
      0.23 * s,
      10,
      9,
    ),
    '#7d5539',
  );
  treeK.add(cyl(0.2 * s, 0.42 * s, 0.5 * s, 10), '#7d5539', [x, 0.2 * s, z]);
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + x;
    treeK.add(
      tube(
        [
          [x, 1.6 * s, z],
          [x + Math.cos(a) * 0.6 * s, 2.3 * s, z + Math.sin(a) * 0.6 * s],
          [x + Math.cos(a) * 1.1 * s, 3 * s, z + Math.sin(a) * 1.1 * s],
        ],
        0.09 * s,
        8,
        6,
      ),
      '#7d5539',
    );
  }
  [
    [0, 3.7, 0, 1.25],
    [1, 3, 0.3, 0.95],
    [-0.95, 3.05, 0.4, 1],
    [0.2, 2.95, -0.95, 0.95],
    [-0.2, 3, 0.95, 0.9],
    [0.55, 3.9, -0.4, 0.8],
    [-0.6, 3.95, -0.3, 0.8],
  ].forEach(([a, y, b, r], i) => K.add(blobs[i % 3], shade('#8f8f8f', '#ffffff'), [x + a * s, y * s, z + b * s], [0, i, 0], r * s * 0.95));
  if (kind == 'gam')
    for (let i = 0; i < 22; i++) {
      const a = i * 2.4,
        h = 2.4 + rnd() * 2;
      fruitK.add(ball(0.14, 12, 8), '#f07d23', [x + Math.cos(a) * 1.65 * s, h * s, z + Math.sin(a) * 1.65 * s], [0, 0, 0], [1, 0.82, 1]);
      fruitK.add(cyl(0.08, 0.05, 0.03, 5), '#5d7a36', [x + Math.cos(a) * 1.65 * s, h * s + 0.11, z + Math.sin(a) * 1.65 * s]);
    }
}
tree(0, -16.5, 1.7, 'oak');
tree(-4.6, -21, 1.1, 'pine');
tree(5.5, -19, 1.2, 'pine');
tree(-21, -3, 1.15, 'pine');
tree(-22, -9, 1, 'pine');
tree(21.5, -10.5, 1.15, 'pine');
tree(13, -15.5, 1.2, 'gam');
tree(21.5, 6, 0.95, 'pine');
tree(-19.5, 11.5, 1.1, 'cherry');
tree(-14.5, 17, 1.15, 'cherry');
tree(-5.2, 16.3, 0.95, 'cherry');
tree(6.4, -15.2, 0.95, 'gam');
tree(-13, -20.5, 1.1, 'pine');
tree(9, -22, 1.1, 'oak');
tree(19.5, 14.5, 1, 'gam');
tree(7.2, 19.5, 0.9, 'cherry');
tree(-22.5, 4.5, 0.9, 'oak');
tree(12, 20.5, 1, 'pine');
tree(-7.5, 22, 1, 'pine');
const shrub = [
  [-14, -3.8],
  [-6.2, -6],
  [5.4, -5.8],
  [13.6, -4],
  [-20.5, 8],
  [3.3, 3.4],
  [-2.9, 20],
  [16.6, 18],
];
shrub.forEach(([x, z], i) => {
  for (let j = 0; j < 3; j++)
    leafK.add(blobs[j], shade('#858585', '#fff'), [x + (j - 1) * 0.45, 0.35, z + (j % 2) * 0.3], [0, j, 0], 0.5 + 0.12 * (j % 2));
  for (let j = 0; j < 7; j++)
    fruitK.add(ball(0.075, 8, 6), i % 2 ? '#e2526a' : '#fff3f6', [
      x + Math.cos(j * 2.4) * 0.75,
      0.45 + 0.09 * (j % 4),
      z + 0.12 + Math.sin(j * 2.4) * 0.55,
    ]);
});
const fruit = fruitK.mesh();
S.add(
  treeK.mesh(),
  leafK.mesh(M.leaf),
  bloomK.mesh(M.bloom),
  pineK.mesh(std({ vertexColors: true }, { snow: 0.95, sway: 0.01, leafy: 1 })),
  fruit,
);
/* 바깥 숲: 네 구역으로 나눠 보이는 곳만 그린다 */
{
  const fine = blobs;
  blobs = [0, 2, 4].map((s) => blob(s, 2));
  const pineM = std({ vertexColors: true }, { snow: 0.95, sway: 0.01, leafy: 1 });
  for (let q = 0; q < 4; q++) {
    treeK = new Kit();
    leafK = new Kit();
    bloomK = new Kit();
    pineK = new Kit();
    fruitK = new Kit();
    let n = 0,
      g = 0;
    while (n < 19 && g++ < 900) {
      const a = ((q + rnd()) * PI) / 2,
        d = rr(24, 43.4),
        x = Math.cos(a) * d,
        z = Math.sin(a) * d;
      if (
        nearRoad(x, z, 1.6) ||
        inPad(x, z, 1.8) ||
        Math.hypot(x + 27, z + 24) < 8.5 ||
        Math.hypot(x - 5, z - 44) < 6 ||
        Math.hypot(x - 39, (z - 12.6) * 0.8) < 7.5 ||
        blocks.some((b) => Math.hypot(b[0] - x, b[1] - z) < b[2] + 2.1) ||
        BLD.some((b) => z > b.z && Math.hypot(b.x - x, b.z + 4 - z) < 6)
      )
        continue;
      tree(x, z, rr(0.85, 1.35), ['pine', 'oak', 'pine', 'cherry', 'pine'][n % 5]);
      n++;
    }
    S.add(treeK.mesh(), leafK.mesh(M.leaf), bloomK.mesh(M.bloom), pineK.mesh(pineM));
  }
  blobs = fine;
  /* 대숲 */
  const k = new Kit();
  for (let i = 0; i < 8; i++) {
    k.add(cyl(0.085 - 0.005 * i, 0.09 - 0.005 * i, 0.86, 8), i % 2 ? '#7fae5a' : '#8dbb63', [0.004 * i * i, 0.45 + i * 0.88, 0]);
    k.add(tor(0.092 - 0.005 * i, 0.012), '#d8e2a8', [0.004 * i * i, 0.89 + i * 0.88, 0], [PI / 2, 0, 0]);
  }
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4,
      h = 3.4 + i * 0.15;
    k.add(ball(1, 6, 4), i % 2 ? '#5d9a48' : '#79b45a', [Math.cos(a) * 0.5, h, Math.sin(a) * 0.5], [0, -a, -0.5], [0.46, 0.03, 0.09]);
  }
  const g = k.mesh().geometry,
    m = new T.InstancedMesh(g, std({ vertexColors: true }, { snow: 0.7, sway: 0.016 }), 130);
  for (let i = 0; i < 130; i++) {
    const a = rnd() * 7,
      d = Math.sqrt(rnd()) * 7.6,
      s = rr(0.75, 1.15);
    _m.compose(
      _v.set(-27 + Math.cos(a) * d, 0, -24 + Math.sin(a) * d),
      _q.setFromEuler(_e.set(rr(-0.05, 0.05), rnd() * 7, rr(-0.05, 0.05))),
      new T.Vector3(s, s, s),
    );
    m.setMatrixAt(i, _m);
  }
  m.castShadow = m.receiveShadow = true;
  m.computeBoundingSphere();
  S.add(m);
  blocks.push([-27, -24, 6]);
}
function field(geo, mat, n, ok, sc, col) {
  const m = new T.InstancedMesh(geo, mat, n);
  let i = 0,
    g = 0;
  while (i < n && g++ < n * 30) {
    const p = ok(i);
    if (!p) continue;
    const s = rr(...sc);
    _m.compose(_v.set(p[0], 0, p[1]), _q.setFromEuler(_e.set(0, rnd() * 7, 0)), new T.Vector3(s, s, s));
    m.setMatrixAt(i, _m);
    if (col) m.setColorAt(i, _c.set(col[i % col.length]));
    i++;
  }
  m.count = i;
  m.receiveShadow = true;
  S.add(m);
  return m;
}
const blade = (n, h, w, sp) => {
  const p = [],
    nn = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * PI * 2,
      c = Math.cos(a),
      s = Math.sin(a);
    p.push(c * 0.02 - s * w, 0, s * 0.02 + c * w, c * 0.02 + s * w, 0, s * 0.02 - c * w, c * sp, h * (0.8 + 0.2 * (i % 2)), s * sp);
    for (let j = 0; j < 3; j++) nn.push(0, 1, 0);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(nn, 3));
  return g;
};
const open = (d = 0) => {
  const a = rnd() * 7,
    r = Math.sqrt(rnd()) * 45.2,
    x = Math.cos(a) * r,
    z = Math.sin(a) * r;
  return nearRoad(x, z, 0.35 + d) ||
    inPond(x, z, 1.13) ||
    inPad(x, z, 0.6) ||
    Math.hypot((x - 39.3) / 5, (z - 12.6) / 7.6) < 1 ||
    blocks.some((b) => b[2] > 1.2 && (b[0] - x) ** 2 + (b[1] - z) ** 2 < (b[2] - 0.6) ** 2)
    ? null
    : [x, z];
};
const grassM = field(
  blade(7, 0.42, 0.04, 0.19),
  M.grass,
  innerWidth < 760 ? 3800 : 6200,
  () => open(),
  [0.5, 0.95],
  ['#fff', '#e4f5c8', '#cfe8a8'],
);
const flowerG = (() => {
  const k = new Kit();
  k.add(cyl(0.012, 0.015, 0.3, 5), '#5d9a45', [0, 0.15, 0]);
  for (let i = 0; i < 5; i++)
    k.add(ball(0.055, 8, 6), '#fff', [Math.cos(i * 1.257) * 0.06, 0.31, Math.sin(i * 1.257) * 0.06], [0, 0, 0], [1, 0.5, 1]);
  k.add(ball(0.035, 8, 6), '#f5c542', [0, 0.33, 0]);
  return k.mesh().geometry;
})();
const flowers = field(
  flowerG,
  std({ vertexColors: true }, { sway: 0.12 }),
  1000,
  () => open(0.1),
  [0.8, 1.4],
  ['#ff9db5', '#ffffff', '#ffd95e', '#b9a2ee'],
);
const rice = field(
  blade(9, 1, 0.03, 0.24),
  M.rice,
  PAD.length * 120,
  (i) => {
    const p = PAD[(i / 120) | 0],
      j = i % 120;
    return [p[0] - 1.75 + (j % 12) * 0.318 + rr(-0.04, 0.04), p[1] - 1.65 + ((j / 12) | 0) * 0.366 + rr(-0.04, 0.04)];
  },
  [0.8, 1.1],
  ['#fff', '#f1f4d8', '#e6ecc8'],
);
const mud = new T.Mesh(
  (() => {
    const k = new Kit();
    for (const p of PAD) k.add(box(4, 0.04, 4), '#fff', [p[0], 0.05, p[1]]);
    return k.mesh().geometry;
  })(),
  std({ color: '#7c6a4a', roughness: 0.45 }, { snow: 0.8 }),
);
mud.receiveShadow = true;
S.add(mud);
