/* ==================== 플레이 기록: 이 기기에만 남는다 ==================== */
let LG = [];
try {
  LG = JSON.parse(localStorage.getItem('eosa-log')) || [];
} catch (e) {}
let live0 = 0,
  act = 0;
const log = (k, v) => {
  if (k == 'start') {
    LG = [];
    live0 = 0;
  }
  LG.push([Math.round(live0), G.ch, k, v || '']);
  if (LG.length > 400) LG.shift();
  try {
    localStorage.setItem('eosa-log', JSON.stringify(LG));
  } catch (e) {}
};
for (const n of ['pointerdown', 'keydown']) addEventListener(n, () => (act = performance.now()));
const ticking = (raw) => {
  if (G.on && !document.hidden && performance.now() - act < 90000) live0 += raw;
};
if (LG.length) live0 = LG[LG.length - 1][0];
function report() {
  const S0 = ['가을', '겨울', '봄', '여름'],
    m = (s) => (s >= 60 ? `${Math.floor(s / 60)}분 ${s % 60}초` : s + '초'),
    o = ['암행어사 플레이 기록'];
  if (!LG.length) return o[0] + '\n아직 기록이 없습니다.';
  for (let c = 0; c < 4; c++) {
    const E = LG.filter((e) => e[1] == c);
    if (!E.length) continue;
    const cl = E.filter((e) => e[2] == 'clue'),
      t = E[E.length - 1][0] - E[0][0];
    o.push(
      `\n[${S0[c]}] ${m(t)}, 단서 ${cl.length}개, 대화 ${E.filter((e) => e[2] == 'talk').length}번, 방 ${E.filter((e) => e[2] == 'room').length}번`,
    );
    let g = 0,
      a = '';
    for (let i = 1; i < cl.length; i++)
      if (cl[i][0] - cl[i - 1][0] > g) {
        g = cl[i][0] - cl[i - 1][0];
        a = `${cl[i - 1][3]} 다음, ${cl[i][3]}까지`;
      }
    if (g) o.push(`가장 오래 막힌 곳: ${a} (${m(g)})`);
    E.filter((e) => e[2] == 'verdict').forEach((e) => o.push('판결: ' + e[3]));
  }
  o.push(`\n멈춘 시점: ${S0[G.ch]} ${ND[G.day - 1] || ''}, 모두 ${m(Math.round(live0))}`);
  return o.join('\n');
}
