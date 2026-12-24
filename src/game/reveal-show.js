/* ==================== 출두 연출 ==================== */
const guards = [0, 1, 2, 3].map((i) => {
  const g = extra({
    top: '#2b2f3a',
    git: '#fff',
    pants: '#f1ead8',
    tie: '#2b2f3a',
    vest: '#c8402f',
    belt: '#f2c14b',
    hat: 'guard',
    style: 'up',
    club: 1,
    stern: 1,
    beard: i % 2 ? '#2b1f1c' : 0,
    shoe: '#2b2b33',
    skin: ['#efbd94', '#ffd9b8', '#e0a679', '#f3c8a2'][i],
    speed: 6,
    size: 1.05,
    spots: [],
  });
  g.gone = 1;
  g.i = 70 + i;
  return g;
});
$('shout').innerHTML = ['암행어사', '출두요!']
  .map((w, k) => `<p class="l${k}">${[...w].map((c) => `<span>${c}</span>`).join('')}</p>`)
  .join('');
const FX = [...Array(130)].map((_, i) => ({
    a: i * 2.399,
    v: 0.35 + ((i * 37) % 100) / 90,
    s: 1.5 + ((i * 13) % 5),
    d: ((i * 7) % 10) / 22,
  })),
  BR = [...Array(74)].map((_, i) => ({ y: i / 73 - 0.5, l: ((i * 53) % 100) / 100, w: ((i * 31) % 100) / 100, o: ((i * 17) % 100) / 100 }));
