/* ==================== 첫 화면과 첫 3분 ==================== */
const seenTut = () => {
  try {
    return localStorage.getItem('eosa-tut');
  } catch (e) {
    return 1;
  }
};
function intro() {
  let last = null,
    fin = null;
  try {
    last = JSON.parse(localStorage.getItem('eosa-last')) || (JSON.parse(localStorage.getItem(KEY)) || {}).V;
    fin = localStorage.getItem('eosa-final');
  } catch (e) {}
  if (G.V && !G.on) last = last || G.V;
  G.title = 1;
  view.dist = 46;
  view.pitch = 0.5;
  goal.dist = 38;
  goal.pitch = 0.4;
  const e = $('title');
  e.hidden = false;
  e.querySelector('div').innerHTML =
    `<button class="btn go" id="go0">이야기를 시작한다</button>${last ? `<button class="btn" id="c3">지난 판결 그대로 ${last.E ? '여름' : '봄'}으로</button>` : ''}<button class="btn" id="cx">계절 고르기</button><button class="btn" id="cmp0">판결 견주기</button>`;
  const off = () => {
    e.hidden = true;
    G.title = 0;
  };
  $('go0').onclick = async () => {
    off();
    G.V = null;
    G.on = true;
    mode();
    save();
    log('start');
    await titleCard('가을', '빈 곳간');
    chime();
    hear('ch', 0);
    seenTut() ? letter() : tut(1);
  };
  $('cx').onclick = () => {
    off();
    pickPast();
  };
  $('cmp0').onclick = () => compare(fin);
  if (last)
    $('c3').onclick = () => {
      off();
      if (last.E) {
        G.V = last;
        begin4();
      } else if (last.J) {
        G.V = last;
        begin3();
      } else pastWinter(last);
    };
  mode();
}
const letter = () =>
  choose(
    '봉서',
    '<p class="ltr">흉년이 든 고을의 곳간에서 <b>쌀 서른 석</b>이 사라졌다. 신분을 숨기고, 사흘 안에 빼돌린 자를 찾으라.</p>',
    ['품에 넣는다'],
  );
