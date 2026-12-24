const skull = (g) => {
  const P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    let x = P.getX(i),
      y = P.getY(i),
      z = P.getZ(i);
    const l = cl(-y * 2.2);
    x *= 1.06 + 0.07 * l * (1 - cl(-y * 2.6 - 0.55));
    z *= 0.97 + 0.03 * l;
    y *= 0.93;
    P.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  return g;
};
const HR = 0.47;
/* 저고리와 두루마기 무늬 */
const coatTex = (o, long) =>
  tex(1024, long ? 1024 : 512, (g, W, H) => {
    const c = W / 2;
    g.fillStyle = o.top;
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < 5200; i++) {
      g.fillStyle = i % 2 ? '#ffffff16' : '#00000010';
      g.fillRect(rnd() * W, rnd() * H, rr(3, 16), 1.5);
    }
    if (o.motif) {
      g.strokeStyle = o.motif;
      g.lineWidth = 2.5;
      g.globalAlpha = 0.55;
      for (let y = long ? 230 : 200; y < H - 40; y += 86)
        for (let x = (((y / 86) | 0) % 2) * 52; x < W; x += 104) {
          g.beginPath();
          g.arc(x, y, 17, 0, 7);
          g.stroke();
          for (let q = 0; q < 4; q++) {
            g.beginPath();
            g.arc(x + Math.cos((q * PI) / 2) * 8, y + Math.sin((q * PI) / 2) * 8, 7, 0, 7);
            g.stroke();
          }
        }
      g.globalAlpha = 1;
    }
    g.strokeStyle = '#00000022';
    g.lineWidth = 3;
    for (const x of [c - 256, c + 256, 0]) g.strokeRect(x, 0, 0.1, H);
    const k = long ? 0.62 : 1,
      cr = (dx, w, col) => {
        g.strokeStyle = col;
        g.lineWidth = w;
        g.lineJoin = 'round';
        g.beginPath();
        g.moveTo(c + 92 + dx, -10);
        g.quadraticCurveTo(c + 70 + dx, 120 * k, c - 38 + dx * 0.3, 250 * k + dx * 0.4);
        g.stroke();
      },
      cl2 = (dx, w, col) => {
        g.strokeStyle = col;
        g.lineWidth = w;
        g.beginPath();
        g.moveTo(c - 92 - dx, -10);
        g.quadraticCurveTo(c - 60 - dx, 130 * k, c + 52 - dx * 0.2, 300 * k);
        g.lineTo(c + 66 - dx * 0.2, H);
        g.stroke();
      };
    g.fillStyle = '#fffdf6';
    g.beginPath();
    g.moveTo(c - 90, 0);
    g.lineTo(c + 90, 0);
    g.lineTo(c, 200 * k);
    g.fill();
    cr(0, 44, o.git || o.top);
    cr(-20, 13, '#fffef9');
    g.lineCap = 'butt';
    g.save();
    g.beginPath();
    g.moveTo(c - 150, -5);
    g.lineTo(c - 92, -5);
    g.quadraticCurveTo(c - 60, 130 * k, c + 52, 300 * k);
    g.lineTo(c + 66, H);
    g.lineTo(0, H);
    g.lineTo(0, 0);
    g.clip();
    g.fillStyle = o.top;
    g.globalAlpha = 0.0;
    g.fillRect(0, 0, W, H);
    g.restore();
    g.strokeStyle = o.git || o.top;
    g.lineWidth = 46;
    g.beginPath();
    g.moveTo(c - 96, -10);
    g.quadraticCurveTo(c - 62, 130 * k, c + 50, 292 * k);
    g.stroke();
    g.strokeStyle = '#fffef9';
    g.lineWidth = 14;
    g.beginPath();
    g.moveTo(c - 74, -10);
    g.quadraticCurveTo(c - 42, 118 * k, c + 48, 254 * k);
    g.stroke();
    g.strokeStyle = '#0000002c';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(c - 122, -10);
    g.quadraticCurveTo(c - 88, 140 * k, c + 38, 318 * k);
    g.stroke();
    g.beginPath();
    g.moveTo(c + 58, 310 * k);
    g.lineTo(c + 70, H);
    g.stroke();
    if (o.hem) {
      g.fillStyle = o.hem;
      g.fillRect(0, H - 26, W, 26);
    }
    if (o.badge) {
      const y = 400;
      g.fillStyle = '#1d3f78';
      g.fillRect(c - 92, y - 80, 184, 176);
      g.strokeStyle = '#f2c14b';
      g.lineWidth = 8;
      g.strokeRect(c - 88, y - 76, 176, 168);
      g.strokeStyle = '#58b7c0';
      g.lineWidth = 6;
      for (let i = 0; i < 5; i++) {
        g.beginPath();
        g.arc(c - 66 + i * 33, y + 86, 20, PI, 0);
        g.stroke();
      }
      g.fillStyle = '#fff';
      g.beginPath();
      g.ellipse(c, y + 4, 34, 17, -0.35, 0, 7);
      g.fill();
      g.beginPath();
      g.ellipse(c - 14, y - 18, 42, 12, 0.75, 0, 7);
      g.fill();
      g.strokeStyle = '#fff';
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(c + 28, y - 6);
      g.quadraticCurveTo(c + 48, y - 28, c + 36, y - 48);
      g.stroke();
      g.fillStyle = '#d6402f';
      g.beginPath();
      g.arc(c + 37, y - 52, 8, 0, 7);
      g.fill();
      g.fillStyle = '#222';
      g.fillRect(c - 34, y + 12, 16, 9);
      g.strokeStyle = '#e87c5a';
      g.lineWidth = 4;
      for (const q of [-1, 1]) {
        g.beginPath();
        g.arc(c + q * 58, y - 46, 12, 0, 7);
        g.stroke();
      }
    }
  });
