const keys = new Set();
addEventListener('keydown', (e) => {
  keys.add(e.key.toLowerCase());
  if (e.key == 'Escape' && !$('talk').hidden && !G.cut) pick(-1);
  if (e.key.toLowerCase() == 'm' && !busy()) mapSheet();
});
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => keys.clear());

/* 가까운 사람의 이름표 */
let tagOn = true;
try {
  tagOn = localStorage.getItem('eosa-tag') != 'off';
} catch (e) {}
const tags = [...Array(7)].map(() => {
  const d = document.createElement('div');
  d.className = 'tag';
  d.innerHTML = '<b></b><span></span>';
  document.body.append(d);
  return d;
});
function nameTags() {
  const show = tagOn && !busy() && !G.title,
    L = show
      ? folk
          .filter((f) => !f.gone)
          .map((f) => [f.p.distanceTo(me.p), f])
          .filter((a) => a[0] < 11)
          .sort((a, b) => a[0] - b[0])
          .slice(0, 7)
      : [],
    used = [];
  tags.forEach((d, i) => {
    let on = !!L[i];
    if (on) {
      const f = L[i][1],
        near = i < 2,
        wd = f.o.n.length * 8 + (near ? f.o.job.length * 7 + 6 : 0) + 13;
      d.children[1].style.display = near ? '' : 'none';
      _v.set(f.p.x, -0.12, f.p.y).project(cam);
      const x = ((_v.x + 1) / 2) * innerWidth,
        y = ((1 - _v.y) / 2) * innerHeight;
      on =
        _v.z < 1 &&
        x > 40 &&
        x < innerWidth - 40 &&
        y > 150 &&
        y < innerHeight - 80 &&
        !used.some((u) => Math.abs(u[0] - x) < u[2] + wd && Math.abs(u[1] - y) < 30);
      if (on) {
        used.push([x, y, wd]);
        if (d.f != f) {
          d.f = f;
          d.children[0].textContent = f.o.n;
          d.children[1].textContent = f.o.job;
        }
        d.style.transform = `translate(${x | 0}px,${y | 0}px) translate(-50%,2px)`;
      }
    }
    d.style.opacity = on ? 1 : 0;
  });
}
/* 지나가는 말 */
const says = [0, 1].map(() => {
  const d = document.createElement('div');
  d.className = 'say';
  document.body.append(d);
  return { d, t: 0, f: null };
});
const SHORT = [
  ['비가 와야 할 텐데', '오늘도 죽이겠지', '쌀이 다 어디 갔을까', '못 보던 얼굴이네', '하늘도 무심하지', '기운 냅시다'],
  ['손이 꽁꽁 얼었네', '눈이 또 오려나', '배가 비었다면서', '쉿, 어사 나리다', '불 좀 쬐고 가요'],
  ['꽃이 피었네', '어사 나리가 고발당했대', '변 행수가 또 왔다며', '올해는 풍년이 들까', '쌀값이 또 올랐어'],
  ['비가 그칠 줄을 모르네', '둑이 버틸까', '하나쯤은 괜찮겠지', '개구리 소리 좀 들어 봐', '신발이 다 젖었어'],
];
let sayT = 3;
function bubbles(dt) {
  sayT -= dt;
  if (sayT < 0) {
    sayT = 3;
    const s = says.find((q) => q.t <= 0),
      L = folk.filter((f) => !f.gone && f.p.distanceTo(me.p) < 14),
      f = L[(Math.random() * L.length) | 0];
    if (s && f) {
      s.f = f;
      s.t = 3.2;
      const a = SHORT[G.ch];
      s.d.textContent = a[(Math.random() * a.length) | 0];
      f.talk = 1.2;
    }
  }
  for (const s of says) {
    s.t -= dt;
    let on = s.t > 0 && s.f && !s.f.gone && !busy();
    if (on) {
      _v.set(s.f.p.x, 3.2 * (s.f.o.size || 1) + 0.25, s.f.p.y).project(cam);
      const x = ((_v.x + 1) / 2) * innerWidth,
        y = ((1 - _v.y) / 2) * innerHeight;
      on = _v.z < 1 && x > 70 && x < innerWidth - (y < 240 ? 190 : 70) && y > (x < 340 ? 190 : 50) && y < innerHeight - 120;
      s.d.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
    }
    s.d.style.opacity = on ? 1 : 0;
  }
}