const guide = (() => {
  const t = tex(128, 128, (g) => {
      g.fillStyle = '#c8281a';
      g.strokeStyle = '#fffefa';
      g.lineWidth = 22;
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(64, 112);
      g.lineTo(20, 54);
      g.lineTo(46, 54);
      g.lineTo(46, 16);
      g.lineTo(82, 16);
      g.lineTo(82, 54);
      g.lineTo(108, 54);
      g.closePath();
      g.stroke();
      g.fill();
    }),
    s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false }));
  s.visible = false;
  s.renderOrder = 9;
  S.add(s);
  return s;
})();
const TIP = {
  1: ['땅을 눌러 화살표 쪽으로 걸어 보세요.', '땅을 누르거나 방향키로, 화살표 쪽으로 걸어 보세요.'],
  2: ['뱃사공 덕배를 눌러 말을 걸어 보세요.'],
  3: ['작은 지도를 눌러 곳간으로 가 보세요. 지도의 붉은 점이 살펴볼 곳입니다.'],
  4: ['느낌표가 뜬 자물쇠를 눌러 살펴보세요.'],
  5: ['단서를 얻었습니다. 수첩에서 언제든 다시 볼 수 있습니다.'],
  6: ['집을 누르면 방 안을 뒤질 수 있습니다. 가까운 집을 눌러 보세요.'],
  show: ['앞서 들은 말과 어긋납니다. 봉선에게 가서 단서를 보여 보세요.'],
  load: ['장부의 숫자가 이상합니다. 장부를 다시 살펴보세요.'],
};
function tip(k) {
  const e = $('tip');
  if (!k) {
    e.hidden = true;
    return;
  }
  const a = TIP[k];
  $('tipt').textContent = a[a.length > 1 && matchMedia('(hover:hover)').matches ? 1 : 0];
  e.hidden = false;
  $('skip').textContent = typeof k == 'number' && k < 5 ? '건너뛰기' : '알겠습니다';
}
function tut(n) {
  G.tut = n;
  const d = folk[10];
  if (n == 1) {
    d.p.set(3.4, 40.6);
    d.dir = 0.4;
    d.to = null;
    d.wait = 1e9;
    me.p.set(5, 49);
  }
  if (n == 3) {
    d.wait = 1;
    d.home = null;
  }
  tip(n);
  $('mini').classList.toggle('pulse', n == 3);
  $('note').classList.toggle('pulse', n == 5);
  if (n >= 5) {
    try {
      localStorage.setItem('eosa-tut', '1');
    } catch (e) {}
  }
}
const endTut = () => {
  folk[10].wait = 1;
  G.tut = 0;
  tip();
  guide.visible = false;
  $('mini').classList.remove('pulse');
  $('note').classList.remove('pulse');
  try {
    localStorage.setItem('eosa-tut', '1');
  } catch (e) {}
};
$('skip').onclick = async () => {
  if (G.tut == 6 || !G.tut) {
    endTut();
    return;
  }
  if (G.tut == 5) {
    tut(6);
    return;
  }
  const early = G.tut < 3;
  endTut();
  if (early && !busy()) await letter();
};
async function tutTalk() {
  const f = folk[10];
  me.to = null;
  me.dir = Math.atan2(f.p.x - me.p.x, f.p.y - me.p.y);
  tip();
  f.hi = 1.2;
  pick(10);
  G.cut = 1;
  await sayP(10, ['거기 나그네, 발밑 조심하시오. 널빤지가 삐걱거린다오.', '이 흉년에 우리 고을까지 무슨 일이오?']);
  const r = await new Promise((res) =>
    $('ask').replaceChildren(
      ...['발길 닿는 대로 다니는 나그네요.', '먼 친척을 찾아왔소.', '배가 고파 왔소.'].map((t, i) => btn(t, () => res(i))),
    ),
  );
  await sayP(10, [
    [
      '그럼 잘못 닿으셨구려. 요즘 여긴 웃는 사람이 없소.',
      '친척이 아직 있으면 다행이오. 떠난 집이 많아서.',
      '하하, 그럼 더 배고파질 거요. 솔직해서 좋구먼.',
    ][r],
    '관아 곳간에서 쌀 서른 석이 감쪽같이 사라졌소. 사또는 쥐가 먹었다는데, 믿는 사람은 아무도 없지.',
    '큰 나무 앞에 있는 게 그 곳간이오. 구경은 해도 되는데, 너무 캐묻지는 마시오. 다들 예민하니까.',
  ]);
  pick(-1);
  G.cut = 0;
  G.asked.tut = 1;
  await choose(
    '배에서 내리며 봉서를 펼친다',
    '<p class="ltr">그 고을의 곳간에서 <b>쌀 서른 석</b>이 사라졌다. 신분을 숨기고, 사흘 안에 빼돌린 자를 찾으라.</p><p>당신은 <b>암행어사</b>입니다. 품에는 마패와, 됫박을 재는 놋쇠 자 유척이 있습니다.</p>',
    ['품에 다시 넣는다'],
  );
  save();
  tut(3);
}
function tutStep() {
  if (!G.tut && !G.once) return;
  const T0 = U.uT.value,
    b = busy();
  $('tip').classList.toggle('away', !!b);
  let p = null;
  if (G.tut == 1) {
    p = [4.6, 1.5, 42.6];
    if (Math.hypot(me.p.x - 4.6, me.p.y - 42.6) < 2.2) tut(2);
  } else if (G.tut == 2) p = [folk[10].p.x, 3.7, folk[10].p.y];
  else if (G.tut == 3 && Math.hypot(me.p.x - 0.4, me.p.y + 9) < 7) tut(4);
  else if ((G.tut == 3 || G.tut == 4) && has('lock') && !b) tut(5);
  if (G.tut < 3 && G.tut) {
    folk[10].to = null;
    folk[10].wait = 1e9;
  }
  guide.visible = !!p && !b;
  if (p) {
    guide.position.set(p[0], p[1] + 0.35 + 0.22 * Math.sin(T0 * 4), p[2]);
    guide.scale.setScalar(1.7);
  }
}
/* 막히기 쉬운 두 곳에서 한 번씩만 거든다 */
function nudge(c) {
  if (G.ch || G.tut) return;
  const k =
    (c == 'norice' && has('rice') && !has('porch')) || (c == 'rice' && has('norice') && !has('porch'))
      ? 'show'
      : (c == 'load' && has('ledger') && !has('forge')) || (c == 'ledger' && has('load'))
        ? 'load'
        : 0;
  if (k) {
    G.once = 1;
    setTimeout(() => tip(k), 1500);
  }
}
