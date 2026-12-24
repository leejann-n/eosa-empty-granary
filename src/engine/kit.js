/* ---------- 여러 도형을 하나의 메시로 합치는 도구 ---------- */
const _c = new T.Color(),
  _m = new T.Matrix4(),
  _q = new T.Quaternion(),
  _e = new T.Euler(),
  _v = new T.Vector3();
class Kit {
  constructor() {
    this.p = [];
    this.n = [];
    this.c = [];
    this.i = [];
  }
  add(g, col, p = [0, 0, 0], r = [0, 0, 0], s = 1, ao = 0) {
    const b = this.p.length / 3,
      P = g.attributes.position,
      N = g.attributes.normal,
      f = typeof col == 'function';
    if (typeof s == 'number') s = [s, s, s];
    _m.compose(new T.Vector3(...p), _q.setFromEuler(_e.set(...r)), new T.Vector3(...s));
    const nm = new T.Matrix3().getNormalMatrix(_m);
    g.computeBoundingBox();
    const y0 = g.boundingBox.min.y,
      yh = g.boundingBox.max.y - y0 || 1;
    if (!f) _c.set(col);
    for (let k = 0; k < P.count; k++) {
      if (f) _c.set(col(P.getX(k), P.getY(k), P.getZ(k)));
      const sh = 1 - ao * (1 - (P.getY(k) - y0) / yh);
      this.c.push(_c.r * sh, _c.g * sh, _c.b * sh);
      _v.fromBufferAttribute(P, k).applyMatrix4(_m);
      this.p.push(_v.x, _v.y, _v.z);
      _v.fromBufferAttribute(N, k).applyMatrix3(nm).normalize();
      this.n.push(_v.x, _v.y, _v.z);
    }
    if (g.index) for (const x of g.index.array) this.i.push(b + x);
    else for (let k = 0; k < P.count; k++) this.i.push(b + k);
    return this;
  }
  mesh(mat = M.world, sh = true) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.i);
    const m = new T.Mesh(g, mat);
    m.castShadow = m.receiveShadow = sh;
    return m;
  }
}
const box = (w, h, d) => new T.BoxGeometry(w, h, d),
  ball = (r = 1, a = 24, b = 16) => new T.SphereGeometry(r, a, b),
  cyl = (a, b, h, n = 16) => new T.CylinderGeometry(a, b, h, n),
  tor = (r, t, a = PI * 2) => new T.TorusGeometry(r, t, 8, 32, a),
  caps = (r, l) => new T.CapsuleGeometry(r, l, 6, 14);
const tube = (pts, r, n = 12, k = 6) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), n, r, k);
const smooth = (pts, n = 22) =>
  new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(p[0], p[1], 0))).getSpacedPoints(n).map((p) => new T.Vector2(Math.max(p.x, 0), p.y));
const lathe = (pts, n = 22, seg = 48) => new T.LatheGeometry(smooth(pts, n), seg, PI, PI * 2); /* 정면이 u=0.5 */
function rbox(w, h, d, r = 0.05) {
  const s = new T.Shape(),
    a = w / 2 - r,
    b = h / 2 - r;
  s.absarc(a, b, r, 0, PI / 2);
  s.absarc(-a, b, r, PI / 2, PI);
  s.absarc(-a, -b, r, PI, PI * 1.5);
  s.absarc(a, -b, r, PI * 1.5, PI * 2);
  const g = new T.ExtrudeGeometry(s, { depth: d - r, bevelSize: r / 2, bevelThickness: r / 2, bevelSegments: 2, curveSegments: 5 });
  g.translate(0, 0, -(d - r) / 2);
  return g;
}
const tex = (w, h, f) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  f(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