const skirtTex = (o) =>
  tex(1024, 512, (g, W, H) => {
    const l = g.createLinearGradient(0, 0, 0, H);
    l.addColorStop(0, o.skirt);
    l.addColorStop(1, o.skirt2 || o.skirt);
    g.fillStyle = l;
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < 96; i++) {
      g.fillStyle = i % 2 ? '#ffffff12' : '#00000014';
      g.fillRect((i * W) / 96, 0, W / 190, H);
    }
    if (o.gold) {
      const y = H - 84;
      g.strokeStyle = g.fillStyle = o.gold;
      g.lineWidth = 4;
      g.fillRect(0, y - 32, W, 5);
      g.fillRect(0, y + 34, W, 5);
      for (let i = 0; i < 16; i++) {
        const x = ((i + 0.5) * W) / 16;
        for (let q = 0; q < 6; q++) {
          g.beginPath();
          g.ellipse(x + Math.cos((q * PI) / 3) * 13, y + 3 + Math.sin((q * PI) / 3) * 13, 8, 5.5, (q * PI) / 3, 0, 7);
          g.fill();
        }
        g.beginPath();
        g.arc(x + 32, y + 3, 4, 0, 7);
        g.fill();
      }
    }
    if (o.patch) {
      for (const [x, y, c] of [
        [430, 330, '#c9b38a'],
        [640, 250, '#8fa3a0'],
      ]) {
        g.fillStyle = c;
        g.fillRect(x, y, 70, 64);
        g.strokeStyle = '#fff9';
        g.setLineDash([8, 6]);
        g.lineWidth = 3;
        g.strokeRect(x + 5, y + 5, 60, 54);
        g.setLineDash([]);
      }
    }
  });
