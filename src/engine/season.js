/* ---------- 상태와 계절 ---------- */
const st = { h: 9, s: 2, bad: true, mood: 60, sel: -1 };
const SN = ['봄', '여름', '가을', '겨울'];
const C = (h) => new T.Color(h),
  SEA = [
    { leaf: '#a6d468', bloom: '#ffb9cf', rice: '#9fd35e', grow: 0.32, grass: '#7cc04f', tint: '#ffffff', snow: 0, p: '#ffc4d6' },
    { leaf: '#5fae49', bloom: '#79bd52', rice: '#62b244', grow: 0.8, grass: '#5aa53f', tint: '#e6f7d8', snow: 0, p: '#f8ff9a' },
    { leaf: '#ee8b34', bloom: '#dd5a3a', rice: '#f2c23f', grow: 0.95, grass: '#d9b44a', tint: '#fff3dc', snow: 0, p: '#f08a3a' },
    { leaf: '#b89a78', bloom: '#b5a08c', rice: '#c2a874', grow: 0.13, grass: '#b0a77e', tint: '#e8e2d8', snow: 1, p: '#ffffff' },
  ].map((o) => {
    for (const k in o) if (typeof o[k] == 'string') o[k] = C(o[k]);
    return o;
  });
const DRY = { rice: C('#b89350'), grass: C('#d2ac52'), tint: C('#fff0d8'), mud: C('#b79a6c'), wet: C('#7c6a4a') };
const SKY = [
  [0, '#0d1b3d', '#2b3f6b', 0.16, '#7f9be0'],
  [5, '#23305f', '#8a6f8f', 0.22, '#b79ad0'],
  [6.5, '#7aa9d6', '#ffd0a3', 0.7, '#ffc58a'],
  [9, '#5fb4de', '#dff2ee', 1, '#fff0d2'],
  [16, '#5fb4de', '#e6f3e8', 1, '#fff0d2'],
  [18.4, '#6a84c4', '#ffb27a', 0.72, '#ff9f5e'],
  [20, '#1f2c5c', '#6b5a86', 0.24, '#8f8fd8'],
  [24, '#0d1b3d', '#2b3f6b', 0.16, '#7f9be0'],
].map((a) => [a[0], C(a[1]), C(a[2]), a[3], C(a[4])]);
const hz = C('#fff'),
  tmp = C('#fff');
function light() {
  const h = st.h;
  let i = 0;
  while (SKY[i + 1][0] < h) i++;
  const a = SKY[i],
    b = SKY[i + 1],
    t = (h - a[0]) / (b[0] - a[0]),
    L = mix(a[3], b[3], t),
    night = cl((0.75 - L) / 0.5);
  sky.material.uniforms.a.value.copy(a[1]).lerp(b[1], t);
  hz.copy(a[2]).lerp(b[2], t);
  sky.material.uniforms.b.value.copy(hz);
  sky.material.uniforms.n.value = night;
  S.fog.color.copy(hz);
  sun.color.copy(a[4]).lerp(b[4], t);
  sun.intensity = mix(0.75, 2.7, cl((L - 0.2) / 0.8));
  hemi.intensity = mix(0.75, 1.55, cl((L - 0.2) / 0.8));
  U.uDay.value = mix(0.25, 1, 1 - night);
  hemi.color.set(night > 0.5 ? '#8fa5e0' : '#e3f3ff');
  const day = h > 5.6 && h < 19.2,
    q = day ? (h - 5.6) / 13.6 : ((h + 24 - 19.2) % 24) / 10.4,
    an = PI * (0.12 + 0.76 * q);
  sun.position.set(-Math.cos(an) * 40, Math.sin(an) * 36 + 8, 34);
  hills.forEach((m, k) => m.material.color.copy(hz).lerp(tmp.set(night > 0.5 ? '#1c2b52' : '#5f97a0'), 0.22 + k * 0.17));
  sea.material.uniforms.d.value = pond.material.uniforms.d.value = mix(0.28, 1, cl((L - 0.16) / 0.8));
  clouds.forEach((c) =>
    c.children[0].material.color
      .copy(tmp.set('#fff'))
      .lerp(hz, 0.35)
      .multiplyScalar(mix(0.45, 1, L)),
  );
  M.paper.emissiveIntensity = night * 1.0;
  M.lamp.emissiveIntensity = night * 1.3;
  fire.intensity = (6 + night * 19) * (1 + 0.12 * Math.sin(U.uT.value * 13) + 0.08 * Math.sin(U.uT.value * 29));
  lampL.forEach((l) => (l.intensity = night * 13));
  return night;
}
function season(k) {
  const s = SEA[st.s],
    b = st.bad;
  M.leaf.color.lerp(s.leaf, k);
  M.bloom.color.lerp(s.bloom, k);
  M.rice.color.lerp(b && st.s < 3 ? DRY.rice : s.rice, k);
  M.grass.color.lerp(b && st.s < 3 ? DRY.grass : s.grass, k);
  groundMat.color.lerp(b && st.s < 3 ? DRY.tint : s.tint, k);
  mud.material.color.lerp(b ? DRY.mud : DRY.wet, k);
  mud.material.roughness = b ? 1 : 0.35;
  U.uSnow.value = mix(U.uSnow.value, s.snow, k);
  U.uGold.value = mix(U.uGold.value, st.s == 2 ? 0.62 : 0, k);
  U.uGrow.value = mix(U.uGrow.value, b ? s.grow * 0.45 : s.grow, k);
  pond.position.y = mix(pond.position.y, b ? -0.55 : -0.16, k);
  const w = mix(pond.scale.x / POND.a, b ? 0.86 : 1, k);
  pond.scale.set(POND.a * w, 1, POND.b * w);
  lotus.position.y = pond.position.y + 0.03;
  lotus.visible = st.s != 3;
  flowers.visible = st.s < 2 && !b;
  fruit.visible = st.s == 2;
  pm.color.copy(s.p);
}