/* ---------- 매 순간 ---------- */
function player(dt, night) {
  if (!busy()) {
    let x = 0,
      y = 0;
    if (keys.has('arrowup') || keys.has('w')) y++;
    if (keys.has('arrowdown') || keys.has('s')) y--;
    if (keys.has('arrowleft') || keys.has('a')) x--;
    if (keys.has('arrowright') || keys.has('d')) x++;
    if (x || y) {
      aim = null;
      const c = Math.cos(view.yaw),
        s = Math.sin(view.yaw);
      me.to = [me.p.x + (x * c - y * s) * 1.6, me.p.y + (-x * s - y * c) * 1.6];
      me.tt = 0;
      me.kb = 1;
    } else if (me.kb) {
      me.kb = 0;
      me.to = null;
    }
    if (aim) {
      const a = aim,
        f = a.f,
        X = f ? f.p.x : a.q.x,
        Z = f ? f.p.y : a.q.z,
        d = Math.hypot(X - me.p.x, Z - me.p.y),
        act = () => {
          aim = null;
          me.to = null;
          f ? meet(f) : EXAM[a.q.id]();
        };
      if (f && f.gone) aim = null;
      else if (d < (f ? 2.1 : 1.9)) act();
      else {
        if (!me.to || Math.hypot(a.x - X, a.z - Z) > 0.8) {
          if (a.x != null && !me.to && d < 4.5) act();
          else {
            me.to = [X, Z];
            a.x = X;
            a.z = Z;
          }
        }
        if (f && d < 7) {
          f.to = null;
          f.wait = 1;
        }
      }
    }
  } else if (!G.cut) me.to = null;
  moveFolk(me, dt, night);
}
let hudT = 0,
  mapT = 0;
