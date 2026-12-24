/* ---------- 입자: 꽃잎, 반딧불, 낙엽, 눈, 연기 ---------- */
const N = calm ? 60 : 420,
  pp = new Float32Array(N * 3);
for (let i = 0; i < N; i++) {
  pp[i * 3] = rr(-26, 26);
  pp[i * 3 + 1] = rr(0, 14);
  pp[i * 3 + 2] = rr(-26, 26);
}
const pg = new T.BufferGeometry();
pg.setAttribute('position', new T.BufferAttribute(pp, 3));
const dot = tex(64, 64, (g) => {
    g.fillStyle = '#fff';
    g.beginPath();
    g.ellipse(32, 32, 24, 17, 0.6, 0, 7);
    g.fill();
  }),
  puff = tex(64, 64, (g) => {
    const q = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    q.addColorStop(0, '#fffc');
    q.addColorStop(1, '#fff0');
    g.fillStyle = q;
    g.fillRect(0, 0, 64, 64);
  });
const pm = new T.PointsMaterial({ map: dot, size: 0.2, transparent: true, depthWrite: false }),
  pts = new T.Points(pg, pm);
pts.frustumCulled = false;
S.add(pts);
const puffs = smokes.flatMap((s, j) =>
  [0, 1, 2, 3, 4, 5].map((i) => {
    const m = new T.Sprite(new T.SpriteMaterial({ map: puff, transparent: true, depthWrite: false, color: '#f4f2ec' }));
    m.userData = { s, t: i / 6 };
    S.add(m);
    return m;
  }),
);
const clouds = [0, 1, 2, 3, 4, 5].map((i) => {
  const g = new T.Group(),
    m = new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.92, fog: false });
  for (let j = 0; j < 5; j++) {
    const b = new T.Mesh(blobs[j % 3], m);
    b.position.set((j - 2) * 2.3, Math.sin(j * 2) * 0.5, j % 2);
    b.scale.set(2.3 - Math.abs(j - 2) * 0.45, 1.3 - Math.abs(j - 2) * 0.25, 1.4);
    g.add(b);
  }
  g.position.set(Math.cos(i * 1.05) * 86, 20 + (i % 3) * 5, Math.sin(i * 1.05) * 70);
  g.lookAt(0, g.position.y, 0);
  S.add(g);
  g.userData.a = i * 1.05;
  return g;
});
const fire = new T.PointLight('#ff9a4a', 0, 17, 1.6);
fire.position.set(0, 1.6, 1);
S.add(fire);
const lampL = [
  [-3.2, -1.6],
  [3, 8.2],
  [-12.4, 5.2],
].map((p) => {
  const l = new T.PointLight('#ffb266', 0, 10, 1.7);
  l.position.set(p[0], 2.2, p[1]);
  S.add(l);
  return l;
});
