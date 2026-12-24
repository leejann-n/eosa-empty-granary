/* ---------- 관아 곳간과 조사할 물건 ---------- */
const PROPS = [];
{
  const x = 0.4,
    z = -12.3,
    k = new Kit();
  for (const a of [-1, 0, 1]) for (const b of [-1, 1]) k.add(rbox(0.5, 0.6, 0.5, 0.08), STONE, [a * 1.7, 0.25, b * 1.1]);
  k.add(box(4, 0.2, 2.8), WOOD2, [0, 0.62, 0]);
  k.add(box(3.8, 2.2, 2.5), '#a8713f', [0, 1.8, 0], [0, 0, 0], 1, 0.2);
  for (let i = 0; i < 9; i++) for (const q of [-1.27, 1.27]) k.add(box(3.8, 0.02, 0.03), '#74482a', [0, 0.85 + i * 0.24, q]);
  for (const a of [-1.9, -0.75, 0.75, 1.9]) k.add(box(0.2, 2.4, 0.2), WOOD2, [a, 1.8, 1.28]);
  for (const a of [-1.9, 1.9]) k.add(box(0.2, 2.4, 0.2), WOOD2, [a, 1.8, -1.28]);
  k.add(box(1.36, 1.9, 0.1), '#8d5b34', [0, 1.72, 1.3]);
  k.add(box(0.04, 1.9, 0.12), '#4a2c1a', [0, 1.72, 1.31]);
  for (const y of [1.1, 2.3]) k.add(box(1.36, 0.1, 0.14), '#4b4f55', [0, y, 1.31]);
  k.add(box(0.8, 0.09, 0.12), '#3b3e44', [0, 1.7, 1.42]);
  k.add(rbox(0.3, 0.24, 0.14, 0.05), '#d9a441', [0, 1.6, 1.46]);
  roof(k, 5.4, 4.3, 1.35, 2.4, 0.35, 2.95);
  k.add(rbox(1.6, 0.22, 0.55, 0.05), STONE, [0, 0.1, 1.75]);
  for (const [a, b, h] of [
    [-2.6, 0.7, 0],
    [-2.75, -0.3, 1],
    [2.7, -0.2, 2],
  ])
    k.add(
      new T.LatheGeometry(
        smooth(
          [
            [0.01, 0],
            [0.4, 0],
            [0.47, 0.35],
            [0.36, 0.72],
            [0.13, 0.84],
            [0.2, 0.98],
          ],
          14,
        ),
        18,
      ),
      ['#dcc08a', '#cfb07a', '#e2c897'][h],
      [a, 0, b],
    );
  const m = k.mesh();
  m.position.set(x, 0, z);
  S.add(m);
  blocks.push([x - 1, z, 1.9], [x + 1, z, 1.9]);
}
const badge = tex(128, 128, (g) => {
  g.fillStyle = '#fffefa';
  g.beginPath();
  g.arc(64, 64, 58, 0, 7);
  g.fill();
  g.fillStyle = '#c8402f';
  g.beginPath();
  g.arc(64, 64, 47, 0, 7);
  g.fill();
  g.fillStyle = '#fff';
  g.beginPath();
  g.roundRect(57, 30, 14, 42, 7);
  g.fill();
  g.beginPath();
  g.arc(64, 88, 8.5, 0, 7);
  g.fill();
});
function prop(id, name, x, z, y, make) {
  const k = new Kit();
  if (make) {
    make(k);
    const m = k.mesh();
    m.position.set(x, 0, z);
    S.add(m);
    blocks.push([x, z, 0.5]);
  }
  const sp = new T.Sprite(new T.SpriteMaterial({ map: badge, transparent: true, depthTest: false }));
  sp.position.set(x, y, z);
  sp.scale.setScalar(0.85);
  S.add(sp);
  const hit = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, y + 0.6, 8), new T.MeshBasicMaterial({ visible: false }));
  hit.position.set(x, y / 2, z);
  S.add(hit);
  PROPS.push({ id, name, x, z, y, sp, hit });
}
const desk = (k) => {
  k.add(rbox(1.3, 0.1, 0.7, 0.04), '#7a3d26', [0, 0.62, 0]);
  for (const a of [-1, 1]) k.add(box(0.09, 0.58, 0.6), '#6a3320', [a * 0.52, 0.3, 0]);
};
prop('ledger', '곳간 장부', -8.1, -4.1, 2, (k) => {
  desk(k);
  for (const a of [-1, 1]) k.add(rbox(0.42, 0.05, 0.52, 0.02), '#fff8e4', [a * 0.21, 0.7, 0], [0, 0, a * 0.05]);
  for (let i = 0; i < 8; i++) k.add(box(0.02, 0.01, 0.36), '#333', [-0.36 + i * 0.1 + (i > 3 ? 0.05 : 0), 0.735, 0]);
  k.add(cyl(0.09, 0.09, 0.05, 14), '#222', [0.52, 0.7, -0.15]);
});
prop('lock', '곳간 자물쇠', 0.4, -10, 3.3);
prop('measure', '관아 됫박', 3, -9.7, 1.9, (k) => {
  k.add(rbox(1, 0.5, 0.8, 0.06), WOOD, [0, 0.24, 0]);
  for (const [a, b, w, d] of [
    [0, -0.23, 0.52, 0.05],
    [0, 0.23, 0.52, 0.05],
    [-0.24, 0, 0.05, 0.5],
    [0.24, 0, 0.05, 0.5],
  ])
    k.add(box(w, 0.32, d), '#dcae6d', [a, 0.66, b]);
  k.add(box(0.44, 0.03, 0.44), '#fff7e2', [0, 0.72, 0]);
});
prop('notice', '관아에서 붙인 방', -2.9, -7, 3, (k) => {
  for (const a of [-1, 1]) k.add(cyl(0.07, 0.08, 2.2, 8), WOOD2, [a * 0.72, 1.1, 0]);
  k.add(box(1.5, 1.15, 0.08), '#b98050', [0, 1.45, 0]);
  k.add(box(1.15, 0.95, 0.02), '#fff9e8', [0, 1.45, 0.06]);
  for (let i = 0; i < 6; i++) k.add(box(0.04, 0.7, 0.01), '#333', [-0.42 + i * 0.17, 1.45, 0.075]);
  k.add(box(0.17, 0.17, 0.012), '#c8402f', [-0.42, 1.12, 0.08]);
  k.add(box(1.9, 0.1, 0.42), TILE, [0, 2.2, 0]);
});
prop('poem', '정자에 걸린 시', -13.6, 1.6, 2.5, (k) => {
  k.add(cyl(0.06, 0.07, 1.9, 8), WOOD2, [0, 0.95, -0.05]);
  k.add(cyl(0.045, 0.045, 1, 8), WOOD2, [0, 1.86, 0], [0, 0, PI / 2]);
  k.add(box(0.78, 1.15, 0.03), '#fffdf4', [0, 1.27, 0.04]);
  for (let i = 0; i < 4; i++) k.add(box(0.05, 0.82, 0.01), '#333', [-0.25 + i * 0.17, 1.3, 0.062]);
  k.add(cyl(0.04, 0.04, 0.88, 8), '#8a5a38', [0, 0.68, 0.04], [0, 0, PI / 2]);
});
