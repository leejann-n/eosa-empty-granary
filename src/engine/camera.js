/* ---------- 카메라 ---------- */
const view = { yaw: 0.42, pitch: 0.37, dist: 15, x: 1.5, y: 1.2, z: 12 },
  goal = { ...view };
const HOME = innerWidth < 760 ? 20 : 15.5;
view.dist = 30;
view.pitch = 0.5;
goal.dist = HOME;
goal.pitch = 0.46;
function camera(k) {
  const f = folk[st.sel],
    q0 = f || me;
  goal.x = G.title ? -1 : q0.p.x;
  goal.z = G.title ? 3 : q0.p.y;
  goal.y = f ? (innerWidth < 760 ? 0.2 : 0.5) * (f.o.size < 0.9 ? 0.7 : 1) : 1.3;
  for (const q in view) view[q] = mix(view[q], goal[q], k);
  const c = Math.cos(view.pitch),
    asp = innerWidth / innerHeight,
    D = view.dist * 1;
  cam.position.set(view.x + Math.sin(view.yaw) * c * D, view.y + Math.sin(view.pitch) * D, view.z + Math.cos(view.yaw) * c * D);
  cam.lookAt(view.x, view.y, view.z);
}
const ray = new T.Raycaster(),
  ptr = new Map();
let moved = 0,
  pinch = 0;
const cast = (e) => {
  ray.setFromCamera(v2.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2), cam);
};
canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture(e.pointerId);
  ptr.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptr.size == 1) moved = 0;
  pinch = 0;
});
canvas.addEventListener('pointermove', (e) => {
  const p = ptr.get(e.pointerId);
  if (!p) {
    if (e.pointerType == 'mouse') {
      cast(e);
      canvas.style.cursor = ray.intersectObjects([
        ...folk.filter((f) => !f.gone).map((f) => f.hit),
        ...PROPS.filter(live).map((q) => q.hit),
        ...SPOT.map((q) => q.hit),
      ]).length
        ? 'pointer'
        : 'grab';
    }
    return;
  }
  const dx = e.clientX - p[0],
    dy = e.clientY - p[1];
  moved += Math.abs(dx) + Math.abs(dy);
  ptr.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptr.size == 1) {
    goal.yaw -= dx * 0.006;
    goal.pitch = cl(goal.pitch + dy * 0.004, 0.12, 1.25);
  } else {
    const a = [...ptr.values()],
      d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]);
    if (pinch) goal.dist = cl((goal.dist * pinch) / d, 6, 34);
    pinch = d;
  }
});
const up = (e) => {
  if (ptr.delete(e.pointerId) && e.type == 'pointerup' && moved < 8 && !ptr.size && !busy()) {
    cast(e);
    const L = folk.filter((f) => !f.gone),
      h = ray.intersectObjects([...L.map((f) => f.hit), ...PROPS.filter(live).map((q) => q.hit), ...SPOT.map((q) => q.hit)])[0];
    if (h && SPOT.some((q) => q.hit == h.object)) place(SPOT.find((q) => q.hit == h.object));
    else if (h) {
      const i = folk.findIndex((f) => f.hit == h.object);
      goTo(i >= 0 ? { f: folk[i] } : { q: PROPS.find((q) => q.hit == h.object) });
    } else {
      const g = ray.intersectObjects([M.gm, dockM])[0];
      if (g) {
        aim = null;
        me.to = [g.point.x, g.point.z];
        me.tt = 0;
        ping(g.point.x, g.point.z);
      }
    }
  }
  pinch = 0;
};
canvas.addEventListener('pointerup', up);
canvas.addEventListener('pointercancel', up);
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    goal.dist = cl(goal.dist * Math.exp(e.deltaY * 0.0011), 6, 34);
  },
  { passive: false },
);
const mark = new T.Mesh(
  new T.RingGeometry(0.3, 0.42, 32).rotateX(-PI / 2),
  new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0, depthWrite: false }),
);
mark.userData.t = 0;
S.add(mark);
