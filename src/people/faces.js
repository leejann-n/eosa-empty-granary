/* ---------- 주민 ---------- */
/* ---------- 얼굴: 사람마다 눈, 눈썹, 입, 표식이 다르다 ----------
   ew eh 눈 크기, tl 눈꼬리(+면 올라감), sp 눈 사이, lid 눈꺼풀, bw2 눈썹 굵기, ba 눈썹 기울기, m 입 모양 */
const faceTex = (o, mood) =>
  tex(512, 512, (g) => {
    const F = { ew: 34, eh: 44, tl: 0, sp: 88, lid: 0, bt: 10, ba: 0, by: 0, m: 'soft', ...o.f },
      cx = 256,
      ey = 262,
      ink = o.eye || '#3a2419',
      line = (w, c, f) => {
        g.lineWidth = w;
        g.strokeStyle = c;
        g.beginPath();
        f();
        g.stroke();
      };
    g.lineCap = 'round';
    g.lineJoin = 'round';
    if (F.stub) {
      g.fillStyle = '#3a2a2255';
      for (let i = 0; i < 260; i++) {
        const a = PI * (0.06 + (0.88 * ((i * 37) % 100)) / 100),
          r = 96 + ((i * 53) % 60),
          x = cx + Math.cos(a) * r * 1.25,
          y = 318 + Math.sin(a) * r * 0.86;
        if (Math.abs(x - cx) < 44 && y < 404) continue;
        g.beginPath();
        g.arc(x, y, 2.3, 0, 7);
        g.fill();
      }
    }
    for (const s of [-1, 1]) {
      const cr = F.cheek || 52,
        gr = g.createRadialGradient(cx + s * 146, 350, 4, cx + s * 146, 350, cr);
      gr.addColorStop(0, o.blush || '#ff7f6ea0');
      gr.addColorStop(1, '#ff7f6e00');
      g.fillStyle = gr;
      g.fillRect(0, 230, 512, 240);
      const x = cx + s * F.sp;
      g.save();
      g.translate(x, ey);
      g.rotate(-s * F.tl);
      if (F.bag) line(5, '#7a4a3a66', () => g.arc(0, F.eh * 0.45, F.ew * 1.05, PI * 0.18, PI * 0.82));
      const shut = mood == 'blink' || mood == 'happy' || (F.cres && mood != 'sad');
      if (shut)
        line(11, ink, () =>
          mood == 'blink' ? g.arc(0, -8, F.ew * 0.9, PI * 0.14, PI * 0.86) : g.arc(0, 20, F.ew * 0.95, PI * 1.12, PI * 1.88),
        );
      else if (F.dot) {
        g.fillStyle = ink;
        g.beginPath();
        g.ellipse(0, 2, F.ew * 0.55, F.eh * 0.5, 0, 0, 7);
        g.fill();
        g.fillStyle = '#fff';
        g.beginPath();
        g.arc(-5, -6, 5.5, 0, 7);
        g.fill();
        line(8, ink, () => g.arc(0, 8, F.ew, PI * 1.2, PI * 1.8));
      } else {
        g.save();
        g.beginPath();
        g.ellipse(0, 0, F.ew, F.eh, 0, 0, 7);
        g.clip();
        g.fillStyle = '#fff';
        g.fillRect(-60, -60, 120, 120);
        const iw = Math.min(28, F.ew * 0.86),
          ih = Math.max(F.eh * 0.88, 24);
        g.fillStyle = ink;
        g.beginPath();
        g.ellipse(-s * 3, 2, iw, ih, 0, 0, 7);
        g.fill();
        const ig = g.createLinearGradient(0, -20, 0, 42);
        ig.addColorStop(0, '#0000');
        ig.addColorStop(1, o.iris || '#b9753f');
        g.fillStyle = ig;
        g.beginPath();
        g.ellipse(-s * 3, 4, iw * 0.8, ih * 0.82, 0, 0, 7);
        g.fill();
        g.fillStyle = '#17100c';
        g.beginPath();
        g.ellipse(-s * 3, 0, iw * 0.42, Math.min(17, ih * 0.45), 0, 0, 7);
        g.fill();
        g.fillStyle = '#fff';
        g.beginPath();
        g.ellipse(-11, -F.eh * 0.36, iw * 0.36, Math.min(13, F.eh * 0.3), 0, 0, 7);
        g.fill();
        g.beginPath();
        g.arc(11, F.eh * 0.44, 5, 0, 7);
        g.fill();
        if (F.lid) {
          g.fillStyle = o.lidc || '#d99b77';
          g.fillRect(-60, -60, 120, 60 - F.eh + F.eh * 2 * F.lid);
        }
        g.restore();
        const ly = -F.eh + F.eh * 2 * F.lid;
        F.lid
          ? line(9, ink, () => {
              g.moveTo(-F.ew - 3, ly + 5);
              g.quadraticCurveTo(0, ly - 5, F.ew + 3, ly + 3);
            })
          : line(8, ink, () => g.ellipse(0, 2, F.ew + 6, F.eh - 2, 0, PI * 1.13, PI * 1.87));
        if (o.lash)
          for (const q of [0, 1])
            line(6, ink, () => {
              g.moveTo(s * (F.ew - 4 + q * 5), -24 + q * 13);
              g.lineTo(s * (F.ew + 13 + q * 5), -36 + q * 17);
            });
      }
      if (F.fold) line(4, '#8a523e88', () => g.arc(0, 2, F.ew + 13, PI * 1.22, PI * 1.78));
      if (o.old || F.crow) {
        for (const q of [-1, 0, 1])
          line(4.5, '#a9674899', () => {
            g.moveTo(s * (F.ew + 14), q * 9 + 2);
            g.lineTo(s * (F.ew + 30), q * 17);
          });
      }
      g.restore();
      const bc = o.brow || F.bc || '#33231a',
        b = (mood == 'sad' ? 14 : 0) - F.ba,
        Y = ey - F.eh - 28 + F.by;
      line(F.bt, bc, () => {
        g.moveTo(x - s * (F.bl || 28), Y - b);
        g.quadraticCurveTo(x, Y - 14 + (F.flat ? 12 : 0), x + s * (F.bl || 30), Y + b);
      });
      if (F.bushy)
        for (let i = 0; i < 7; i++)
          line(7, bc, () => {
            const q = x + (i - 3) * 11;
            g.moveTo(q, Y - 4);
            g.lineTo(q + s * 9, Y - 18 - (i % 2) * 7);
          });
      if (o.freckle) {
        g.fillStyle = '#a8562f99';
        for (const [a, c] of [
          [-22, -10],
          [-4, 6],
          [14, -12],
          [26, 6],
          [2, -22],
        ]) {
          g.beginPath();
          g.arc(cx + s * 134 + a, 344 + c, 4.6, 0, 7);
          g.fill();
        }
      }
      if (F.gaunt)
        line(9, '#9c5f4a55', () => {
          g.moveTo(cx + s * 168, 330);
          g.quadraticCurveTo(cx + s * 118, 372, cx + s * 120, 424);
        });
      if (F.dimple) line(5, '#b8654f99', () => g.arc(cx + s * 62, 372, 11, s > 0 ? -PI * 0.45 : PI * 0.55, s > 0 ? PI * 0.45 : PI * 1.45));
      if (F.smileln || o.old)
        line(5, '#a9674877', () => {
          g.moveTo(cx + s * 58, 326);
          g.quadraticCurveTo(cx + s * 88, 352, cx + s * 78, 396);
        });
    }
    if (F.uni)
      line(F.bt * 0.8, o.brow || '#33231a', () => {
        g.moveTo(cx - 34, ey - F.eh - 24 + F.by);
        g.lineTo(cx + 34, ey - F.eh - 24 + F.by);
      });
    if (F.frown)
      for (const s of [-1, 1])
        line(5, '#9a5a4299', () => {
          g.moveTo(cx + s * 11, ey - 70);
          g.lineTo(cx + s * 8, ey - 40);
        });
    if (o.old || F.fore)
      for (const q of [0, 1])
        line(4.5, '#a9674877', () => {
          g.moveTo(cx - 62 + q * 8, ey - 108 - q * 20);
          g.quadraticCurveTo(cx, ey - 118 - q * 20, cx + 62 - q * 8, ey - 108 - q * 20);
        });
    if (F.mole) {
      g.fillStyle = '#4a2a20';
      for (const [a, b, r] of F.mole) {
        g.beginPath();
        g.arc(cx + a, b, r, 0, 7);
        g.fill();
      }
    }
    if (F.scar) {
      const [a, b, c, d] = F.scar;
      line(9, '#f3c3a6', () => {
        g.moveTo(cx + a, b);
        g.lineTo(cx + c, d);
      });
      line(4, '#a5523f', () => {
        g.moveTo(cx + a, b);
        g.lineTo(cx + c, d);
      });
      for (let i = 1; i < 4; i++)
        line(4, '#a5523f', () => {
          const x = cx + mix(a, c, i / 4),
            y = mix(b, d, i / 4);
          g.moveTo(x - 9, y + 4);
          g.lineTo(x + 9, y - 4);
        });
    }
    if (F.smudge) {
      g.fillStyle = '#fffdf4cc';
      for (const [a, b, w, h] of F.smudge) {
        g.beginPath();
        g.ellipse(cx + a, b, w, h, -0.4, 0, 7);
        g.fill();
      }
    }
    if (F.dirt) {
      g.fillStyle = '#7a553a55';
      for (const [a, b, w, h] of F.dirt) {
        g.beginPath();
        g.ellipse(cx + a, b, w, h, 0.4, 0, 7);
        g.fill();
      }
    }
    const my = F.my || 378,
      red = '#8c3a2c',
      lip = F.lip || (o.lash ? '#e0626a' : 0);
    if (mood == 'talk' || mood == 'happy') {
      const w = F.mw || 30;
      g.fillStyle = '#8c2f28';
      g.beginPath();
      g.moveTo(cx - w, my - 10);
      g.quadraticCurveTo(cx, my - 2, cx + w, my - 10);
      g.quadraticCurveTo(cx + w * 0.8, my + 30, cx, my + 30);
      g.quadraticCurveTo(cx - w * 0.8, my + 30, cx - w, my - 10);
      g.fill();
      g.fillStyle = '#f58d85';
      g.beginPath();
      g.ellipse(cx, my + 20, w * 0.5, 9, 0, 0, 7);
      g.fill();
      g.fillStyle = '#fff';
      g.fillRect(cx - w * 0.55, my - 7, w * 1.1, 8);
      if (F.gap) {
        g.fillStyle = '#8c2f28';
        g.fillRect(cx - 2, my - 8, 11, 10);
      }
      if (F.gold) {
        g.fillStyle = '#f2c14b';
        g.fillRect(cx + 6, my - 7, 9, 8);
      }
      if (lip)
        line(6, lip, () => {
          g.moveTo(cx - w, my - 10);
          g.quadraticCurveTo(cx, my - 3, cx + w, my - 10);
        });
    } else if (mood == 'sad') line(8, red, () => g.arc(cx, my + 18, 24, PI * 1.2, PI * 1.8));
    else if (F.m == 'grin') {
      g.fillStyle = '#fff';
      g.beginPath();
      g.moveTo(cx - 40, my - 12);
      g.quadraticCurveTo(cx, my, cx + 40, my - 12);
      g.quadraticCurveTo(cx, my + 30, cx - 40, my - 12);
      g.fill();
      line(7, red, () => {
        g.moveTo(cx - 42, my - 13);
        g.quadraticCurveTo(cx, my, cx + 42, my - 13);
        g.quadraticCurveTo(cx, my + 32, cx - 42, my - 13);
      });
      if (F.gold) {
        g.fillStyle = '#f2c14b';
        g.fillRect(cx + 8, my - 4, 11, 12);
      }
      if (F.gap) {
        g.fillStyle = '#8c2f28';
        g.fillRect(cx - 4, my - 5, 12, 14);
      }
    } else if (F.m == 'smirk')
      line(8, red, () => {
        g.moveTo(cx - 24, my + 2);
        g.quadraticCurveTo(cx + 6, my + 8, cx + 32, my - 12);
      });
    else if (F.m == 'flat')
      line(8, red, () => {
        g.moveTo(cx - 24, my);
        g.lineTo(cx + 24, my);
      });
    else if (F.m == 'down') line(9, red, () => g.arc(cx, my + 26, 34, PI * 1.25, PI * 1.75));
    else if (F.m == 'thick') {
      g.fillStyle = '#c9645a';
      g.beginPath();
      g.ellipse(cx, my - 3, 30, 8, 0, 0, 7);
      g.fill();
      g.beginPath();
      g.ellipse(cx, my + 8, 26, 9, 0, 0, 7);
      g.fill();
      line(5, red, () => {
        g.moveTo(cx - 28, my);
        g.quadraticCurveTo(cx, my + 8, cx + 28, my - 3);
      });
    } else if (F.m == 'tiny') line(8, red, () => g.arc(cx, my - 12, 13, PI * 0.15, PI * 0.85));
    else line(8, red, () => g.arc(cx, my - 18, F.mw || 26, PI * 0.2, PI * 0.8));
    if (lip && !['talk', 'happy', 'sad'].includes(mood) && F.m != 'grin') {
      g.fillStyle = lip;
      g.beginPath();
      g.ellipse(cx, my + 4, 14, 6, 0, 0, 7);
      g.fill();
    }
  });
