/* ---------- 마당 살림 ---------- */
const flameMat = new T.MeshBasicMaterial({ color: '#ffb03a', transparent: true, opacity: 0.95 }),
  flames = [];
{
  const k = new Kit(),
    lk = new Kit();
  /* 장독대 */
  const pot = smooth(
    [
      [0.01, 0],
      [0.24, 0],
      [0.42, 0.28],
      [0.46, 0.52],
      [0.36, 0.8],
      [0.27, 0.88],
      [0.32, 0.95],
    ],
    20,
  );
  k.add(rbox(3.6, 0.24, 2, 0.1), STONE, [-4.6, 0.1, -10.6], [0, 0.2, 0]);
  for (let i = 0; i < 8; i++) {
    const s = [1.1, 0.9, 1.05, 0.8, 0.7, 0.85, 0.62, 0.72][i],
      x = -5.9 + (i % 4) * 0.88,
      z = -11 + (i > 3 ? 0.85 : 0);
    k.add(
      new T.LatheGeometry(pot, 24),
      (X, Y) => (Y > 0.5 && Y < 0.56 ? '#a86a45' : ['#6b3a28', '#7a4430', '#5d3324'][i % 3]),
      [x, 0.2, z],
      [0, 0, 0],
      s,
      0.25,
    );
    k.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.35, 0],
            [0.33, 0.1],
            [0.1, 0.15],
            [0.09, 0.24],
            [0.01, 0.26],
          ],
          10,
        ),
        20,
      ),
      '#54301f',
      [x, 0.2 + 0.93 * s, z],
      [0, 0, 0],
      s,
    );
  }
  blocks.push([-4.6, -10.6, 2]);
  /* 우물 */
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 12; i++) {
      const a = ((i + j * 0.5) / 12) * PI * 2;
      k.add(
        rbox(0.42, 0.27, 0.28, 0.07),
        ['#aaa69a', '#bcb7a9', '#98958b'][(i + j) % 3],
        [4 + Math.cos(a) * 0.8, 0.14 + j * 0.28, -3.4 + Math.sin(a) * 0.8],
        [0, -a + PI / 2, 0],
      );
    }
  for (const s of [-1, 1]) k.add(cyl(0.07, 0.08, 2, 8), WOOD, [4 + s * 0.95, 1, -3.4]);
  k.add(cyl(0.08, 0.08, 2.2, 10), WOOD2, [4, 1.9, -3.4], [0, 0, PI / 2]);
  k.add(cyl(0.02, 0.02, 0.7, 5), '#d8b878', [4, 1.55, -3.4]);
  k.add(
    new T.LatheGeometry(
      smooth(
        [
          [0.01, 0],
          [0.17, 0],
          [0.22, 0.28],
        ],
        8,
      ),
      16,
    ),
    '#a56d40',
    [4, 0.95, -3.4],
  );
  k.add(cyl(0.68, 0.68, 0.02, 24), '#3b8f98', [4, 0.55, -3.4]);
  blocks.push([4, -3.4, 1.4]);
  /* 돌담: 기와 덮개 */
  const wall = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0),
      a = -Math.atan2(z1 - z0, x1 - x0),
      n = Math.ceil(L / 0.42);
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        X = mix(x0, x1, t),
        Z = mix(z0, z1, t);
      for (let j = 0; j < 3; j++)
        k.add(
          new T.DodecahedronGeometry(0.25, 1),
          ['#b0a995', '#c2b9a2', '#9c9786', '#a89a80'][(i * 3 + j) % 4],
          [X + rr(-0.03, 0.03), 0.17 + j * 0.3, Z],
          [i, j, 0],
          [1, 0.72, 0.85],
        );
      k.add(
        cyl(0.17, 0.17, 0.75, 8),
        i % 2 ? TILE : TILE2,
        [X, 1.02, Z],
        [PI / 2, 0, a + PI / 2].map((q, m) => (m ? 0 : PI / 2)).map((q, m) => (m == 2 ? -a : q)),
      );
    }
    k.add(box(L, 0.75, 0.32), '#c9b891', [(x0 + x1) / 2, 0.45, (z0 + z1) / 2], [0, a, 0]);
    k.add(cyl(0.13, 0.13, L + 0.4, 8), TILE, [(x0 + x1) / 2, 1.2, (z0 + z1) / 2], [0, a, PI / 2]);
    for (let i = 0; i <= L; i += 1.3) blocks.push([mix(x0, x1, i / L), mix(z0, z1, i / L), 0.75]);
  };
  wall(-17.5, -10, -15.5, -15.5);
  wall(-15.5, -15.5, -8, -17.5);
  wall(-17.6, -9.5, -17, -4.5);
  /* 볏가리와 지게 */
  for (const [x, z, s] of [
    [14.5, -6.5, 1],
    [15.8, -7.3, 0.8],
    [3.6, 15.6, 0.8],
  ]) {
    k.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.01, 0],
            [0.95, 0],
            [1.05, 0.6],
            [0.8, 1.4],
            [0.2, 2.1],
            [0.05, 2.4],
          ],
          18,
        ),
        26,
      ),
      (X, Y, Z) => (Math.round(Math.atan2(Z, X) * 9) % 2 ? '#dcb964' : '#cfa84f'),
      [x, 0, z],
      [0, 0, 0],
      s,
      0.2,
    );
    k.add(tor(0.92, 0.05), '#94702f', [x, 0.9 * s, z], [PI / 2, 0, 0], s);
    blocks.push([x, z, 1.2 * s]);
  }
  /* 장승 */
  for (const s of [-1, 1]) {
    const x = 1 + s * 2.3,
      z = 21.5;
    k.add(cyl(0.32, 0.36, 2.7, 14), s > 0 ? '#a9683c' : '#b87a49', [x, 1.35, z], [0, 0, 0], 1, 0.2);
    k.add(ball(0.42, 18, 12), s > 0 ? '#3b3f45' : '#2f7d6b', [x, 2.75, z], [0, 0, 0], [1, 0.5, 1]);
    for (const e of [-1, 1]) {
      k.add(ball(0.13, 14, 10), '#fff8e6', [x + e * 0.15, 2.25, z + 0.28]);
      k.add(ball(0.06, 10, 8), '#222', [x + e * 0.15, 2.25, z + 0.39]);
      k.add(box(0.22, 0.06, 0.08), '#33251b', [x + e * 0.15, 2.44, z + 0.33], [0, 0, -e * 0.3]);
    }
    k.add(ball(0.13, 12, 10), '#c98350', [x, 2.05, z + 0.36], [0, 0, 0], [1, 1.1, 0.9]);
    k.add(rbox(0.4, 0.14, 0.08, 0.03), '#b03426', [x, 1.8, z + 0.31]);
    for (let i = -1; i < 2; i++) k.add(box(0.08, 0.12, 0.03), '#fff8e6', [x + i * 0.11, 1.8, z + 0.37]);
    k.add(rbox(0.34, 1.05, 0.05, 0.02), '#f3e3c0', [x, 1.02, z + 0.34]);
    for (let i = 0; i < 4; i++) {
      k.add(box(0.17, 0.03, 0.02), '#222', [x, 1.36 - i * 0.22, z + 0.375]);
      k.add(box(0.03, 0.13, 0.02), '#222', [x + (i % 2 ? 0.04 : -0.04), 1.33 - i * 0.22, z + 0.375]);
    }
    blocks.push([x, z, 0.7]);
  }
  /* 평상과 주막 상 */
  k.add(rbox(2.6, 0.14, 1.7, 0.05), '#c08b57', [-5.2, 0.5, 4.8], [0, 0.35, 0]);
  for (let i = -5; i < 6; i++) k.add(box(0.015, 0.01, 1.7), WOOD, [-5.2 + i * 0.22, 0.58, 4.8 - i * 0.08], [0, 0.35, 0]);
  for (const a of [-1, 1])
    for (const b of [-1, 1]) k.add(cyl(0.07, 0.07, 0.5, 8), WOOD2, [-5.2 + a * 1.05 + b * 0.2, 0.25, 4.8 + b * 0.6 - a * 0.35]);
  k.add(cyl(0.42, 0.42, 0.06, 12), '#7a3d26', [-5.2, 0.82, 4.8]);
  for (let i = 0; i < 4; i++)
    k.add(cyl(0.03, 0.04, 0.24, 6), '#7a3d26', [-5.2 + Math.cos((i * PI) / 2 + 0.7) * 0.3, 0.68, 4.8 + Math.sin((i * PI) / 2 + 0.7) * 0.3]);
  [
    [0, 0, '#fff'],
    [0.2, 0.12, '#dfe8e2'],
    [-0.2, 0.1, '#dfe8e2'],
    [0.05, -0.2, '#c9d8d0'],
  ].forEach(([a, b, c], i) => {
    k.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.01, 0],
            [0.05, 0],
            [0.1, 0.08],
          ],
          8,
        ),
        14,
      ),
      c,
      [-5.2 + a, 0.85, 4.8 + b],
    );
    k.add(ball(0.075, 10, 6), ['#fdfdf5', '#c8402f', '#6aa84f', '#e6b34a'][i], [-5.2 + a, 0.91, 4.8 + b], [0, 0, 0], [1, 0.5, 1]);
  });
  blocks.push([-5.2, 4.8, 1.6]);
  /* 청사초롱 */
  for (const [x, z] of [
    [-3.7, -1.6],
    [3.9, -0.6],
    [-3.4, 7.4],
    [2.7, 8.2],
    [-1.6, 14],
    [2.4, 15],
    [-12.8, 5.2],
    [-5, -4.6],
  ]) {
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
    k.add(cyl(0.02, 0.02, 0.1, 5), '#333', [x + 0.45, 2.28, z]);
    lk.add(cyl(0.17, 0.17, 0.24, 14), '#d6402f', [x + 0.45, 2.1, z]);
    lk.add(cyl(0.17, 0.17, 0.24, 14), '#2c6fa8', [x + 0.45, 1.86, z]);
    k.add(cyl(0.18, 0.18, 0.04, 14), '#f2c14b', [x + 0.45, 2.23, z]);
    k.add(cyl(0.18, 0.18, 0.04, 14), '#f2c14b', [x + 0.45, 1.73, z]);
    k.add(cyl(0.02, 0.05, 0.22, 6), '#d6402f', [x + 0.45, 1.6, z]);
    blocks.push([x, z, 0.35]);
  }
  /* 모닥불 */
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * PI * 2;
    k.add(new T.DodecahedronGeometry(0.17, 1), i % 2 ? '#9c988d' : '#86837a', [Math.cos(a) * 0.62, 0.1, 1 + Math.sin(a) * 0.62]);
  }
  for (let i = 0; i < 5; i++)
    k.add(
      cyl(0.07, 0.09, 0.9, 8),
      i % 2 ? WOOD : WOOD2,
      [Math.cos(i * 1.26) * 0.16, 0.3, 1 + Math.sin(i * 1.26) * 0.16],
      [Math.sin(i * 1.26) * -0.7, 0, Math.cos(i * 1.26) * 0.7],
    );
  blocks.push([0, 1, 1]);
  for (let i = 0; i < 3; i++) {
    const f = new T.Mesh(
      new T.LatheGeometry(
        smooth(
          [
            [0.01, 0],
            [0.2, 0.12],
            [0.17, 0.35],
            [0.06, 0.65],
            [0.01, 0.85],
          ],
          14,
        ),
        12,
      ),
      i == 2
        ? new T.MeshBasicMaterial({ color: '#fff0a0' })
        : i
          ? flameMat
          : new T.MeshBasicMaterial({ color: '#ff6a2a', transparent: true, opacity: 0.85 }),
    );
    f.position.set([0.08, -0.09, 0][i], 0.22, 1 + [0.05, 0.06, 0.1][i]);
    f.scale.setScalar([1.25, 1, 0.6][i]);
    flames.push(f);
    S.add(f);
  }
  /* 연못: 돌, 연잎, 연꽃 */
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * PI * 2;
    k.add(
      new T.DodecahedronGeometry(rr(0.24, 0.42), 1),
      ['#a7a496', '#bab5a5', '#918f84'][i % 3],
      [POND.x + Math.cos(a) * (POND.a + 0.1), 0.03, POND.z + Math.sin(a) * (POND.b + 0.1)],
      [i, i * 2, 0],
      [1.1, 0.7, 1],
    );
  }
  blocks.push([POND.x, POND.z, 4.6], [POND.x - 3, POND.z, 3.8], [POND.x + 3, POND.z, 3.8]);
  /* 논둑 */
  for (const p of PAD)
    for (const [a, b, w, d] of [
      [0, -2.15, 4.7, 0.4],
      [0, 2.15, 4.7, 0.4],
      [-2.15, 0, 0.4, 4.3],
      [2.15, 0, 0.4, 4.3],
    ])
      k.add(rbox(w, 0.3, d, 0.12), '#a98f5d', [p[0] + a, 0.1, p[1] + b]);
  S.add(k.mesh(), lk.mesh(M.lamp));
}
const lotus = (() => {
  const k = new Kit();
  for (const [x, z, s, f] of [
    [-11.6, 9, 0.6, 1],
    [-12.5, 10.4, 0.5, 0],
    [-10.7, 10.2, 0.45, 0],
    [-6.2, 11.6, 0.55, 1],
    [-7.2, 12, 0.42, 0],
    [-5.6, 10.4, 0.45, 0],
    [-9, 7.4, 0.4, 0],
    [-12, 11.4, 0.4, 1],
  ]) {
    k.add(new T.CircleGeometry(s, 24, 0.2, PI * 2 - 0.4).rotateX(-PI / 2), '#4f9a55', [x, 0, z], [0, x * 3, 0]);
    if (f)
      for (let j = 0; j < 2; j++)
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * PI * 2 + j * 0.4;
          k.add(
            ball(0.13, 10, 8),
            j ? '#ffe1ea' : '#f58fb0',
            [x + Math.cos(a) * (0.17 - j * 0.07), 0.13 + j * 0.08, z + Math.sin(a) * (0.17 - j * 0.07)],
            [0, -a, 0.6 + j * 0.5],
            [1.2, 0.35, 0.65],
          );
        }
    if (f) k.add(ball(0.07, 8, 6), '#f2c14b', [x, 0.22, z]);
  }
  const m = k.mesh(M.folk);
  m.position.y = -0.13;
  S.add(m);
  return m;
})();
