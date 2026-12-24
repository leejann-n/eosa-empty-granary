/* ---------- 지도 ---------- */
const PLACE = [
  ['나루터', 5, 43],
  ['장터', -21, 29],
  ['방앗간', 26, 28],
  ['서당', -33, -3],
  ['암자', 13, -31],
  ['저수지', 38, 17],
  ['고개', 29.5, -3],
  ['움막', 37, -8.5],
  ['관아', -10, -4],
  ['곳간', 0.4, -9],
  ['주막', -5.2, 6.5],
  ['정자', -17.5, 6.8],
  ['논', 11, 10],
];
const MS = RAD + 7,
  ALLF = ['#c8402f', '#1f7a68'];
let base = null;
function bake() {
  const W = 720,
    c = document.createElement('canvas');
  c.width = c.height = W;
  const g = c.getContext('2d'),
    k = W / 2 / MS,
    X = (v) => (v + MS) * k;
  g.fillStyle = G.ch == 1 ? '#7fb4bf' : '#5fb9bc';
  g.fillRect(0, 0, W, W);
  g.save();
  g.beginPath();
  g.arc(W / 2, W / 2, RAD * k, 0, 7);
  g.clip();
  g.drawImage(gtex.image, X(-RAD), X(-RAD), RAD * 2 * k, RAD * 2 * k);
  g.fillStyle = G.ch == 1 ? '#f2f6fabb' : G.ch ? '#ffffff00' : '#e7b05a33';
  g.fillRect(0, 0, W, W);
  g.restore();
  g.fillStyle = '#4fa9a8';
  g.beginPath();
  g.ellipse(X(RS.x), X(RS.z), RS.a * k, RS.b * k, 0, 0, 7);
  g.fill();
  g.beginPath();
  g.ellipse(X(POND.x), X(POND.z), POND.a * k, POND.b * k, 0, 0, 7);
  g.fill();
  g.fillStyle = '#a9764a';
  g.fillRect(X(3.8), X(43.6), 2.5 * k, 8 * k);
  for (const b of blocks)
    if (b[3]) {
      g.fillStyle = G.ch == 1 ? '#8ea89a' : '#5c8a4c';
      g.beginPath();
      g.arc(X(b[0]), X(b[1]), 1.5 * b[3] * k, 0, 7);
      g.fill();
    }
  for (const b of BLD) {
    g.save();
    g.translate(X(b.x), X(b.z));
    g.rotate(-b.ry);
    g.fillStyle = '#0003';
    g.fillRect((-b.w / 2) * k - 2, (-b.d / 2) * k + 4, b.w * k + 6, b.d * k + 4);
    g.fillStyle = b.tile ? '#4a525c' : '#d3a850';
    g.fillRect((-b.w / 2) * k - 4, (-b.d / 2) * k - 4, b.w * k + 8, b.d * k + 8);
    g.fillStyle = '#fff5';
    g.fillRect((-b.w / 2) * k - 4, -2, b.w * k + 8, 4);
    g.restore();
  }
  base = c;
}
function draw(c, big) {
  const g = c.getContext('2d'),
    W = c.width,
    k = W / 2 / MS,
    X = (v) => (v + MS) * k,
    u = W / (big ? c.clientWidth || W : 150);
  g.save();
  g.clearRect(0, 0, W, W);
  g.drawImage(base, 0, 0, W, W);
  const dotm = (x, z, rr, col, ln = '#fff') => {
    g.beginPath();
    g.arc(X(x), X(z), rr * u, 0, 7);
    g.fillStyle = col;
    g.fill();
    g.lineWidth = 1.5 * u;
    g.strokeStyle = ln;
    g.stroke();
  };
  for (const f of folk) if (!f.gone) dotm(f.p.x, f.p.y, big ? 5 : 2.6, '#fffefa', '#1f7a68');
  for (const q of PROPS) if (open1(q) && !q.quiet && (q.id != 'store2' || has('track2'))) dotm(q.x, q.z, big ? 6.5 : 4, '#c8402f');
  if (me.to && !me.kb) {
    g.setLineDash([4 * u, 4 * u]);
    g.strokeStyle = '#fff';
    g.lineWidth = 2 * u;
    g.beginPath();
    g.moveTo(X(me.p.x), X(me.p.y));
    for (const q of me.path || []) g.lineTo(X(q[0]), X(q[1]));
    g.stroke();
    g.setLineDash([]);
  }
  g.save();
  g.translate(X(me.p.x), X(me.p.y));
  g.rotate(PI - me.dir);
  g.fillStyle = '#26332f';
  g.strokeStyle = '#fff';
  g.lineWidth = 2 * u;
  const s = (big ? 1.5 : 1.1) * u;
  g.beginPath();
  g.moveTo(0, -9 * s);
  g.lineTo(6 * s, 6 * s);
  g.lineTo(0, 3 * s);
  g.lineTo(-6 * s, 6 * s);
  g.closePath();
  g.stroke();
  g.fill();
  g.restore();
  if (big) {
    g.font = `${14 * u}px Jua,"Gowun Dodum",sans-serif`;
    g.textAlign = 'center';
    g.lineJoin = 'round';
    for (const [n, x, z] of PLACE) {
      g.lineWidth = 4 * u;
      g.strokeStyle = '#fffefa';
      g.strokeText(n, X(x), X(z) + 13 * u);
      g.fillStyle = '#26332f';
      g.fillText(n, X(x), X(z) + 13 * u);
    }
  }
  g.restore();
}
function mapSheet() {
  sheet(
    `<h2>고을 지도</h2><canvas id="bigmap" aria-label="고을 전체 지도"></canvas><p>지도를 누르면 그곳으로 걸어갑니다. 붉은 점은 살펴볼 곳입니다.</p><div class="ppl">${folk
      .filter((f) => !f.gone)
      .map((f) => `<button data-i="${f.i}">${f.o.n}</button>`)
      .join('')}</div><div class="row"><button class="btn go" id="ok">접기</button></div>`,
    (p) => {
      const c = p.querySelector('#bigmap');
      c.width = c.height = Math.round(c.clientWidth * Math.min(2, devicePixelRatio || 1));
      draw(c, 1);
      c.onclick = (e) => {
        const b = c.getBoundingClientRect(),
          x = ((e.clientX - b.left) / b.width) * 2 * MS - MS,
          z = ((e.clientY - b.top) / b.height) * 2 * MS - MS;
        shut();
        const q = PROPS.find((q) => open1(q) && !q.quiet && (q.id != 'store2' || has('track2')) && Math.hypot(q.x - x, q.z - z) < 3);
        if (q) goTo({ q });
        else {
          aim = null;
          me.to = [x, z];
          me.tt = 0;
        }
      };
      faces(p, (b) => {
        shut();
        goTo({ f: folk[+b.dataset.i] });
      });
      p.querySelector('#ok').onclick = shut;
    },
  );
}
const faces = (p, fn) =>
  p.querySelectorAll('.ppl button').forEach((b) => {
    const k = document.createElement('canvas');
    k.width = k.height = 144;
    k.className = 'pic';
    k.getContext('2d').drawImage(folk[+b.dataset.i].pic, 0, 0);
    b.prepend(k);
    b.onclick = () => fn(b);
  });
$('mini').onclick = () => busy() || mapSheet();
