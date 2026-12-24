const hot = window.claude?.hot;
function start(d) {
  portraits();
  pickQ(qm);
  addEventListener('resize', size);
  let old = null;
  try {
    old = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem(OLD));
  } catch (e) {}
  if (restore(d && d.clues ? d : old)) {
    setChapter(1);
    mode();
    if (G.next) chapterBreak();
    else toast('이어서 조사합니다');
  } else {
    setChapter(1);
    intro();
  }
  setInterval(() => G.on && !G.over && !busy() && save(), 8000);
  let last = performance.now();
  const loop = (t) => {
    if (window.__stop) return;
    const raw = (t - last) / 1000,
      dt = Math.min(0.05, raw);
    last = t;
    step(dt);
    post.render();
    ticking(raw < 1 ? raw : 0);
    if (raw < 1) tune(raw);
    requestAnimationFrame(loop);
  };
  step(0.016);
  post.render();
  $('load').style.opacity = 0;
  setTimeout(() => $('load').remove(), 700);
  requestAnimationFrame(loop);
}
window.village = {
  LORE,
  hear,
  loreBook,
  ch2,
  CH1,
  CHARGE,
  WHO,
  HOT,
  encode,
  decode,
  digits,
  report,
  tut,
  compare,
  intro,
  SK,
  begin4,
  storm,
  trial,
  rooms,
  begin3,
  ch3,
  get V() {
    return G.V;
  },
  set V(v) {
    G.V = v;
  },
  titleCard,
  SPOT,
  place,
  fx,
  cry,
  R2: () => R2,
  st,
  G,
  step,
  pick,
  goal,
  view,
  folk,
  PROPS,
  goTo,
  get me() {
    return me;
  },
  get CASE() {
    return CASE;
  },
  thief,
  reveal,
  gain,
  render: () => post.render(),
  info: R.info,
};
hot?.snapshot?.(store);
if (hot?.ready) hot.ready(start);
else start(hot?.data ?? {});
