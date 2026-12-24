const blob = (s, q = 4) => {
  const g = new T.IcosahedronGeometry(1, q),
    P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    _v.fromBufferAttribute(P, i);
    const n = 1 + 0.09 * Math.sin(_v.x * 6 + s) * Math.sin(_v.y * 7 + s * 2) + 0.07 * Math.sin(_v.z * 9 + s);
    _v.multiplyScalar(n);
    P.setXYZ(i, _v.x, _v.y, _v.z);
  }
  /* 매끈한 법선: 방향 그대로 사용 */ const N = g.attributes.normal;
  for (let i = 0; i < P.count; i++) {
    _v.fromBufferAttribute(P, i).normalize();
    N.setXYZ(i, _v.x, _v.y, _v.z);
  }
  return g;
};
let blobs = [0, 2, 4].map((s) => blob(s));
/* ==================== 넓어진 고을 ==================== */
const spin = [],
  LK = new Kit();
const lantern = (k, x, z) => {
  k.add(cyl(0.05, 0.07, 2.3, 8), WOOD2, [x, 1.15, z]);
  k.add(
    tube(
      [
        [x, 2.2, z],
        [x + 0.2, 2.42, z],
        [x + 0.45, 2.35, z],
      ],
      0.035,
      8,
      6,
    ),
    WOOD2,
  );
  LK.add(cyl(0.17, 0.17, 0.24, 12), '#d6402f', [x + 0.45, 2.1, z]);
  LK.add(cyl(0.17, 0.17, 0.24, 12), '#2c6fa8', [x + 0.45, 1.86, z]);
  for (const y of [2.23, 1.73]) k.add(cyl(0.18, 0.18, 0.04, 12), '#f2c14b', [x + 0.45, y, z]);
  blocks.push([x, z, 0.3]);
};
const boulder = (k, x, z, s, i = 0) =>
  k.add(blobs[i % 3], ['#a8a498', '#96938a', '#b9b4a5'][i % 3], [x, s * 0.35, z], [i, i * 2, i * 0.7], [s * 1.15, s * 0.85, s], 0.3);
const sackG = smooth(
    [
      [0.01, 0],
      [0.36, 0],
      [0.43, 0.3],
      [0.33, 0.62],
      [0.12, 0.73],
      [0.18, 0.85],
    ],
    12,
  ),
  sack = (k, x, y, z, r = 0) =>
    k.add(new T.LatheGeometry(sackG, 16), ['#dcc08a', '#cfb07a', '#e2c897'][((x * 7 + z * 3) | 0) & 1], [x, y, z], [0, 0, r]);