const cloth = (t) => std({ map: t, roughness: 0.92, side: T.DoubleSide }, { rim: 0.5, fill: 0.16 });
function makeFolk(o) {
  const root = new T.Group(),
    bob = new T.Group(),
    head = new T.Group();
  root.add(bob);
  bob.add(head);
  head.position.y = 1.36;
  const sk = o.skin || '#ffd9b8',
    hair = o.hair || '#2b1f1c';
  const add = (p, m) => (p.add(m), m);
  const mesh = (g, m) => {
    const x = new T.Mesh(g, m);
    x.castShadow = x.receiveShadow = true;
    return x;
  };
  /* 몸 */
  const long = !!o.coat;
  if (long)
    bob.add(
      mesh(
        lathe(
          [
            [0.44, 0.2],
            [0.41, 0.34],
            [0.345, 0.56],
            [0.3, 0.74],
            [0.26, 0.88],
            [0.17, 0.97],
            [0.1, 1.02],
          ],
          34,
        ),
        cloth(coatTex(o, true)),
      ),
    );
  else
    bob.add(
      mesh(
        lathe(
          o.skirt
            ? [
                [0.285, 0.62],
                [0.29, 0.68],
                [0.275, 0.8],
                [0.24, 0.9],
                [0.16, 0.98],
                [0.1, 1.02],
              ]
            : [
                [0.33, 0.44],
                [0.335, 0.52],
                [0.31, 0.68],
                [0.275, 0.84],
                [0.17, 0.97],
                [0.1, 1.02],
              ],
          24,
        ),
        cloth(coatTex(o)),
      ),
    );
  if (o.skirt) {
    const g = lathe(
        [
          [0.5, 0.07],
          [0.53, 0.12],
          [0.49, 0.3],
          [0.4, 0.5],
          [0.29, 0.68],
          [0.25, 0.76],
        ],
        30,
        144,
      ),
      P = g.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i),
        y = P.getY(i),
        z = P.getZ(i),
        a = Math.atan2(z, x),
        k = 1 + 0.032 * Math.cos(a * 24) * cl((0.8 - y) * 1.6);
      P.setX(i, x * k);
      P.setZ(i, z * k);
    }
    g.computeVertexNormals();
    o._sk = add(bob, mesh(g, cloth(skirtTex(o))));
  }
  const bk = new Kit();
  bk.add(cyl(0.1, 0.12, 0.16, 14), sk, [0, 1.02, 0]);
  /* 고름 */
  if (!o.badge) {
    const gc = o.goreum || o.git || o.top;
    const y = long ? 0.76 : 0.79,
      z = long ? 0.3 : 0.285;
    bk.add(ball(0.042, 12, 8), gc, [0.05, y, z], [0, 0, 0], [1.1, 0.9, 0.8]);
    bk.add(tor(0.055, 0.02), gc, [0.12, y + 0.02, z - 0.005], [0, 0.35, 0.3], [1.3, 0.7, 0.7]);
    for (const [a, l] of [
      [0.02, 0.36],
      [0.085, 0.27],
    ]) {
      const f = (t) => z + (o.skirt ? 0.18 : long ? 0.05 : 0.035) * t;
      const q = tube(
        [
          [a, y, z + 0.005],
          [a + 0.012, y - l * 0.5, f(0.55) + 0.012],
          [a - 0.012, y - l, f(1) + 0.02],
        ],
        0.03,
        10,
        8,
      );
      q.scale(1, 1, 1);
      bk.add(q, gc, [0, 0, 0], [0, 0, 0], [1, 1, 1]);
    }
  }
  if (o.belt) {
    bk.add(tor(0.325, 0.022), o.belt, [0, 0.66, 0], [PI / 2, 0, 0]);
    for (const a of [-0.03, 0.05]) {
      bk.add(
        tube(
          [
            [a, 0.66, 0.325],
            [a + 0.02, 0.5, 0.37],
            [a, 0.36, 0.405],
          ],
          0.013,
          8,
          6,
        ),
        o.belt,
      );
      bk.add(cyl(0.012, 0.035, 0.12, 8), o.belt, [a, 0.31, 0.415]);
    }
  }
  if (o.badge) {
    bk.add(tor(0.335, 0.032), '#2b2b33', [0, 0.6, 0], [PI / 2, 0, 0], [1.02, 1, 1]);
    for (let i = -3; i < 4; i++)
      bk.add(rbox(0.06, 0.055, 0.02, 0.01), '#f2c14b', [Math.sin(i * 0.35) * 0.375, 0.6, Math.cos(i * 0.35) * 0.368], [0, i * 0.35, 0]);
  }
  if (o.norigae) {
    bk.add(ball(0.035, 10, 8), '#7fd0b4', [-0.13, 0.72, 0.29]);
    for (let i = 0; i < 3; i++)
      bk.add(
        tube(
          [
            [-0.13, 0.7, 0.3],
            [-0.15 + i * 0.02, 0.6, 0.35],
            [-0.16 + i * 0.03, 0.47, 0.41],
          ],
          0.011,
          8,
          5,
        ),
        ['#d6402f', '#f2c14b', '#2c6fa8'][i],
      );
  }
  if (o.apron) bk.add(new T.CylinderGeometry(0.33, 0.5, 0.4, 24, 1, true, -0.7, 1.4), '#fffaf0', [0, 0.47, 0.015]);
  if (o.vest) {
    bk.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.35, 0.5],
            [0.35, 0.6],
            [0.325, 0.72],
            [0.285, 0.86],
            [0.22, 0.94],
          ],
          14,
        ),
        40,
        0.32,
        PI * 2 - 0.64,
      ),
      o.vest,
    );
    for (const y of [0.6, 0.74]) bk.add(ball(0.025, 8, 6), '#f2c14b', [0.13, y, 0.32]);
  }
  if (o.sack) {
    bk.add(ball(0.36, 20, 14), '#dcc08a', [0.05, 0.86, -0.45], [0.3, 0, 0.2], [1.05, 0.95, 0.8]);
    bk.add(ball(0.1, 12, 8), '#b98f52', [0.18, 1.2, -0.36]);
    bk.add(
      tube(
        [
          [0.18, 1.18, -0.32],
          [0.2, 1.02, -0.05],
          [0.16, 0.86, 0.27],
        ],
        0.03,
        10,
        6,
      ),
      '#b98f52',
    );
  }
  if (o.pack) {
    for (const s of [-1, 1]) {
      bk.add(
        tube(
          [
            [s * 0.2, 0.25, -0.38],
            [s * 0.17, 0.8, -0.36],
            [s * 0.13, 1.35, -0.42],
          ],
          0.03,
          8,
          6,
        ),
        WOOD,
      );
      bk.add(
        tube(
          [
            [s * 0.16, 0.95, -0.34],
            [s * 0.2, 0.98, -0.05],
            [s * 0.2, 0.8, 0.24],
            [s * 0.24, 0.55, -0.3],
          ],
          0.022,
          16,
          6,
        ),
        '#d8b878',
      );
    }
    bk.add(rbox(0.62, 0.46, 0.36, 0.1), '#4f7fa3', [0, 0.72, -0.6]);
    bk.add(rbox(0.5, 0.3, 0.32, 0.1), '#d9825b', [0, 1.1, -0.6]);
    bk.add(cyl(0.09, 0.09, 0.72, 14), '#f0e2b6', [0, 1.32, -0.6], [0, 0, PI / 2]);
    bk.add(
      tube(
        [
          [-0.32, 0.72, -0.41],
          [0, 0.74, -0.4],
          [0.32, 0.72, -0.41],
        ],
        0.015,
        8,
        5,
      ),
      '#f4ecd8',
    );
    for (const s of [-1, 1])
      bk.add(
        new T.LatheGeometry(
          smooth(
            [
              [0.01, 0],
              [0.08, 0.03],
              [0.05, 0.12],
              [0.03, 0.2],
            ],
            8,
          ),
          12,
        ),
        '#d9a441',
        [s * 0.36, 0.42, -0.58],
      );
  }
  add(bob, bk.mesh(M.folk));
  /* 머리 */
  const hk = new Kit();
  hk.add(skull(ball(HR, 48, 36)), (x, y, z) => sk);
  hk.add(
    ball(0.042, 14, 10),
    o.nose || '#f6b592',
    [0, -0.055, HR * 0.985],
    [0, 0, 0],
    o.ns ? [1.1 * o.ns[0], 0.85 * o.ns[1], 0.8 * o.ns[2]] : [1.1, 0.85, 0.8],
  );
  for (const s of [-1, 1]) {
    hk.add(ball(0.09, 14, 10), sk, [s * 0.505, -0.05, 0], [0, 0, 0], [0.55, 1, 0.85]);
    hk.add(ball(0.05, 10, 8), '#f0a98a', [s * 0.535, -0.05, 0.02], [0, 0, 0], [0.45, 1, 0.8]);
  }
  /* 머리카락 */
  const cap = (r, th, rx, sy = 1) =>
    hk.add(
      skull(new T.SphereGeometry(HR * r, 40, 24, 0, PI * 2, 0, th)),
      (x, y, z) => (Math.abs(Math.round(Math.atan2(x, y + 0.4) * 26)) % 2 ? hair : new T.Color(hair).multiplyScalar(1.35)),
      [0, 0.012, -0.012],
      [rx, 0, 0],
      [1, sy, 1],
    );
  if (o.style == 'bald') {
    hk.add(skull(new T.SphereGeometry(HR * 1.006, 40, 20, 0, PI * 2, 0, PI * 0.42)), '#d9b698', [0, 0.004, -0.01], [-0.5, 0, 0]);
  } else if (o.style == 'up') {
    cap(1.05, PI * 0.56, -0.52);
    hk.add(cyl(0.085, 0.1, 0.12, 14), hair, [0, 0.45, -0.03]);
    hk.add(ball(0.1, 16, 12), hair, [0, 0.55, -0.03], [0, 0, 0], [1, 1.15, 1]);
    hk.add(tor(0.09, 0.018), '#1c1512', [0, 0.47, -0.03], [PI / 2, 0, 0]);
    hk.add(
      new T.SphereGeometry(HR * 1.065, 40, 6, 0, PI * 2, PI * 0.27, PI * 0.075),
      '#17120f',
      [0, 0, 0],
      [-0.2, 0, 0],
      [1.07, 0.94, 0.98],
    );
  } else {
    for (const s of [-1, 1]) {
      hk.add(
        skull(new T.SphereGeometry(HR * 1.055, 30, 24, 0, PI * 2, 0, PI * 0.56)),
        (x, y) => (Math.abs(Math.round(Math.atan2(x, y + 0.3) * 24)) % 2 ? hair : new T.Color(hair).multiplyScalar(1.4)),
        [s * 0.006, 0.014, -0.014],
        [-0.5, 0, -s * 0.1],
      );
      hk.add(ball(0.13, 16, 12), hair, [s * 0.44, 0.02, 0.06], [0, 0, s * 0.15], [0.42, 1.5, 1]);
    }
    if (o.style == 'bun') {
      hk.add(ball(0.17, 20, 14), hair, [0, -0.3, -0.45], [0, 0, 0], [1.35, 0.85, 0.8]);
      hk.add(tor(0.13, 0.045), new T.Color(hair).multiplyScalar(1.3), [0, -0.3, -0.49], [0, 0, 0], [1.3, 0.8, 1]);
      hk.add(cyl(0.024, 0.024, 0.66, 10), o.pin || '#f2c14b', [0, -0.29, -0.52], [0, 0, PI / 2]);
      hk.add(ball(0.05, 12, 8), o.pin || '#f2c14b', [0.33, -0.29, -0.52]);
      hk.add(ball(0.026, 8, 6), '#d6402f', [0.37, -0.29, -0.5]);
    }
    if (o.style == 'braid') {
      for (let i = 0; i < 7; i++)
        hk.add(
          ball(0.1 - 0.006 * i, 14, 10),
          i % 2 ? hair : new T.Color(hair).multiplyScalar(1.3),
          [i % 2 ? 0.018 : -0.018, -0.3 - i * 0.095, -0.46 - 0.035 * Math.sin(i * 0.5)],
          [0, 0, i % 2 ? 0.4 : -0.4],
          [1, 0.8, 0.8],
        );
      const y = -0.95;
      hk.add(rbox(0.13, 0.3, 0.03, 0.02), '#d6402f', [0, y - 0.12, -0.48], [0.1, 0, 0]);
      hk.add(rbox(0.1, 0.1, 0.05, 0.02), '#e8574a', [0, y + 0.05, -0.48]);
      for (let i = 0; i < 3; i++) hk.add(ball(0.018, 8, 6), '#f2c14b', [0, y - 0.04 - i * 0.08, -0.5]);
    }
  }
  /* 모자 */
  if (o.hat == 'gat') {
    const gm = new T.MeshStandardMaterial({ color: '#14120f', transparent: true, opacity: 0.78, roughness: 0.5, side: T.DoubleSide });
    const b = mesh(
      new T.LatheGeometry(
        smooth(
          [
            [0.33, 0.03],
            [0.5, 0],
            [0.72, -0.02],
            [0.84, -0.05],
          ],
          12,
        ),
        56,
      ),
      gm,
    );
    b.position.y = 0.33;
    head.add(b);
    const c = mesh(
      new T.LatheGeometry(
        [
          [0.33, 0],
          [0.3, 0.2],
          [0.275, 0.42],
          [0.26, 0.44],
          [0.01, 0.45],
        ].map((p) => new T.Vector2(...p)),
        40,
      ),
      gm,
    );
    c.position.y = 0.35;
    head.add(c);
    hk.add(tor(0.84, 0.012), '#0e0c0a', [0, 0.28, 0], [PI / 2, 0, 0]);
    hk.add(tor(0.325, 0.02), '#0e0c0a', [0, 0.38, 0], [PI / 2, 0, 0]);
    for (const s of [-1, 1]) {
      const c = [
        [s * 0.47, 0.3, 0.05],
        [s * 0.53, 0, 0.1],
        [s * 0.42, -0.33, 0.2],
        [s * 0.1, -0.52, 0.3],
      ];
      for (let i = 0; i <= 14; i++) {
        const p = new T.CatmullRomCurve3(c.map((q) => new T.Vector3(...q))).getPoint(i / 14);
        hk.add(ball(0.021, 8, 6), o.bead ? (i % 3 ? o.bead : '#f2c14b') : '#221b16', [p.x, p.y, p.z]);
      }
    }
  }
  if (o.hat == 'samo') {
    hk.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.49, 0],
            [0.5, 0.12],
            [0.46, 0.26],
            [0.3, 0.34],
            [0.01, 0.36],
          ],
          16,
        ),
        40,
      ),
      '#1b1a20',
      [0, 0.13, -0.02],
      [-0.08, 0, 0],
    );
    hk.add(ball(0.3, 24, 16), '#1b1a20', [0, 0.46, -0.13], [0, 0, 0], [1.08, 1.05, 0.85]);
    for (const s of [-1, 1]) {
      hk.add(
        tube(
          [
            [s * 0.42, 0.2, -0.3],
            [s * 0.56, 0.24, -0.36],
            [s * 0.64, 0.24, -0.38],
          ],
          0.02,
          6,
          6,
        ),
        '#1b1a20',
      );
      hk.add(ball(0.2, 20, 12), '#2c2b34', [s * 0.82, 0.25, -0.38], [0, 0, s * 0.08], [1.1, 0.52, 0.09]);
    }
  }
  if (o.hat == 'straw') {
    hk.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.93, -0.06],
            [0.72, 0.08],
            [0.45, 0.27],
            [0.2, 0.45],
            [0.01, 0.54],
          ],
          18,
        ),
        48,
      ),
      (x, y, z) => (Math.round(Math.atan2(z, x) * 16 + y * 30) % 2 ? '#e0bd68' : '#cda450'),
      [0, 0.22, 0],
    );
    hk.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.01, 0.5],
            [0.45, 0.23],
            [0.92, -0.08],
          ],
          8,
        ),
        40,
      ),
      '#b48c42',
      [0, 0.22, 0],
    );
    for (const [r, y] of [
      [0.9, -0.04],
      [0.62, 0.15],
      [0.33, 0.355],
    ])
      hk.add(tor(r, 0.014), '#a47c34', [0, 0.225 + y, 0], [PI / 2, 0, 0]);
    for (const s of [-1, 1])
      hk.add(
        tube(
          [
            [s * 0.48, 0.26, 0.05],
            [s * 0.53, -0.05, 0.1],
            [s * 0.36, -0.38, 0.2],
            [0, -0.47, 0.26],
          ],
          0.012,
          14,
          5,
        ),
        '#d6402f',
      );
  }
  if (o.hat == 'peddler') {
    hk.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.8, 0],
            [0.55, 0.01],
            [0.35, 0.03],
            [0.33, 0.2],
            [0.25, 0.32],
            [0.01, 0.35],
          ],
          24,
        ),
        44,
      ),
      (x, y, z) => (Math.round(Math.atan2(z, x) * 18 + y * 40) % 2 ? '#d5b06a' : '#c39a52'),
      [0, 0.32, 0],
    );
    for (const s of [-1, 1])
      for (const [a, b] of [
        [0, 0],
        [0.12, 0.02],
        [0.06, 0.11],
      ])
        hk.add(blobs[0], '#ffffff', [s * (0.3 + a), 0.5 + b, 0.12], [0, a * 9, 0], 0.105);
    hk.add(tor(0.335, 0.022), '#2c6fa8', [0, 0.38, 0], [PI / 2, 0, 0]);
  }
  if (o.hat == 'scholar') {
    for (const [r, z, h] of [
      [0.3, 0, 0.4],
      [0.24, 0.02, 0.52],
      [0.17, 0.04, 0.62],
    ])
      for (let i = -1; i < 2; i++)
        hk.add(
          rbox(0.24, h, 0.025, 0.02),
          i ? '#1f1d22' : '#2a2830',
          [i * 0.235, 0.38 + h / 2, (i ? 0.02 : 0.1) * 1.5 + z * 0 - (0.3 - r) * 1.2],
          [0, i * 0.75, 0],
        );
    hk.add(cyl(0.34, 0.42, 0.18, 8), '#1f1d22', [0, 0.39, 0]);
    hk.add(tor(0.4, 0.016), '#3a3842', [0, 0.32, 0], [PI / 2, 0, 0]);
  }
  if (o.hat == 'clerk') {
    hk.add(rbox(0.74, 0.3, 0.68, 0.08), '#1f1d22', [0, 0.45, -0.02], [-0.06, 0, 0]);
    hk.add(rbox(0.68, 0.18, 0.5, 0.06), '#2a2830', [0, 0.64, -0.1], [-0.12, 0, 0]);
    hk.add(tor(0.42, 0.022), '#3a3842', [0, 0.33, -0.01], [PI / 2, 0, 0], [1.06, 1, 1]);
  }
  if (o.hat == 'guard') {
    hk.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.74, 0.03],
            [0.6, 0],
            [0.42, 0.04],
            [0.4, 0.22],
            [0.28, 0.38],
            [0.01, 0.43],
          ],
          22,
        ),
        40,
      ),
      '#1b1a20',
      [0, 0.27, 0],
    );
    hk.add(tor(0.415, 0.024), '#c8402f', [0, 0.34, 0], [PI / 2, 0, 0]);
    hk.add(ball(0.05, 10, 8), '#f2c14b', [0, 0.72, 0]);
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9;
      hk.add(
        tube(
          [
            [0, 0.73, 0],
            [Math.cos(a) * 0.13, 0.78, Math.sin(a) * 0.13 - 0.05],
            [Math.cos(a) * 0.22, 0.6, Math.sin(a) * 0.22 - 0.1],
          ],
          0.024,
          8,
          5,
        ),
        '#d6402f',
      );
    }
  }
  if (o.hat == 'garima') {
    hk.add(rbox(0.44, 0.045, 0.62, 0.02), '#23202a', [0, 0.485, 0], [0.02, 0, 0]);
    hk.add(rbox(0.44, 0.42, 0.04, 0.02), '#23202a', [0, 0.28, -0.5], [-0.22, 0, 0]);
    hk.add(ball(0.05, 12, 8), '#d6402f', [0, 0.5, 0.28], [0, 0, 0], [1, 0.6, 1]);
  }
  if (o.hat == 'gulle') {
    hk.add(
      new T.SphereGeometry(HR * 1.11, 40, 20, 0, PI * 2, 0, PI * 0.36),
      (x, y, z) => ['#d6402f', '#f2c14b', '#2f8c77', '#2c6fa8', '#f58fb0'][Math.abs(Math.round(Math.atan2(x, y) * 5)) % 5],
      [0, 0.02, -0.02],
      [-0.35, 0, 0],
      [1.05, 0.96, 1],
    );
    hk.add(ball(0.06, 12, 8), '#d6402f', [0, 0.53, -0.18]);
  }
  if (o.band)
    hk.add(new T.SphereGeometry(HR * 1.075, 40, 6, 0, PI * 2, PI * 0.29, PI * 0.085), o.band, [0, 0.01, 0], [-0.18, 0, 0], [1.07, 0.94, 1]);
  /* 수염 */
  features(hk, o, hair);
  if (o.beard && !o.bs) {
    const c = o.beard;
    for (const s of [-1, 1])
      hk.add(
        tube(
          [
            [s * 0.02, -0.115, 0.485],
            [s * 0.12, -0.135, 0.475],
            [s * 0.21, -0.22, 0.43],
          ],
          0.022,
          8,
          6,
        ),
        c,
      );
    if (o.long) {
      for (let i = -3; i < 4; i++)
        hk.add(
          tube(
            [
              [i * 0.055, -0.31, 0.4 - Math.abs(i) * 0.02],
              [i * 0.05, -0.46, 0.44],
              [i * 0.024, -0.66 + Math.abs(i) * 0.04, 0.42],
            ],
            0.042,
            8,
            7,
          ),
          i % 2 ? c : new T.Color(c).multiplyScalar(0.92),
        );
    } else
      hk.add(
        new T.LatheGeometry(
          smooth(
            [
              [0.01, 0],
              [0.05, 0.05],
              [0.075, 0.16],
            ],
            8,
          ),
          12,
        ),
        c,
        [0, -0.48, 0.38],
        [-0.2, 0, 0],
      );
  }
  add(head, hk.mesh(M.folk));
  const fg = skull(new T.SphereGeometry(HR * 1.004, 40, 36, PI / 2 - 1.02, 2.04, PI * 0.17, PI * 0.63)),
    faces = {};
  const fm = new T.MeshStandardMaterial({
    transparent: true,
    roughness: 0.6,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const fmesh = new T.Mesh(fg, fm);
  fmesh.receiveShadow = true;
  head.add(fmesh);
  const face = (m) => {
    if (fm.userData.m != m) {
      fm.map = faces[m] || (faces[m] = faceTex(o, m));
      fm.userData.m = m;
      fm.needsUpdate = true;
    }
  };
  face('calm');
  /* 팔과 다리 */
  const arm = (s) => {
      const g = new T.Group(),
        k = new Kit(),
        c = o.sleeve || o.top,
        big = o.wide ? 1.35 : 1;
      const sl = new T.LatheGeometry(
        smooth(
          [
            [0.075 * big, -0.42],
            [0.115 * big, -0.36],
            [0.13 * big, -0.22],
            [0.105, -0.07],
            [0.075, 0.02],
            [0.01, 0.05],
          ],
          20,
        ),
        22,
      );
      k.add(
        sl,
        o.rainbow ? (x, y) => ['#d6402f', '#f2c14b', '#2f8c77', '#fff', '#2c6fa8', '#f58fb0'][Math.floor((y + 0.5) * 13.5) % 6] : c,
      );
      k.add(cyl(0.08 * big, 0.078 * big, 0.06, 20), o.cuff || '#fffef9', [0, -0.42, 0]);
      k.add(ball(0.074, 16, 12), sk, [0, -0.485, 0], [0, 0, 0], [1, 1.05, 1]);
      k.add(ball(0.032, 10, 8), sk, [-s * 0.045, -0.47, 0.045]);
      if (o.fan && s > 0) {
        k.add(new T.CylinderGeometry(0.3, 0.02, 0.012, 20, 1, false, -0.9, 1.8), '#fffdf2', [0, -0.55, 0.1], [PI * 0.5, 0, 0], [1, 1, 1]);
        for (let i = -4; i < 5; i++)
          k.add(
            cyl(0.006, 0.006, 0.3, 4),
            '#a56d40',
            [Math.sin(i * 0.21) * 0.15, -0.55 - Math.cos(i * 0.21) * 0.15, 0.112],
            [0, 0, i * 0.21],
          );
      }
      if (o.cane && s > 0) {
        k.add(
          tube(
            [
              [0, 0.12, 0.1],
              [0.01, -0.4, 0.1],
              [-0.02, -0.84, 0.08],
            ],
            0.022,
            10,
            7,
          ),
          '#8a5a38',
        );
        k.add(ball(0.045, 10, 8), '#6f4428', [0, 0.14, 0.1]);
      }
      if (o.hoe && s > 0) {
        k.add(cyl(0.02, 0.025, 0.42, 8), '#a56d40', [0, -0.5, 0.14], [PI / 2, 0, 0]);
        k.add(
          tube(
            [
              [0, -0.5, 0.34],
              [0, -0.56, 0.44],
              [0, -0.7, 0.43],
            ],
            0.022,
            8,
            6,
          ),
          '#777d82',
        );
        k.add(box(0.15, 0.13, 0.02), '#8b9298', [0, -0.74, 0.42], [0.2, 0, 0]);
      }
      if (o.club && s > 0) {
        k.add(cyl(0.05, 0.035, 0.95, 6), '#c8402f', [0, -0.5, 0.38], [PI / 2, 0, 0]);
        for (const z of [0.2, 0.78]) k.add(cyl(0.055, 0.055, 0.05, 6), '#f2c14b', [0, -0.5, z], [PI / 2, 0, 0]);
      }
      if (o.basket && s > 0) {
        k.add(
          new T.LatheGeometry(
            smooth(
              [
                [0.01, 0],
                [0.13, 0],
                [0.18, 0.16],
              ],
              8,
            ),
            20,
          ),
          (x, y, z) => (Math.round(Math.atan2(z, x) * 10 + y * 40) % 2 ? '#c99a56' : '#b08243'),
          [0, -0.74, 0.06],
        );
        k.add(tor(0.16, 0.014, PI), '#a07438', [0, -0.59, 0.06]);
        for (let i = 0; i < 5; i++)
          k.add(ball(0.055, 10, 8), ['#6aa84f', '#d6402f', '#f0a23a'][i % 3], [
            Math.cos(i * 1.26) * 0.08,
            -0.58,
            0.06 + Math.sin(i * 1.26) * 0.08,
          ]);
      }
      g.add(k.mesh(M.folk));
      g.position.set(s * 0.25, 0.87, 0);
      bob.add(g);
      return g;
    },
    aL = arm(-1),
    aR = arm(1);
  const leg = (s) => {
      const g = new T.Group(),
        k = new Kit();
      if (!o.skirt) {
        const pc = o.pants || '#fbf7ec';
        k.add(
          new T.LatheGeometry(
            smooth(
              [
                [0.06, -0.33],
                [0.075, -0.3],
                [0.145, -0.21],
                [0.155, -0.08],
                [0.12, 0.06],
                [0.01, 0.1],
              ],
              16,
            ),
            20,
          ),
          pc,
        );
        k.add(tor(0.066, 0.016), o.tie || '#4f7fa3', [0, -0.31, 0], [PI / 2, 0, 0]);
        k.add(cyl(0.05, 0.06, 0.08, 12), '#fff', [0, -0.35, 0]);
      }
      k.add(ball(0.1, 18, 12), o.shoe || '#c9a35c', [0, -0.385, 0.05], [0, 0, 0], [0.85, 0.5, 1.45]);
      k.add(ball(0.075, 14, 10), '#fff', [0, -0.355, 0.02], [0, 0, 0], [0.85, 0.5, 1.2]);
      k.add(ball(0.034, 10, 8), o.shoe2 || o.shoe || '#b48c42', [0, -0.36, 0.185], [0.6, 0, 0], [0.9, 1, 1]);
      g.add(k.mesh(M.folk));
      g.position.set(s * 0.12, 0.44, 0);
      root.add(g);
      return g;
    },
    lL = leg(-1),
    lR = leg(1);
  const S1 = 1.32 * (o.size || 1),
    bw = o.bw || 1,
    th = o.th || 1,
    H1 = o.size < 0.9 ? 1.1 : 1;
  root.scale.set(S1 * bw, S1 * th, S1 * bw);
  head.scale.set((H1 * (o.hw || 1)) / bw, (H1 * (o.hh || 1)) / th, H1 / bw);
  const hit = new T.Mesh(new T.CapsuleGeometry(0.6, 1.1, 4, 8), new T.MeshBasicMaterial({ visible: false }));
  hit.position.y = 1.05;
  root.add(hit);
  S.add(root);
  return { o, root, bob, head, aL, aR, lL, lR, face, hit };
}