function fx(t) {
  const c = $('fx'),
    W = (c.width = innerWidth),
    H = (c.height = innerHeight),
    g = c.getContext('2d'),
    cx = W / 2,
    cy = H / 2,
    D = Math.hypot(W, H) / 2,
    b = t - 1.4;
  if (b < 0) {
    g.fillStyle = '#120b09';
    g.fillRect(0, 0, W, H);
    const p = cl(t / 1),
      q = g.createRadialGradient(cx, cy, 0, cx, cy, D * (0.3 + 0.5 * p));
    q.addColorStop(0, `rgba(255,190,80,${0.6 * p})`);
    q.addColorStop(0.35, `rgba(200,90,30,${0.3 * p})`);
    q.addColorStop(1, 'rgba(20,10,8,0)');
    g.fillStyle = q;
    g.fillRect(0, 0, W, H);
    g.save();
    g.translate(cx, cy);
    g.rotate(t * 0.35);
    for (let i = 0; i < 14; i++) {
      g.rotate(PI / 7);
      g.fillStyle = `rgba(255,214,130,${0.11 * p})`;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(D, -D * 0.05);
      g.lineTo(D, D * 0.05);
      g.fill();
    }
    g.restore();
    for (const s of FX) {
      const y = (s.v * 1.7 + t * s.v * 0.35) % 1;
      g.fillStyle = `rgba(255,214,130,${0.75 * p * (1 - y)})`;
      g.beginPath();
      g.arc(cx + Math.sin(s.a * 3 + t) * W * 0.34 * s.v, H * (1 - y), s.s * 0.6, 0, 7);
      g.fill();
    }
    g.fillStyle = '#000';
    const h = H * 0.1 * cl(t * 3);
    g.fillRect(0, 0, W, h);
    g.fillRect(0, H - h, W, h);
    return;
  }
  g.fillStyle = '#b3261b';
  g.fillRect(0, 0, W, H);
  g.save();
  g.translate(cx, cy);
  g.rotate(b * 0.12);
  for (let i = 0; i < 18; i++) {
    g.rotate(PI / 9);
    g.fillStyle = '#8f1a13';
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(D * 1.1, -D * 0.09);
    g.lineTo(D * 1.1, D * 0.09);
    g.fill();
  }
  g.restore();
  const v = g.createRadialGradient(cx, cy, D * 0.25, cx, cy, D);
  v.addColorStop(0, 'rgba(255,120,50,.35)');
  v.addColorStop(1, 'rgba(40,0,0,.6)');
  g.fillStyle = v;
  g.fillRect(0, 0, W, H);
  /* 먹 붓질: 갈라진 붓털을 한 올씩 */
  const p = 1 - (1 - cl(b / 0.34)) ** 3,
    bh = Math.min(H * 0.5, W * 0.62);
  g.save();
  g.translate(cx, cy + H * 0.06);
  g.rotate(-0.07);
  g.lineCap = 'round';
  for (const r of BR) {
    const x0 = -W * (0.5 + 0.07 * r.l),
      x1 = W * (0.5 + 0.09 * r.w),
      x = mix(x0, x1, p * (0.88 + 0.12 * r.o)),
      y = r.y * bh;
    g.strokeStyle = '#160e0c';
    g.lineWidth = (bh / 74) * (1.1 + r.w * 1.1);
    g.globalAlpha = Math.abs(r.y) > 0.4 ? 0.75 : 1;
    g.beginPath();
    g.moveTo(x0, y + Math.sin(r.l * 9) * 5);
    g.quadraticCurveTo(0, y - bh * 0.07, x, y + Math.sin(r.w * 9) * 6);
    g.stroke();
  }
  g.globalAlpha = 1;
  for (let i = 0; i < 26; i++) {
    const s = FX[i],
      r = bh * (0.55 + 0.22 * s.v) * cl(b * 5);
    g.fillStyle = '#160e0c';
    g.beginPath();
    g.ellipse(Math.cos(s.a) * r * 1.7, Math.sin(s.a) * r, s.s * 2.3, s.s * 1.7, s.a, 0, 7);
    g.fill();
  }
  g.restore();
  for (const h of [0, 0.15, 0.3, 0.45, 0.72, 0.88, 1.04]) {
    const q = (b - h) / 0.42;
    if (q > 0 && q < 1) {
      g.strokeStyle = `rgba(255,240,205,${0.75 * (1 - q)})`;
      g.lineWidth = 16 * (1 - q);
      g.beginPath();
      g.arc(cx, cy, D * (0.15 + 0.85 * q), 0, 7);
      g.stroke();
    }
  }
  for (const s of FX) {
    const q = b - s.d - 0.7;
    if (q <= 0) continue;
    const r = D * s.v * (1 - Math.exp(-2.4 * q)),
      al = cl(1.7 - q);
    g.save();
    g.translate(cx + Math.cos(s.a) * r, cy + Math.sin(s.a) * r + 130 * q * q);
    g.rotate(s.a + q * 7);
    g.fillStyle = `rgba(${s.s > 4 ? '255,240,190' : '242,185,60'},${al})`;
    g.fillRect(-s.s * 1.6, -s.s * 0.7, s.s * 3.2, s.s * 1.4);
    g.restore();
  }
  g.strokeStyle = 'rgba(255,235,200,.4)';
  for (let i = 0; i < 44; i++) {
    const a = i * 2.399 + Math.floor(b * 18),
      r = D * (0.72 + (0.2 * ((i * 7) % 10)) / 10);
    g.lineWidth = 1 + (i % 4);
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    g.lineTo(cx + Math.cos(a) * D * 1.1, cy + Math.sin(a) * D * 1.1);
    g.stroke();
  }
  if (b < 0.16) {
    g.fillStyle = `rgba(255,250,235,${1 - b / 0.16})`;
    g.fillRect(0, 0, W, H);
  }
}
function cry(ready) {
  return new Promise((done) => {
    const el = $('cry');
    el.className = 'on';
    drum(0);
    drum(0.62);
    tone(98, 0, 1.4, 0.12, 'sine');
    for (let i = 0; i < 4; i++) tone(784 + i * 196, 1 + i * 0.05, 0.5, 0.05);
    const hit = [0, 0.15, 0.3, 0.45, 0.72, 0.88, 1.04];
    hit.forEach((h, i) => {
      drum(1.4 + h);
      tone(70, 1.4 + h, 0.35, 0.5, 'sine');
    });
    tone(196, 2.5, 1.6, 0.16);
    tone(294, 2.5, 1.6, 0.12);
    let r = 0,
      b = 0;
    const t0 = performance.now(),
      run = () => {
        const t = (performance.now() - t0) / 1000;
        if (calm && t < 2) fx(2.9);
        else fx(t);
        if ((t > 1.4 || calm) && !b) {
          b = 1;
          el.classList.add('boom');
          ready();
        }
        if (t > 3.75 && !r) {
          r = 1;
          el.classList.add('open');
        }
        if (t > 4.25) {
          el.className = '';
          done();
        } else requestAnimationFrame(run);
      };
    run();
  });
}