const fence = (k, pts) => {
  for (let s = 0; s < pts.length - 1; s++) {
    const [a, b] = [pts[s], pts[s + 1]],
      L = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.ceil(L / 0.19);
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        x = mix(a[0], b[0], t),
        z = mix(a[1], b[1], t);
      k.add(
        cyl(0.035, 0.045, 1 + 0.16 * Math.sin(i * 2.7), 5),
        i % 3 ? '#9a7a4e' : '#b08d5a',
        [x, 0.5, z],
        [0.08 * Math.sin(i), 0, 0.08 * Math.cos(i * 1.7)],
      );
    }
    for (const y of [0.35, 0.75])
      k.add(cyl(0.03, 0.03, L, 5), '#7d5f3a', [(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2], [PI / 2, 0, Math.atan2(a[0] - b[0], b[1] - a[1])]);
    for (let i = 0; i <= L; i += 0.9) blocks.push([mix(a[0], b[0], i / L), mix(a[1], b[1], i / L), 0.35]);
  }
};
/* 서당 */
{
  house(-33, -10, 0.08, 6, 4, true);
  const k = new Kit();
  for (let i = 0; i < 4; i++) {
    const x = -35.6 + i * 1.7,
      z = -3.2 + (i % 2) * 0.5;
    k.add(rbox(1, 0.07, 0.5, 0.03), '#9a5f38', [x, 0.42, z]);
    for (const a of [-1, 1]) k.add(box(0.07, 0.4, 0.4), '#7a4528', [x + a * 0.4, 0.2, z]);
    k.add(box(0.34, 0.02, 0.42), '#fff8e6', [x, 0.47, z]);
    k.add(box(0.03, 0.01, 0.26), '#222', [x + 0.04, 0.485, z]);
    k.add(cyl(0.05, 0.05, 0.04, 10), '#222', [x + 0.36, 0.48, z]);
    k.add(rbox(0.6, 0.08, 0.5, 0.04), ['#4f7fa3', '#c8605a', '#6b9a6a', '#d9a441'][i], [x, 0.06, z + 0.65]);
    blocks.push([x, z, 0.55]);
  }
  fence(k, [
    [-39, -6],
    [-39.2, -1.5],
    [-35, 0.8],
  ]);
  fence(k, [
    [-31, 0.6],
    [-27.4, -1.6],
  ]);
  lantern(k, -28.2, -5.2);
  k.add(cyl(0.09, 0.11, 2.6, 8), WOOD2, [-29.2, 1.3, -7.4]);
  k.add(rbox(1.5, 0.6, 0.08, 0.05), '#2f3a36', [-29.2, 2.2, -7.3]);
  for (let i = 0; i < 2; i++) k.add(box(0.3, 0.05, 0.02), '#f4ecd8', [-29.5 + i * 0.6, 2.25, -7.24]);
  S.add(k.mesh());
}
/* 나루터와 배 */
const dockM = (() => {
  const k = new Kit();
  for (let i = 0; i < 24; i++)
    k.add(rbox(2.5, 0.12, 0.32, 0.03), ['#a9764a', '#b98656', '#9c6b42'][i % 3], [5 + 0.04 * Math.sin(i * 3), 0, 43.6 + i * 0.35]);
  for (let i = 0; i < 5; i++)
    for (const s of [-1, 1]) {
      k.add(cyl(0.13, 0.15, 3.6, 9), WOOD2, [5 + s * 1.22, -1.2, 44 + i * 1.9]);
      k.add(tor(0.15, 0.035), '#d8b878', [5 + s * 1.22, 0.35, 44 + i * 1.9], [PI / 2, 0, 0]);
    }
  const m = k.mesh();
  S.add(m);
  const q = new Kit();
  for (const [x, z, c] of [
    [8.2, 41.6, 0],
    [9, 42, 1],
    [8.5, 40.8, 2],
  ]) {
    q.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.01, 0],
            [0.34, 0],
            [0.42, 0.38],
          ],
          8,
        ),
        18,
      ),
      '#b98f52',
      [x, 0, z],
    );
    for (let i = 0; i < 6; i++)
      q.add(
        ball(0.13, 10, 7),
        c ? '#8fb0b8' : '#c9d3d0',
        [x + Math.cos(i) * 0.2, 0.36 + 0.05 * (i % 2), z + Math.sin(i) * 0.2],
        [0, i, 0.3],
        [1.7, 0.5, 0.6],
      );
  }
  blocks.push([8.5, 41.5, 1]);
  for (const s of [0, 1]) q.add(cyl(0.05, 0.05, 2, 7), WOOD, [1.4, 1, 39.6 + s * 2.4]);
  for (let i = 0; i < 9; i++) {
    q.add(
      tube(
        [
          [1.4, 1.8, 39.6 + i * 0.3],
          [1.45, 0.3, 39.6 + i * 0.3],
        ],
        0.012,
        4,
        4,
      ),
      '#e8dcc0',
    );
    q.add(
      tube(
        [
          [1.42, 0.35 + i * 0.17, 39.6],
          [1.46, 0.3 + i * 0.17, 40.8],
          [1.42, 0.35 + i * 0.17, 42],
        ],
        0.012,
        8,
        4,
      ),
      '#e8dcc0',
    );
  }
  blocks.push([1.4, 40.8, 1]);
  lantern(q, 2.8, 43);
  S.add(q.mesh());
  return m;
})();
const boat = (() => {
  const g = new T.Group(),
    k = new Kit(),
    hull = new T.SphereGeometry(1, 28, 14, 0, PI * 2, PI / 2, PI / 2),
    P = hull.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const z = P.getZ(i);
    P.setY(i, P.getY(i) + Math.abs(z) ** 3 * 0.55);
  }
  hull.computeVertexNormals();
  k.add(hull, (x, y) => (Math.round(y * 9) % 2 ? '#8f5a34' : '#a56a3e'), [0, 0.9, 0], [0, 0, 0], [1.7, 1.15, 4]);
  const inn = hull.clone();
  inn.setIndex([...hull.index.array].reverse());
  inn.computeVertexNormals();
  k.add(inn, '#6f4428', [0, 0.93, 0], [0, 0, 0], [1.58, 1, 3.8]);
  k.add(new T.CircleGeometry(1, 28).rotateX(-PI / 2), '#b98656', [0, 0.55, 0], [0, 0, 0], [1.4, 1, 3.3]);
  k.add(cyl(0.09, 0.13, 6.4, 10), WOOD2, [0, 3.7, -0.4]);
  for (let i = 0; i < 6; i++) {
    k.add(cyl(0.05, 0.05, 3.4, 7), '#7d5f3a', [0.05, 2.4 + i * 0.75, -0.25], [0, 0, PI / 2]);
    if (i < 5)
      k.add(
        new T.CylinderGeometry(2.2, 2.2, 0.74, 14, 1, true, -0.8, 1.6),
        i % 2 ? '#e9d8b2' : '#f1e4c6',
        [0.05, 2.78 + i * 0.75, -1.75],
        [0, 0, 0],
      );
  }
  const m = k.mesh(std({ vertexColors: true, side: T.DoubleSide }, { snow: 0.8 }));
  g.add(m);
  g.position.set(11.2, -2.4, 48.2);
  g.rotation.y = 0.12;
  S.add(g);
  return g;
})();
const cargo = (() => {
  const k = new Kit();
  for (let i = 0; i < 14; i++) sack(k, -0.7 + (i % 3) * 0.7, 0.55 + (i > 8 ? 0.6 : 0), -2 + (((i / 3) | 0) % 3) * 0.95 + 1.6);
  const m = k.mesh();
  boat.add(m);
  return m;
})();
/* 장터 */
{
  const k = new Kit();
  [
    [-26.5, 24.2, '#d6533f', '#fff3df'],
    [-21.2, 22.8, '#2f8c77', '#fff3df'],
    [-15.8, 24.4, '#3a6ea8', '#fff3df'],
  ].forEach(([x, z, c, d], n) => {
    for (const a of [-1, 1])
      for (const b of [-1, 1]) k.add(cyl(0.06, 0.07, b > 0 ? 2.1 : 2.6, 8), WOOD2, [x + a * 1.55, b > 0 ? 1.05 : 1.3, z + b * 0.95]);
    for (let i = 0; i < 8; i++) k.add(rbox(0.44, 0.05, 2.6, 0.02), i % 2 ? c : d, [x - 1.54 + i * 0.44, 2.4, z + 0.05], [0.22, 0, 0]);
    for (let i = 0; i < 8; i++) k.add(ball(0.2, 10, 7), i % 2 ? c : d, [x - 1.54 + i * 0.44, 2.06, z + 1.32], [0, 0, 0], [1.05, 0.7, 0.15]);
    k.add(rbox(3.1, 0.12, 1.3, 0.04), '#b98050', [x, 0.85, z + 0.2]);
    for (const a of [-1, 1]) k.add(box(0.12, 0.85, 1.1), WOOD, [x + a * 1.4, 0.42, z + 0.2]);
    for (let i = 0; i < 4; i++) {
      const X = x - 1.1 + i * 0.74;
      if (n == 0) {
        k.add(
          new T.LatheGeometry(
            smooth(
              [
                [0.01, 0],
                [0.2, 0],
                [0.3, 0.2],
              ],
              8,
            ),
            16,
          ),
          '#c99a56',
          [X, 0.9, z + 0.3],
        );
        for (let j = 0; j < 7; j++)
          k.add(ball(0.1, 8, 6), ['#d6402f', '#f0a23a', '#6aa84f', '#8a5a9c'][i], [
            X + Math.cos(j * 2.4) * 0.13,
            1.12 + j * 0.012,
            z + 0.3 + Math.sin(j * 2.4) * 0.13,
          ]);
      }
      if (n == 1) {
        for (let j = 0; j < 3; j++)
          k.add(
            cyl(0.1, 0.1, 0.8, 12),
            [
              ['#d6406a', '#f2c14b', '#58b7c0'],
              ['#7b5ea7', '#fff', '#e77a9b'],
              ['#2c6fa8', '#f0a23a', '#6b9a6a'],
              ['#c8402f', '#dfe8e2', '#3f9a8c'],
            ][i][j],
            [X + (j - 1) * 0.21, 1 + (j == 1 ? 0.17 : 0), z + 0.25],
            [PI / 2, 0, 0],
          );
      }
      if (n == 2) {
        k.add(
          new T.LatheGeometry(
            smooth(
              [
                [0.01, 0],
                [0.14, 0],
                [0.24, 0.2],
                [0.2, 0.42],
                [0.13, 0.5],
                [0.16, 0.56],
              ],
              12,
            ),
            18,
          ),
          ['#dfe8e2', '#9fc4b4', '#f4f1e6', '#7fa89a'][i],
          [X, 0.9, z + 0.2],
        );
        k.add(
          new T.LatheGeometry(
            smooth(
              [
                [0.01, 0],
                [0.07, 0],
                [0.14, 0.1],
              ],
              7,
            ),
            14,
          ),
          '#e6c36a',
          [X + 0.32, 0.9, z + 0.55],
        );
      }
    }
    blocks.push([x - 0.8, z + 0.1, 1.1], [x + 0.8, z + 0.1, 1.1]);
  });
  for (const [x, z] of [
    [-29.6, 28.5],
    [-28.9, 29.2],
    [-29.4, 29.9],
  ])
    sack(k, x, 0, z);
  blocks.push([-29.3, 29.2, 1]);
  for (const [x, z] of [
    [-24, 30.6],
    [-16.6, 30.2],
  ]) {
    k.add(rbox(1.9, 0.12, 1.1, 0.05), '#c08b57', [x, 0.42, z]);
    for (const a of [-1, 1]) k.add(box(0.1, 0.4, 0.9), WOOD, [x + a * 0.75, 0.2, z]);
    blocks.push([x, z, 1]);
  }
  for (let i = 0; i <= 22; i++) {
    const t = i / 22,
      x = mix(-28.6, -13.8, t),
      y = 3.6 - Math.sin(t * PI) * 0.7;
    k.add(ball(0.03, 5, 4), '#d8c39a', [x, y, 26.6]);
    if (i % 2)
      k.add(
        new T.ConeGeometry(0.17, 0.36, 4),
        ['#d6402f', '#f2c14b', '#2f8c77', '#fff', '#2c6fa8'][i % 5],
        [x, y - 0.2, 26.6],
        [PI, 0, 0],
        [1, 1, 0.2],
      );
  }
  for (const x of [-28.6, -13.8]) {
    k.add(cyl(0.07, 0.09, 3.7, 8), WOOD2, [x, 1.85, 26.6]);
    blocks.push([x, 26.6, 0.35]);
  }
  lantern(k, -24, 27.2);
  lantern(k, -18.4, 27);
  S.add(k.mesh());
}
/* 방앗간과 물레방아 */
{
  house(26, 22.6, 0, 4.8, 3.6, false);
  const k = new Kit(),
    w = new Kit();
  for (const s of [-0.42, 0.42]) {
    w.add(tor(1.75, 0.09), WOOD, [0, 0, s]);
    w.add(tor(1.2, 0.06), WOOD2, [0, 0, s]);
  }
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * PI * 2;
    w.add(box(0.5, 0.07, 0.95), '#a9764a', [Math.cos(a) * 1.72, Math.sin(a) * 1.72, 0], [0, 0, a]);
    if (i % 2)
      for (const s of [-0.42, 0.42])
        w.add(cyl(0.045, 0.045, 1.75, 6), WOOD2, [Math.cos(a) * 0.87, Math.sin(a) * 0.87, s], [0, 0, a + PI / 2]);
  }
  w.add(cyl(0.14, 0.14, 1.9, 10), WOOD2, [0, 0, 0], [PI / 2, 0, 0]);
  const wm = w.mesh();
  wm.position.set(20.6, 1.75, 24.4);
  S.add(wm);
  spin.push(wm);
  for (const s of [-0.85, 0.85]) k.add(box(0.22, 1.9, 0.22), WOOD2, [20.6, 0.9, 24.4 + s]);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * PI * 2;
    k.add(
      new T.DodecahedronGeometry(rr(0.24, 0.4), 1),
      ['#a7a496', '#bab5a5', '#918f84'][i % 3],
      [20.6 + Math.cos(a) * 2.7, 0.08, 24.6 + Math.sin(a) * 1.6],
      [i, i, 0],
      [1.1, 0.7, 1],
    );
  }
  blocks.push([20.6, 24.6, 2.3]);
  const wt = new T.Mesh(new T.CircleGeometry(1, 40).rotateX(-PI / 2), pond.material);
  wt.scale.set(2.65, 1, 1.55);
  wt.position.set(20.6, 0.07, 24.6);
  S.add(wt);
  k.add(cyl(0.55, 0.42, 0.6, 18), '#8b8b84', [29.8, 0.3, 27.4]);
  k.add(cyl(0.38, 0.38, 0.02, 16), '#fff3d6', [29.8, 0.61, 27.4]);
  k.add(cyl(0.09, 0.09, 1.1, 8), WOOD, [29.8, 0.95, 27.4], [0.25, 0, 0.3]);
  blocks.push([29.8, 27.4, 0.75]);
  for (const [x, z] of [
    [29.9, 24.8],
    [30.6, 25.4],
    [30.7, 24.4],
  ])
    sack(k, x, 0, z);
  sack(k, 30.3, 0.62, 24.9, 0.2);
  blocks.push([30.4, 24.9, 1.1]);
  for (let i = 0; i < 14; i++)
    k.add(
      cyl(0.12, 0.13, 1.1, 9),
      (x, y) => (Math.abs(y) > 0.5 ? '#e2bd86' : '#8a5a38'),
      [31.3 - (i % 5) * 0.27 - (i > 9 ? 0.13 * (i - 10) : 0), 0.13 + ((i / 5) | 0) * 0.23, 28.6],
      [PI / 2, 0, 0],
    );
  blocks.push([30.8, 28.6, 0.95]);
  lantern(k, 22.4, 28.6);
  S.add(k.mesh());
}
/* 고개와 서낭당, 움막 */
{
  house(37, -14.6, -0.2, 3.6, 3, false);
  const k = new Kit();
  [
    [27.4, -5.6, 2.3],
    [25.8, -7.6, 1.6],
    [34.4, -1.6, 2.1],
    [36.6, -2.6, 1.5],
    [29, -8.4, 1.4],
    [33.2, 0.9, 1.2],
  ].forEach(([x, z, s], i) => {
    boulder(k, x, z, s, i);
    blocks.push([x, z, s * 1.05]);
  });
  for (let i = 0; i < 70; i++) {
    const h = i / 70,
      a = i * 2.4,
      r = 1.25 * (1 - h);
    k.add(
      new T.DodecahedronGeometry(rr(0.16, 0.28), 0),
      ['#a7a496', '#bab5a5', '#918f84'][i % 3],
      [24.6 + Math.cos(a) * r, 0.1 + h * 1.5, -1.6 + Math.sin(a) * r],
      [i, i, 0],
    );
  }
  blocks.push([24.6, -1.6, 1.4]);
  k.add(
    tube(
      [
        [23, 0, -3.6],
        [23.2, 1.6, -3.6],
        [22.7, 3, -3.4],
        [23.3, 4.4, -3.6],
      ],
      0.26,
      12,
      9,
    ),
    '#6f4b34',
  );
  for (let i = 0; i < 4; i++) {
    const a = i * 1.6;
    k.add(
      tube(
        [
          [23, 2.8, -3.5],
          [23 + Math.cos(a) * 1.1, 3.9, -3.5 + Math.sin(a) * 1.1],
          [23 + Math.cos(a) * 1.9, 4.6, -3.5 + Math.sin(a) * 1.9],
        ],
        0.09,
        8,
        6,
      ),
      '#6f4b34',
    );
    for (let j = 0; j < 5; j++)
      k.add(
        rbox(0.13, 1, 0.02, 0.01),
        ['#d6402f', '#f2c14b', '#2c6fa8', '#fff', '#2f8c77'][(i + j) % 5],
        [23 + Math.cos(a) * (0.7 + j * 0.28), 3 + j * 0.18, -3.5 + Math.sin(a) * (0.7 + j * 0.28)],
        [0.1 * j, a, 0.08 * j],
      );
  }
  blocks.push([23, -3.5, 0.7]);
  fence(k, [
    [33.2, -12.4],
    [33, -9.4],
  ]);
  k.add(
    new T.LatheGeometry(
      smooth(
        [
          [0.01, 0],
          [0.24, 0],
          [0.4, 0.28],
          [0.3, 0.6],
        ],
        10,
      ),
      18,
    ),
    '#5d3324',
    [34.6, 0, -11.2],
  );
  k.add(
    new T.LatheGeometry(
      smooth(
        [
          [0.01, 0],
          [0.2, 0],
          [0.34, 0.24],
          [0.26, 0.5],
        ],
        10,
      ),
      18,
    ),
    '#6b3a28',
    [35.3, 0, -11.5],
  );
  blocks.push([34.9, -11.3, 0.8]);
  S.add(k.mesh());
}
/* 암자와 석탑 */
{
  house(13, -36.8, 0, 5.2, 3.6, true);
  const k = new Kit();
  let y = 0;
  k.add(rbox(2.3, 0.4, 2.3, 0.06), STONE, [18, 0.2, -33.4]);
  y = 0.4;
  for (let i = 0; i < 4; i++) {
    const s = 1.5 - i * 0.27;
    k.add(rbox(s, 0.75 - i * 0.1, s, 0.04), '#c4bfb0', [18, y + (0.75 - i * 0.1) / 2, -33.4]);
    y += 0.75 - i * 0.1;
    k.add(new T.CylinderGeometry(s * 0.62, s * 0.98, 0.24, 4).rotateY(PI / 4), '#a8a498', [18, y + 0.1, -33.4]);
    y += 0.2;
  }
  k.add(
    new T.LatheGeometry(
      smooth(
        [
          [0.14, 0],
          [0.18, 0.12],
          [0.07, 0.24],
          [0.13, 0.4],
          [0.01, 0.62],
        ],
        12,
      ),
      14,
    ),
    '#b7b3a6',
    [18, y, -33.4],
  );
  blocks.push([18, -33.4, 1.5]);
  for (const s of [-1, 1]) k.add(cyl(0.1, 0.12, 2.4, 9), '#b5402f', [8.4 + s * 0.9, 1.2, -33]);
  k.add(box(2.4, 0.18, 0.3), '#2f8c77', [8.4, 2.4, -33]);
  k.add(
    new T.LatheGeometry(
      smooth(
        [
          [0.52, 0],
          [0.48, 0.25],
          [0.42, 0.75],
          [0.25, 1],
          [0.01, 1.05],
        ],
        16,
      ),
      24,
    ),
    '#6f7f63',
    [8.4, 1.1, -33],
  );
  k.add(tor(0.09, 0.03), '#6f7f63', [8.4, 2.2, -33]);
  k.add(rbox(3, 0.1, 0.9, 0.04), TILE, [8.4, 2.6, -33]);
  blocks.push([8.4, -33, 1.2]);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * PI * 2;
    LK.add(
      ball(0.2, 12, 9),
      ['#f58fb0', '#f2c14b', '#8fd0b8'][i % 3],
      [10.3 + i * 0.7, 3 - Math.sin((i / 8) * PI) * 0.4, -33.1],
      [0, 0, 0],
      [1, 1.15, 1],
    );
  }
  S.add(k.mesh());
}
/* 허수아비, 빨래, 텃밭 */
{
  const k = new Kit();
  for (const [x, z] of [
    [29.4, 12.3],
    [9, 9.9],
  ]) {
    k.add(cyl(0.05, 0.05, 2, 7), WOOD2, [x, 1, z]);
    k.add(cyl(0.045, 0.045, 1.7, 7), WOOD2, [x, 1.35, z], [0, 0, PI / 2]);
    k.add(ball(0.27, 16, 12), '#ead3a6', [x, 2, z]);
    k.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.55, 0],
            [0.25, 0.2],
            [0.01, 0.36],
          ],
          8,
        ),
        20,
      ),
      '#cda450',
      [x, 2.13, z],
    );
    k.add(rbox(1.5, 0.32, 0.2, 0.08), '#c8605a', [x, 1.36, z]);
    k.add(rbox(0.55, 0.75, 0.24, 0.1), '#c8605a', [x, 1.1, z]);
    for (const s of [-1, 1]) k.add(ball(0.035, 8, 6), '#222', [x + s * 0.09, 2.03, z + 0.25]);
  }
  for (const x of [11, 14.6]) k.add(cyl(0.05, 0.06, 2.1, 7), WOOD2, [x, 1.05, -3.6]);
  k.add(
    tube(
      [
        [11, 2, -3.6],
        [12.8, 1.85, -3.6],
        [14.6, 2, -3.6],
      ],
      0.014,
      8,
      4,
    ),
    '#fff',
  );
  [
    ['#fff', 11.6],
    ['#8ec9e0', 12.3],
    ['#f4a0b8', 13],
    ['#fff3d6', 13.7],
  ].forEach(([c, x], i) => k.add(rbox(0.55, 0.85 + 0.1 * (i % 2), 0.03, 0.01), c, [x, 1.42, -3.6], [0.06 * i, 0, 0]));
  for (const x of [11, 14.6]) blocks.push([x, -3.6, 0.3]);
  for (let i = 0; i < 4; i++) {
    k.add(rbox(3, 0.16, 0.5, 0.07), '#8a6a44', [-13.4, 0.05, -13.2 + i * 0.75], [0, 0.2, 0]);
    for (let j = 0; j < 7; j++)
      for (let q = 0; q < 4; q++)
        k.add(
          ball(0.13, 8, 6),
          ['#6aa84f', '#8cc152', '#5a9a5c', '#9ccc65'][i],
          [-14.6 + j * 0.4 + Math.cos(q * 1.6) * 0.08, 0.2, -12.95 + i * 0.75 - j * 0.08 + Math.sin(q * 1.6) * 0.08],
          [0, q * 1.6, 0.5],
          [1.3, 0.5, 0.7],
        );
  }
  S.add(k.mesh());
}
/* 저수지와 둑 */
const RS = { x: 39.3, z: 12.6, a: 3.7, b: 6.2 },
  holes = [];
