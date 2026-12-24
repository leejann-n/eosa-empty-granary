/* ---------- 주인공과 그림자 ---------- */
const extra = (o) => {
  const f = makeFolk(o);
  f.i = 50;
  f.p = new T.Vector2(0, 0);
  f.wait = 9;
  f.ph = 0;
  f.dir = 0;
  f.hi = 0;
  f.blink = 2;
  f.me = 1;
  return f;
};
const rags = {
  n: '나',
  f: { ew: 33, eh: 38, bt: 12, ba: 4, fold: 1 },
  coat: 1,
  top: '#c9b48e',
  git: '#a98f63',
  belt: '#6f5a3c',
  hat: 'gat',
  style: 'up',
  shoe: '#b48c42',
  size: 1,
  speed: 4.7,
  spots: [],
};
let me = extra(rags);
me.p.set(5, 46);
me.dir = PI;
me.i = 60;
const robe = extra({ ...rags, top: '#23407c', git: '#fff', belt: '#d6402f', bead: '#f2c14b', motif: '#4a6db5', wide: 1, shoe: '#1b1a20' });
robe.gone = 1;
robe.i = 61;
const thief = extra({
  coat: 1,
  top: '#4b4a52',
  git: '#3a3940',
  belt: '#2d2c33',
  hat: 'straw',
  style: 'up',
  hair: '#33323a',
  cane: 1,
  sack: 1,
  skin: '#c99f80',
  shoe: '#2b2b33',
  speed: 1.25,
  spots: [],
});
thief.gone = 1;
thief.i = 62;

/* ---------- 진행 상태 ---------- */
let CASE = CH1;
const G = { ch: 0, V: null, day: 1, clues: [], asked: {}, flag: {}, on: false, over: false };
const KEY = 'eosa-granary-2',
  OLD = 'eosa-granary-1';
const store = () => ({
  ch: G.ch,
  V: G.V,
  day: G.day,
  h: st.h,
  clues: G.clues,
  asked: G.asked,
  flag: G.flag,
  on: G.on && (!G.over || (!!G.V && !G.end)),
  over: G.over,
});
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(store()));
  } catch (e) {}
};
const restore = (d) => {
  if (!d || !d.on || !Array.isArray(d.clues)) return false;
  G.ch = d.ch || 0;
  G.V = d.V || null;
  if (d.over && G.V) {
    G.next = 1;
  }
  CASE = G.ch == 3 ? ch4(G.V) : G.ch == 2 ? ch3(G.V) : G.ch ? ch2(G.V) : CH1;
  G.day = d.day;
  st.h = d.h;
  G.clues = d.clues.filter((c) => CASE.clue[c]);
  G.asked = d.asked || {};
  G.flag = d.flag || {};
  G.on = true;
  return true;
};
const has = (c) => G.clues.includes(c),
  busy = () => !G.on || !$('talk').hidden || !$('sheet').hidden || G.cut;
let aim = null,
  tq = 0;
const ping = (x, z) => {
    mark.position.set(x, 0.05, z);
    mark.userData.t = 1;
  },
  goTo = (t) => {
    aim = t;
    me.tt = 0;
  };

/* ---------- 소리 ---------- */
