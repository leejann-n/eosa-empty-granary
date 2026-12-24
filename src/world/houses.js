/* ---------- 집 ---------- */
const BLD = [
    { x: 0.4, z: -12.3, ry: 0, w: 4, d: 3, tile: true },
    { x: -17.5, z: 4, ry: 0.4, w: 3.6, d: 3.6, tile: true },
  ],
  blocks = []; /* 주민이 피해 걷는 원 */
const WOOD = '#8a5a38',
  WOOD2 = '#6f4428',
  PLAS = '#f7f1e2',
  STONE = '#b7b3a6',
  TILE = '#4a525c',
  TILE2 = '#5f6873';
function roof(k, w, d, h, ridge, lift, y, cT = TILE, cT2 = TILE2) {
  const pt = (side, s, t) => {
    const hw = mix(ridge / 2, w / 2, t),
      hd = (d / 2) * t,
      yy = y + h * Math.max(0, 1 - t) ** 1.55 + lift * Math.abs(s) ** 5 * t * t;
    return side < 2 ? [s * hw, yy, (side ? -1 : 1) * hd] : [(side == 2 ? 1 : -1) * hw, yy, s * hd];
  };
  for (let side = 0; side < 4; side++) {
    const n = 22,
      m = 10,
      p = [],
      ix = [];
    for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) p.push(...pt(side, (i / n) * 2 - 1, j / m));
    for (let j = 0; j < m; j++)
      for (let i = 0; i < n; i++) {
        const a = j * (n + 1) + i,
          b = a + n + 1;
        const f = side == 0 || side == 3;
        f ? ix.push(a, b, a + 1, b, b + 1, a + 1) : ix.push(a, a + 1, b, b, a + 1, b + 1);
      }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    k.add(g, cT);
    const u = g.clone();
    u.setIndex(ix.slice().reverse());
    u.computeVertexNormals();
    k.add(u, WOOD2, [0, -0.13, 0]);
    /* 기왓골과 막새 */
    const L = side < 2 ? w / 2 : d / 2;
    for (let q = -L + 0.12; q < L; q += 0.27) {
      const r0 = side < 2 ? ridge / 2 : 0,
        t0 = cl((Math.abs(q) - r0) / (L - r0), 0, 0.97),
        c = [];
      for (let i = 0; i <= 7; i++) {
        const t = mix(t0, 1.02, i / 7),
          hw = side < 2 ? mix(ridge / 2, w / 2, t) : (d / 2) * t;
        const P = pt(side, cl(q / (hw || 0.01), -1, 1), t);
        P[1] += 0.035;
        c.push(P);
      }
      k.add(tube(c, 0.075, 8, 5), cT2);
      const e = c[7];
      k.add(cyl(0.09, 0.09, 0.05, 10), '#79838d', e, side < 2 ? [PI / 2, 0, 0] : [0, 0, PI / 2]);
    }
    /* 서까래 */
    for (let q = -L + 0.3; q < L - 0.2; q += 0.42) {
      const a = pt(side, q / L, 0.98),
        b = pt(side, q / L, 0.62);
      k.add(
        tube(
          [
            [a[0], a[1] - 0.2, a[2]],
            [b[0], b[1] - 0.22, b[2]],
          ],
          0.055,
          1,
          6,
        ),
        '#b57b4a',
      );
    }
  }
  for (const [sx, sz] of [
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
  ]) {
    const c = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8,
        P = pt(sz > 0 ? 0 : 1, sx, t);
      P[1] += 0.1;
      c.push(P);
    }
    k.add(tube(c, 0.13, 12, 7), cT);
    k.add(ball(0.16, 10, 8), cT2, c[8]);
  }
  k.add(rbox(ridge + 0.5, 0.34, 0.26, 0.08), '#e8e4d8', [0, y + h + 0.08, 0]);
  k.add(rbox(ridge + 0.7, 0.14, 0.36, 0.06), cT, [0, y + h + 0.29, 0]);
  for (const s of [1, -1]) k.add(ball(0.24, 12, 10), cT, [s * (ridge / 2 + 0.32), y + h + 0.3, 0], [0, 0, 0], [0.7, 1.3, 0.8]);
}
function thatch(k, a, b, H, y) {
  const f = (x, z) => {
    const q = (Math.abs(x / a) ** 3 + Math.abs(z / b) ** 3) ** (1 / 3);
    return H * (1 - q ** 2.3);
  };
  const n = 64,
    m = 12,
    p = [],
    ix = [];
  for (let j = 0; j <= m + 2; j++)
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * PI * 2,
        q = j <= m ? j / m : j == m + 1 ? 1.02 : 0.86,
        c = Math.cos(t),
        s = Math.sin(t),
        L = (Math.abs(c) ** 3 + Math.abs(s) ** 3) ** (-1 / 3);
      p.push(
        c * L * a * q,
        (j <= m ? H * (1 - q ** 2.3) : j == m + 1 ? -0.28 : -0.32) + (j < m + 1 ? 0.05 * Math.sin(i * 2.9) * q : 0),
        s * L * b * q,
      );
    }
  for (let j = 0; j < m + 2; j++)
    for (let i = 0; i < n; i++) {
      const u = j * (n + 1) + i,
        v = u + n + 1;
      ix.push(u, u + 1, v, v, u + 1, v + 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  k.add(g, (x, Y, z) => ['#d9b566', '#cfa957', '#e2c27a', '#c89f4f'][Math.abs(Math.round(Math.atan2(z, x) * 20 + Y * 7)) % 4], [0, y, 0]);
  for (let i = -3; i <= 3; i++) {
    const x = (i / 3.6) * a,
      c = [];
    for (let j = 0; j <= 16; j++) {
      const z = (j / 8 - 1) * b * (1 - Math.abs(x / a) ** 3) ** (1 / 3);
      c.push([x, y + f(x, z) + 0.05, z]);
    }
    k.add(tube(c, 0.03, 28, 5), '#9a7436');
  }
  for (let i = -2; i <= 2; i++) {
    const z = (i / 2.7) * b,
      c = [];
    for (let j = 0; j <= 20; j++) {
      const x = (j / 10 - 1) * a * (1 - Math.abs(z / b) ** 3) ** (1 / 3);
      c.push([x, y + f(x, z) + 0.05, z]);
    }
    k.add(tube(c, 0.03, 34, 5), '#9a7436');
  }
  k.add(
    tube(
      [
        [-a * 0.62, y + f(a * 0.62, 0) + 0.1, 0],
        [0, y + H + 0.13, 0],
        [a * 0.62, y + f(a * 0.62, 0) + 0.1, 0],
      ],
      0.15,
      16,
      8,
    ),
    '#b98f45',
  );
}
function door(k, pk, x, y, z, w, h, ry = 0) {
  const c = Math.cos(ry),
    s = Math.sin(ry),
    at = (u, v, o) => [x + u * c + o * s, y + v, z - u * s + o * c],
    r = [0, ry, 0];
  pk.add(box(w, h, 0.05), '#fff', at(0, 0, 0), r);
  for (const q of [-1, 1]) {
    k.add(box(0.1, h + 0.2, 0.14), WOOD2, at(q * (w / 2 + 0.05), 0, 0.02), r);
    k.add(box(w + 0.2, 0.1, 0.14), WOOD2, at(0, q * (h / 2 + 0.05), 0.02), r);
  }
  k.add(box(0.08, h, 0.1), WOOD2, at(0, 0, 0.03), r);
  for (let i = 1; i < 8; i++) if (i != 4) k.add(box(0.028, h, 0.07), WOOD, at((i / 8 - 0.5) * w, 0, 0.02), r);
  for (const v of [-0.36, -0.3, -0.03, 0.03, 0.3, 0.36]) k.add(box(w, 0.028, 0.07), WOOD, at(0, v * h, 0.02), r);
  k.add(tor(0.06, 0.014), '#3a3a3a', at(0.13, 0, 0.1), r);
}
function house(x, z, ry, w, d, tile) {
  BLD.push({ x, z, ry, w, d, tile });
  const k = new Kit(),
    pk = new Kit(),
    fh = 0.55,
    H = 2.15,
    top = fh + H;
  k.add(rbox(w + 0.9, fh, d + 1.3, 0.08), '#c4bfb0', [0, fh / 2 - 0.03, 0.2], [0, 0, 0], 1, 0.25);
  for (let i = 0; i < w * 2.4; i++)
    k.add(
      new T.DodecahedronGeometry(0.2, 1),
      ['#a8a498', '#bfbaac', '#96938a'][i % 3],
      [-w / 2 - 0.2 + i / 2.35, 0.16, d / 2 + 0.88],
      [i, i, 0],
      [1.2, 0.85, 0.6],
    );
  k.add(rbox(1.5, 0.26, 0.6, 0.06), STONE, [0, 0.13, d / 2 + 1.25]);
  k.add(box(w, H, d - 1), tile ? PLAS : '#e2c79c', [0, fh + H / 2, -0.5], [0, 0, 0], 1, 0.16);
  k.add(box(w, 0.16, 1), '#b98050', [0, fh + 0.2, d / 2 - 0.5]);
  for (let i = 0; i < w * 3; i++) k.add(box(0.02, 0.012, 1), '#8a5a38', [-w / 2 + i / 3, fh + 0.285, d / 2 - 0.5]);
  const n = Math.round(w / 1.9);
  for (let i = 0; i <= n; i++) {
    const X = -w / 2 + (i * w) / n;
    for (const Z of [d / 2 - 0.08, d / 2 - 1, -d / 2]) {
      k.add(cyl(0.12, 0.14, H, 12), WOOD, [X, fh + H / 2, Z]);
      k.add(rbox(0.4, 0.2, 0.4, 0.05), STONE, [X, fh + 0.02, Z]);
    }
  }
  for (const Z of [d / 2 - 0.08, d / 2 - 1, -d / 2]) {
    k.add(box(w + 0.35, 0.2, 0.18), WOOD, [0, top - 0.1, Z]);
    if (Z < d / 2 - 0.5) k.add(box(w, 0.12, 0.13), WOOD, [0, fh + 0.95, Z + (Z < 0 ? -0.02 : 0.02)]);
  }
  for (const s of [1, -1]) {
    k.add(box(0.18, 0.2, d), WOOD, [(s * w) / 2, top - 0.1, 0]);
    k.add(box(0.13, 0.12, d - 1), WOOD, [s * (w / 2 + 0.01), fh + 0.95, -0.5]);
  }
  for (let i = 0; i < n; i++) door(k, pk, -w / 2 + ((i + 0.5) * w) / n, fh + 1.12, d / 2 - 0.96, (w / n) * 0.68, 1.45);
  door(k, pk, w / 2 + 0.03, fh + 1.4, -0.5, 0.9, 0.8, PI / 2);
  door(k, pk, -w / 2 - 0.03, fh + 1.4, -0.5, 0.9, 0.8, -PI / 2);
  if (tile) {
    roof(k, w + 2.5, d + 2.3, 1.95, w * 0.55, 0.5, top + 0.02);
  } else thatch(k, w / 2 + 1.05, d / 2 + 1.05, 1.6, top + 0.12);
  /* 굴뚝, 고무신, 메주, 등 */
  k.add(box(0.55, 2.5, 0.55), tile ? '#a5674b' : '#b49a72', [w / 2 + 0.75, 1.25, -d / 2 + 0.3], [0, 0, 0], 1, 0.2);
  k.add(rbox(0.75, 0.16, 0.75, 0.04), tile ? TILE : '#8f774f', [w / 2 + 0.75, 2.55, -d / 2 + 0.3]);
  for (const s of [-0.12, 0.12]) {
    k.add(ball(0.1, 12, 8), s > 0 ? '#fff' : '#f3f3f3', [0.4 + s, 0.31, d / 2 + 1.2], [0, 0, 0], [0.75, 0.5, 1.5]);
  }
  if (!tile)
    for (let i = 0; i < 4; i++) {
      k.add(cyl(0.012, 0.012, 0.4, 4), '#b8924c', [-w / 2 + 0.5 + i * 0.32, top - 0.35, d / 2 + 0.1]);
      k.add(rbox(0.2, 0.24, 0.17, 0.05), '#a9743f', [-w / 2 + 0.5 + i * 0.32, top - 0.62, d / 2 + 0.1]);
    }
  const g = new T.Group();
  g.add(k.mesh(), pk.mesh(M.paper));
  g.position.set(x, 0, z);
  g.rotation.y = ry;
  S.add(g);
  const c = Math.cos(ry),
    s = Math.sin(ry),
    W = w / 2 - d / 2;
  for (const u of [-W, 0, W]) blocks.push([x + u * c, z - u * s, d / 2 + 1.3]);
  const sm = [w / 2 + 0.75, 2.7, -d / 2 + 0.3];
  smokes.push(new T.Vector3(x + sm[0] * c + sm[2] * s, sm[1], z - sm[0] * s + sm[2] * c));
  return g;
}
const smokes = [];
house(-10, -9, 0.32, 7.6, 4.4, true);
house(9.5, -9.5, -0.35, 5.6, 3.8, false);
house(17.5, -0.5, -1.15, 4.6, 3.6, false);
/* 정자 */
{
  const k = new Kit(),
    x = -17.5,
    z = 4,
    G = '#2f8c77',
    Rr = '#b5402f';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * PI * 2 + PI / 8,
      X = Math.cos(a) * 2,
      Z = Math.sin(a) * 2;
    k.add(cyl(0.2, 0.26, 0.7, 10), STONE, [X, 0.3, Z]);
    k.add(cyl(0.13, 0.13, 2.6, 12), Rr, [X, 2, Z]);
    k.add(cyl(0.14, 0.14, 0.16, 12), G, [X, 3.15, Z]);
    k.add(cyl(0.145, 0.145, 0.06, 12), '#f2c14b', [X, 3.03, Z]);
    const b = a + PI / 8;
    if (i != 7) {
      k.add(box(1.5, 0.07, 0.08), Rr, [Math.cos(b) * 1.86, 1.35, Math.sin(b) * 1.86], [0, -b + PI / 2, 0]);
      for (let j = -2; j < 3; j++)
        k.add(box(0.05, 0.5, 0.05), G, [Math.cos(b) * 1.86 - Math.sin(b) * j * 0.28, 1.08, Math.sin(b) * 1.86 + Math.cos(b) * j * 0.28]);
    }
    k.add(box(1.6, 0.22, 0.16), i % 2 ? G : '#3a6ea8', [Math.cos(b) * 1.86, 3.3, Math.sin(b) * 1.86], [0, -b + PI / 2, 0]);
    for (let j = -1; j < 2; j++)
      k.add(
        cyl(0.07, 0.07, 0.02, 10),
        ['#f2c14b', '#fff', '#e98'][j + 1],
        [Math.cos(b) * 1.95 - Math.sin(b) * j * 0.45, 3.3, Math.sin(b) * 1.95 + Math.cos(b) * j * 0.45],
        [PI / 2, 0, b - PI / 2].map((q, n) => (n == 1 ? PI / 2 - b : n == 2 ? 0 : q)),
      );
  }
  k.add(cyl(2.25, 2.25, 0.18, 8), '#b98050', [0, 0.75, 0], [0, PI / 8, 0]);
  const f = (a, t) => {
    const c = Math.abs(((((a / (PI / 4)) % 1) + 1) % 1) - 0.5) * 2;
    return [3.1 * t * (1 - 0.06 * (1 - c)), 3.4 + 1.9 * Math.max(0, 1 - t) ** 1.6 + 0.4 * c ** 4 * t * t];
  };
  const p = [],
    ix = [],
    n = 96,
    m = 10;
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * PI * 2,
        [r, y] = f(a - PI / 8 + PI / 8, j / m);
      p.push(Math.cos(a) * r, y, Math.sin(a) * r);
    }
  for (let j = 0; j < m; j++)
    for (let i = 0; i < n; i++) {
      const u = j * (n + 1) + i,
        v = u + n + 1;
      ix.push(u, u + 1, v, v, u + 1, v + 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  k.add(g, TILE);
  const u = g.clone();
  u.setIndex(ix.slice().reverse());
  u.computeVertexNormals();
  k.add(u, G, [0, -0.1, 0]);
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * PI * 2,
      c = [];
    for (let j = 0; j <= 6; j++) {
      const [r, y] = f(a, mix(i % 8 ? 0.3 : 0.03, 1.01, j / 6));
      c.push([Math.cos(a) * r, y + 0.04, Math.sin(a) * r]);
    }
    k.add(tube(c, i % 8 ? 0.06 : 0.11, 8, 5), i % 8 ? TILE2 : TILE);
  }
  k.add(
    new T.LatheGeometry(
      smooth(
        [
          [0.3, 0],
          [0.34, 0.15],
          [0.12, 0.3],
          [0.26, 0.5],
          [0.18, 0.72],
          [0.01, 0.95],
        ],
        16,
      ),
      16,
    ),
    '#8b939b',
    [0, 5.25, 0],
  );
  const o = k.mesh();
  o.position.set(x, 0, z);
  S.add(o);
  blocks.push([x, z, 2.9]);
}