function step(dt) {
  U.uT.value += dt;
  if (G.title && !calm) goal.yaw += dt * 0.045;
  tutStep();
  if (!busy() && !(G.tut && G.tut < 4)) {
    st.h += dt / (st.h >= 21 ? 15 : 13);
    if (st.h >= 24) morning();
  }
  const night = light(),
    cx = Math.round(view.x * 2) / 2,
    cz = Math.round(view.z * 2) / 2;
  sun.position.x += cx;
  sun.position.z += cz;
  sun.target.position.set(cx, 0, cz);
  sky.position.set(view.x, 0, view.z);
  weather(dt, night);
  season(1 - Math.exp(-dt * 1.8));
  for (const f of folk) if (!f.gone) moveFolk(f, dt, night);
  player(dt, night);
  for (const g of guards)
    if (!g.gone) {
      moveFolk(g, dt, night);
      if (!g.to) g.dir = turn(g.dir, Math.atan2(-g.p.x * 0.6, 4.5 - g.p.y), 0.2);
    }
  for (const f of folk)
    if (f.hop > 0) {
      f.hop -= dt;
      f.root.position.y = Math.abs(Math.sin(f.hop * 8)) * 0.55 * cl(f.hop * 2);
    }
  if (!busy()) nightWalk(dt, night);
  const kid = folk[5].gone ? me : folk[5];
  moveBeast(dog, dt, 2.4, 3, () => [kid.p.x, kid.p.y]);
  moveBeast(
    ox,
    dt,
    0.5,
    1,
    () =>
      [
        [3.4, 12.6],
        [3.3, 8.4],
      ][(Math.random() * 2) | 0],
  );
  for (const h of hens) moveBeast(h, dt, 0.8, 4, () => [6.6, -3.6]);
  const T0 = U.uT.value;
  for (const q of PROPS) {
    q.sp.position.y = q.y + 0.45 + 0.12 * Math.sin(T0 * 2.6 + q.x);
    q.sp.visible = !(G.tut && G.tut < 3) && open1(q) && (q.id != 'store2' || has('track2')) && !busy();
  }
  spin.forEach((w) => (w.rotation.z -= dt * [0.3, 0.05, 0.7, 1.6][G.ch]));
  boat.position.y = -2.4 + 0.09 * Math.sin(T0 * 1.1);
  boat.rotation.z = 0.025 * Math.sin(T0 * 0.9);
  gulls.forEach((g) => {
    const i = g.userData.i,
      a = T0 * 0.22 + i * 1.3,
      rad = 9 + i * 3;
    g.position.set(8 + Math.cos(a) * rad, 8 + i * 0.9 + Math.sin(T0 + i), 46 + Math.sin(a) * rad);
    g.rotation.y = -a;
    g.userData.w.forEach((w, n) => (w.rotation.z = (n ? 1 : -1) * 0.55 * Math.sin(T0 * 5 + i)));
  });
  pm.map = dot;
  pm.size = [0.2, 0.2, 0.24, 0.17][st.s];
  pts.position.set(view.x, 0, view.z);
  for (let i = 0; i < N; i++) {
    const j = i * 3;
    pp[j] += dt * (0.5 + 0.4 * Math.sin(T0 + i));
    pp[j + 1] -= dt * (0.7 + (i % 5) * 0.12);
    if (pp[j + 1] < 0) pp[j + 1] = 13 + (i % 3);
    if (pp[j] > 26) pp[j] = -26;
  }
  pg.attributes.position.needsUpdate = true;
  pg.setDrawRange(0, st.s == 3 ? N : st.s == 1 ? 0 : (N * 0.32) | 0);
  for (const m of puffs) {
    const u = m.userData;
    u.t = (u.t + dt * 0.16) % 1;
    m.position.set(u.s.x + u.t * 1.3 + Math.sin(T0 + u.t * 7) * 0.12, u.s.y + u.t * 3.2, u.s.z);
    m.scale.setScalar(0.35 + u.t * 1.3);
    m.material.opacity = Math.sin(u.t * PI) * (st.bad ? 0.25 : 0.5);
  }
  flames.forEach((f, i) => {
    f.scale.y = [1.25, 1, 0.6][i] * (1 + 0.22 * Math.sin(T0 * (9 + i * 3) + i));
    f.rotation.y = T0 * (i + 1);
  });
  clouds.forEach((c) => {
    const a = (c.userData.a += dt * 0.004);
    c.position.x = Math.cos(a) * 86;
    c.position.z = Math.sin(a) * 86;
    c.lookAt(0, c.position.y, 0);
  });
  mark.userData.t = Math.max(0, mark.userData.t - dt * 1.2);
  mark.material.opacity = mark.userData.t;
  mark.scale.setScalar(1.6 - mark.userData.t * 0.6);
  G.fly = Math.max(0, (G.fly || 0) - dt);
  camera(calm ? 1 : 1 - Math.exp(-(G.fly > 0 ? 1.15 : 4.5) * dt));
  {
    const o = folk[st.sel] || me;
    U.uMe.value.set(o.p.x, 1.5, o.p.y);
  }
  unveil();
  nameTags();
  for (const o of [robe, thief, folkMe, ...guards])
    if (o.gone) o.root.visible = false;
    else if (o != robe && o != folkMe) o.root.visible = true;
  for (const f of folk) if (f.gone) f.root.visible = false;
  bubbles(dt);
  if ((hudT -= dt) < 0) {
    hudT = 0.3;
    hud();
  }
  if ((mapT -= dt) < 0) {
    mapT = 0.12;
    draw($('mc'));
  }
}