const resv = new T.Mesh(new T.CircleGeometry(1, 48).rotateX(-PI / 2), pond.material);
resv.scale.set(RS.a, 1, RS.b);
resv.position.set(RS.x, 0.12, RS.z);
S.add(resv);
{
  const k = new Kit(),
    g = [2, 5, 8, 10, 13, 16, 19, 22, 25, 28],
    H = (h) => new T.Vector3(RS.x + Math.cos(h) * (RS.a + 0.75), 0, RS.z + Math.sin(h) * (RS.b + 0.75));
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * PI * 2;
    for (let j = 0; j < 2; j++)
      k.add(
        new T.DodecahedronGeometry(rr(0.5, 0.66), 1),
        ['#a7a496', '#bab5a5', '#918f84', '#a8a08a'][(i + j) % 4],
        [RS.x + Math.cos(a + j * 0.07) * (RS.a + 0.2), 0.3 + j * 0.62, RS.z + Math.sin(a + j * 0.07) * (RS.b + 0.2)],
        [i, i * 2, j],
        [1.05, 0.8, 1],
      );
  }
  k.add(new T.CircleGeometry(1, 40).rotateX(-PI / 2), '#7a6a4a', [RS.x, 0.06, RS.z], [0, 0, 0], [RS.a + 0.2, 1, RS.b + 0.2]);
  for (let i = 0; i < 31; i++) {
    const a = PI / 2 + 0.28 + ((PI - 0.56) * i) / 30,
      p = H(a),
      mk = (q) => {
        q.add(cyl(0.12, 0.13, 1.75, 10), i % 2 ? '#c08b57' : '#b07d4c', [p.x, 0.85, p.z], [0, 0, -0.06]);
        q.add(cyl(0.135, 0.135, 0.18, 12), '#2c6fd8', [p.x - 0.02, 1.35, p.z]);
        return q;
      };
    if (g.includes(i)) {
      const m = mk(new Kit()).mesh();
      holes.push(m);
      S.add(m);
    } else mk(k);
  }
  S.add(k.mesh());
  for (const z of [-3.4, 0, 3.4]) blocks.push([RS.x, RS.z + z, 4.3 - Math.abs(z) * 0.12]);
}
S.add(LK.mesh(M.lamp));
/* 갈매기 */
const gulls = [0, 1, 2, 3, 4].map((i) => {
  const g = new T.Group(),
    k = new Kit();
  k.add(ball(0.2, 12, 8), '#fff', [0, 0, 0], [0, 0, 0], [0.7, 0.6, 1.6]);
  k.add(new T.ConeGeometry(0.05, 0.16, 6), '#f0a23a', [0, 0, 0.36], [PI / 2, 0, 0]);
  g.add(k.mesh(M.folk));
  const w = [-1, 1].map((s) => {
    const q = new Kit();
    q.add(ball(0.5, 12, 6), (x) => (x * s > 0.32 ? '#777' : '#f4f4f4'), [s * 0.45, 0, 0], [0, 0, 0], [1, 0.06, 0.32]);
    const m = q.mesh(M.folk);
    g.add(m);
    return m;
  });
  g.userData = { w, i };
  S.add(g);
  return g;
});
