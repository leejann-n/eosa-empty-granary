/* ---------- 3장: 공청 ---------- */
Object.assign(EXAM, {
  water3: () =>
    drag(
      '뱃전의 금',
      '뱃전에는 짐을 실었을 때 물이 닿는 높이가 새겨져 있습니다. 겨울에 언 자국까지 등불을 내려 봅시다.',
      `<svg viewBox="0 0 420 200" style="width:100%"><path d="M40 20H390L350 170Q210 196 90 170Z" fill="#a56a3e"/><path d="M48 52H382M58 88H373M70 126H362" stroke="#7a4a28" stroke-width="3"/><path d="M150 62H280" stroke="#fff3d6" stroke-width="5"/><text x="290" y="68" font-size="17" fill="#fff3d6">쉰 석</text><path d="M66 104Q140 98 210 105T366 102L362 116Q280 110 210 117T70 116Z" fill="#dcebf2" opacity=".9"/><g id="lamp"><circle cx="120" cy="36" r="34" fill="#ffd98a" opacity=".45"/><circle cx="120" cy="36" r="13" fill="#d6402f"/></g></svg>`,
      '등불을 내리기',
      '하얗게 언 자국은 쉰 석 금보다 한 뼘 아래에 있습니다. 배는 쉰 석을 실은 적이 없습니다.',
      'water3',
      (p, y) => p.querySelector('#lamp').setAttribute('transform', `translate(0 ${y * 0.62})`),
    ),
  sack3: () =>
    drag(
      '구휼미 빈 자루',
      '“반 석, 다섯 칸”이라고 찍힌 자루입니다. 유척을 세워 두고 곡식을 부어 봅시다.',
      `<svg viewBox="0 0 420 220" style="width:100%"><defs><clipPath id="sk"><path d="M130 40Q210 28 290 40Q306 120 288 190H132Q114 120 130 40Z"/></clipPath></defs><path d="M130 40Q210 28 290 40Q306 120 288 190H132Q114 120 130 40Z" fill="#dcc08a"/><g clip-path="url(#sk)"><rect id="fill" x="110" y="190" width="200" height="190" fill="#fff8e6"/></g><path d="M130 40Q210 28 290 40Q306 120 288 190H132Q114 120 130 40Z" fill="none" stroke="#a98a52" stroke-width="5"/><path d="M330 8h26v182h-26z" fill="#e8c25a" stroke="#8f6420" stroke-width="2"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M330 ${190 - i * 36}h26" stroke="#6b4614" stroke-width="2.500"/><text x="364" y="${196 - i * 36}" font-size="15" fill="#6b4614">${i || ''}</text>`).join('')}</svg>`,
      '곡식 붓기',
      '네 칸에서 자루가 가득 찼습니다. 바닥을 접어 꿰맨 자루입니다. 자루마다 다섯에 하나가 빕니다. 귀퉁이가 떨어진 도장이 찍혀 있습니다.',
      'sack3',
      (p, y) => p.querySelector('#fill').setAttribute('y', 190 - y * 1.23),
    ),
  mold3: () =>
    look(
      '궤짝 속의 나무 본',
      '<p>됫박 바닥을 덧대는 데 쓰는 나무 본입니다. 뒷면에 “다섯에 하나”라고 새겨져 있습니다.</p><p>여러 고을의 이름과 함께 도장이 찍혀 있습니다.</p>',
      'mold3',
      'seal-n',
    ),
  shop3: () => look('변 행수 상단의 깃발', '<p>포목전 앞에 새로 건 깃발입니다. 먹 냄새가 날 만큼 새것입니다.</p>', 'shop3', 'seal-w'),
  wall3: () =>
    look(
      '암자의 벽',
      '<p>숯으로 적은 글씨가 그대로 남아 있습니다. 집 이름, 식구 수, 받은 자루 수. 마지막 줄까지 더하면 꼭 백 자루입니다.</p><p>어사의 이름은 어디에도 없습니다.</p>',
      'wall3',
    ),
});
prop('water3', '배의 얼음 금', 5.6, 45.4, 1.8);
prop('sack3', '구휼미 빈 자루', 28.8, 26.2, 1.5);
prop('mold3', '궤짝 속의 본', 3, -8.9, 1.9);
prop('shop3', '변 행수의 깃발', -21.2, 25.2, 2.6);
prop('wall3', '암자의 벽', 15.6, -33.2, 2.4);
const NAMES = ['유배', '가르치며 갚게 함', '죄를 덮음', '찾지 못함', '스스로 자복'];
function stage(front) {
  st.h = 10;
  thief.gone = 1;
  run = 3;
  aim = null;
  me.p.set(1.8, 6.8);
  me.dir = PI;
  me.to = null;
  view.x = 0;
  view.z = 3;
  let n = 0;
  const R0 = folk.filter((f) => !f.away && !front.includes(f.i)),
    m = Math.max(1, R0.length - 1);
  folk.forEach((f) => {
    if (f.away) return;
    f.gone = 0;
    f.to = null;
    f.wait = 1e9;
    const w = front.indexOf(f.i);
    if (w >= 0) f.p.set(-0.6 - w * 2.1, 4.5 - w * 0.2);
    else {
      const a = PI * (1.02 + (0.96 * n++) / m);
      f.p.set(Math.cos(a) * 6.3, 1 + Math.sin(a) * 4.8);
    }
    f.dir = Math.atan2(1 - f.p.x, 7 - f.p.y);
  });
}
const speakAs3 = async (i, l) => {
  pick(i);
  goal.yaw = 0.12;
  goal.dist = innerWidth < 760 ? 16 : 12.5;
  await sayP(i, l);
  pick(-1);
};
/* 증거를 내밀거나 인정한다 */
const answer = (h, q, trust, admit = true) =>
  new Promise((res) =>
    sheet(
      `<h2>${h}</h2><p class="chg">${q}</p><p>감찰의 믿음 <span class="tr">${[0, 1, 2].map((i) => `<i class="${i < trust ? 'y' : ''}"></i>`).join('')}</span></p><div class="cl">${G.clues.map((c) => card(c, 'button')).join('')}</div>${admit ? '<div class="row"><button class="btn" id="adm">내 잘못을 인정한다</button></div>' : '<div class="row"><button class="btn" id="adm">내밀 증거가 없다</button></div>'}`,
      (p) => {
        p.querySelector('#adm').onclick = () => {
          shut();
          res('admit');
        };
        p.querySelectorAll('[data-c]').forEach(
          (b) =>
            (b.onclick = () => {
              shut();
              res(b.dataset.c);
            }),
        );
      },
    ),
  );
async function trial() {
  G.cut = 1;
  shut();
  const V = G.V,
    Q = CHARGE(V);
  let tr = 3,
    adm = 0;
  stage([15, 16]);
  drum(0);
  drum(0.5);
  await speakAs3(15, ['공청을 열겠소. 고발은 셋이오. 증거를 내밀거나, 잘못이면 인정하시오.']);
  await speakAs3(16, ['저는 그저 구경 온 장사꾼입니다. 허허.']);
  for (const c of Q) {
    for (let t = 0; t < 2; t++) {
      const a = await answer(c.h, c.q, tr);
      if (c.ok.includes(a)) {
        if (a == 'admit') adm++;
        chime();
        folk.forEach((f) => (f.smile = 2.5));
        await speakAs3(15, [
          a == 'admit'
            ? '인정하겠다는 말이오? ' +
              (c.good.startsWith('변명') ? c.good : '잘못을 아는 관리는 드물지. 이 일로 고을이 치른 값을 잊지 마시오.')
            : c.good,
        ]);
        break;
      }
      tr--;
      tone(110, 0, 0.6, 0.2);
      if (tr <= 0) break;
      await speakAs3(t ? 15 : 16, [
        a == 'admit'
          ? t
            ? '정말 그대의 짓이란 말이오? 믿기 어렵지만 적어 두겠소.'
            : '보십시오! 스스로 인정하지 않습니까!'
          : t
            ? '그 증거로는 답이 되지 않소. 다음으로 넘어가겠소.'
            : '그게 이 고발과 무슨 상관입니까, 나리?',
      ]);
    }
    if (tr <= 0) break;
  }
  let caught = false,
    k = null;
  if (tr > 0) {
    await speakAs3(15, ['고발은 다 들었소. 이제 내가 묻고 싶은 것이 하나 남았소.', '이름 없는 이 고발장은 대체 누가 보냈소?']);
    for (let t = 0; t < 2 && !caught; t++) {
      const a = await answer('마지막 물음', '고발장에 찍힌 도장의 주인을 밝힐 증거를 내미시오.', tr, false);
      if (a == 'bill3') caught = true;
      else if (a == 'admit') break;
      else {
        await speakAs3(16, [
          {
            sack3: '자루에 찍힌 도장이 고발장과 같다고요? 그래서 그게 누구 것이랍니까?',
            mold3: '같은 도장이면 뭐 합니까. 주인 이름이 없지 않습니까?',
            shop3: '그건 제 도장이 맞습니다. 보십시오, 아주 멀쩡하지요?',
            writ: '고발장은 고발장이지요. 이름이 어디 있습니까?',
          }[a] || '그것이 도장과 무슨 상관입니까?',
        ]);
        if (!t) await speakAs3(15, ['도장은 같으나 이름이 없군. 이름과 도장이 함께 있는 종이는 없소?']);
      }
    }
  }
  if (caught) {
    await speakAs3(16, ['그, 그 영수증이 왜 아직도...', '깨진 도장이 나 하나란 법이 있소? 나는 이 고을에 처음이라니까!']);
    await speakAs3(15, [
      '작년 봄에 솜을 판 사람이 처음이라고.',
      '구휼미 자루, 됫박의 본, 고발장, 이 영수증까지 귀퉁이가 똑같이 깨졌소.',
      '어사, 맡아 둔 것을 돌려주겠소. 다음 말은 그대가 하시오.',
    ]);
    await cry(() => {
      me.gone = 1;
      me.root.visible = false;
      const q = me.p.clone();
      me = robe;
      me.gone = 0;
      me.p.copy(q);
      me.dir = PI;
      view.yaw = 1.5;
      view.pitch = 0.75;
      view.dist = 30;
      goal.yaw = 0.12;
      goal.pitch = 0.34;
      goal.dist = innerWidth < 760 ? 22 : 17;
    });
    folk.forEach((f, i) => {
      f.hop = 1.2 + (i % 4) * 0.12;
      f.smile = 8;
    });
    guards.forEach((g, i) => {
      const s = i % 2 ? 1 : -1;
      g.gone = 0;
      g.p.set(-2.7 + s * 14, 9 + (i > 1 ? 5 : 0));
      g.to = [-2.7 + s * (i > 1 ? 2.6 : 1.7), i > 1 ? 2.8 : 5.4];
      g.tt = 0;
      g.key = null;
    });
    for (let i = 0; i < 9; i++) drum(0.08 * i);
    await nap(calm ? 300 : 1900);
    await speakAs3(16, ['잠깐, 잠깐만! 다들 그렇게 하는데 왜 나만!', '쌀은 돌려주겠소! 한양 창고에 삼백 석이 있소!']);
    k = await choose(
      '변 행수의 쌀 삼백 석',
      '<p>여러 고을에서 다섯에 하나씩 덜어 낸 쌀입니다. 지금 이 순간에도 굶는 고을이 있습니다.</p>',
      ['법대로 나라 창고에 올리고 명을 기다린다', '먼저 나누고, 그 책임은 내가 진다'],
    );
  }
  guards.forEach((g) => (g.gone = 1));
  await finale(V, { tr, caught, k, adm });
}
async function finale(V, T3) {
  const { tr, caught, k, adm } = T3,
    J = V.J,
    sc = V.sc + (caught ? 2 : 0) + (k == 1 ? 1 : 0) + (tr > 0 ? 0 : -2),
    L = [],
    P = (a, ...b) => L.push([a, b.filter(Boolean).join(' ')]);
  P(
    '곳간',
    caught
      ? k == 1
        ? '어사가 명을 기다리지 않고 삼백 석을 풀었다. 일곱 고을이 보릿고개를 넘겼다. 어사는 석 달 치 녹봉을 잃었다.'
        : '쌀 삼백 석은 나라 창고에 올랐다. 일곱 고을에 나뉘기까지 한 달이 걸렸으나, 한 되도 새지 않았다.'
      : '변 행수는 웃으며 배에 올랐다. 이듬해 이웃 고을의 됫박이 또 조금 작아졌다.',
  );
  P(
    '서당',
    [
      '섬에서 돌아온다는 기별이 왔다. 아이들이 자물쇠를 닦아 두었다.',
      '아이가 열하나로 늘었다. 벽에는 “여덟 석 남음”이라고 적혀 있다.',
      '훈장이 스스로 벌을 청하여, 갚을 때까지 품삯 없이 가르치기로 하였다.',
      '훈장이 열 석의 일을 아이들 앞에서 이야기하였다. 그날 배운 글자는 바를 정(正)이었다.',
      '훈장은 한동안 붓을 들지 않다가, 칠복이 숫자를 물으러 온 날 다시 들었다.',
    ][caught || V.T ? V.T : 0],
  );
  P(
    '관아',
    V.S == 0
      ? '새 수령은 부임한 첫날 됫박부터 재었다. 누가 시키지 않아도 그러는 것이 이 고을의 법이 되었다.'
      : V.S == 1
        ? '부순 됫박 조각이 관아 문 위에 걸렸다. 지나는 사람마다 올려다본다.'
        : '사또가 봄볕 아래에서 됫박을 제 손으로 부쉈다. 늦었지만 스스로 한 일이었다.',
  );
  P(
    '주막',
    !J.A && J.j == 0
      ? '봉선이 옥에서 돌아왔다. 솥을 닦고 불을 지피기까지 사흘이 걸렸다.'
      : J.A && !J.ok
        ? '솔잎을 넣은 죽이 그해 봄까지 상에 올랐다. 봉선은 그 맛을 잊지 않겠다고 했다.'
        : '기둥의 금 위에 새 금이 늘었다. 이번에는 갚은 쌀을 세는 금이다.',
  );
  if (V.X.length)
    P(
      '남은 빚',
      `${josa(V.X.map((i) => WHO[i].n).join(', '), '은', '는')} 어사를 용서하지 않았다. ${adm ? '다만 공청에서 잘못을 인정하는 소리는 들었다고 하였다.' : '인사를 해도 고개를 돌렸다.'}`,
    );
  P(
    '고개 너머',
    sc >= 5
      ? '빈집 두 채에 다시 불이 켜졌다. 칠복은 종이에 제 이름과 어사의 이름을 나란히 써서 문에 붙였다.'
      : sc >= 1
        ? '한 집에 연기가 올랐다. 칠복은 날마다 쌀을 센다. 이제는 다섯까지 센다.'
        : '칠복네는 짐을 꾸렸다가 다시 풀었다. 할머니가 못 걸으셔서였다.',
  );
  P(
    '어사',
    tr <= 0
      ? '마패를 돌려받지 못하였다. ' +
          (sc >= 1 ? '떠나는 날, 온 마을이 나루터까지 나와 말없이 배웅하였다.' : '떠나는 날, 나루터에는 아무도 없었다.')
      : caught
        ? '다시 해진 갓을 쓰고 배에 올랐다. 품에는 마패와 유척이 있었다.'
        : '마패를 돌려받았다. 그러나 고발장의 주인은 끝내 밝히지 못하였다.',
  );
  const name = tr <= 0 ? (sc >= 1 ? '마패 없는 배웅' : '빈 나루터') : !caught ? '조용한 봄' : sc >= 5 ? '돌아온 봄' : '늦게 온 봄';
  G.over = true;
  G.end = 1;
  save();
  try {
    localStorage.setItem('eosa-last', JSON.stringify(V));
  } catch (e) {}
  if (caught) folk[16].gone = folk[16].away = 1;
  if (tr <= 0 && sc < 1)
    folk.forEach((f) => {
      f.gone = 1;
    });
  folk.forEach((f) => {
    f.wait = Math.random() * 2;
    f.smile = sc >= 1 ? 12 : 0;
  });
  goal.yaw = 0.35;
  chime();
  document.body.classList.add('fin');
  V.E = { tr, caught, k: k || 0, adm };
  log('verdict', tr <= 0 ? '파직' : caught ? '변 행수를 잡음' : '혐의를 벗음');
  V.s3 = sc;
  G.rec = L;
  G.end = 0;
  save();
  try {
    localStorage.setItem('eosa-last', JSON.stringify(V));
  } catch (e) {}
  await choose(
    name,
    `<dl class="rec3">${L.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><small>봄의 결말은 다섯 가지입니다. 이야기는 여름으로 이어집니다.</small>`,
    ['비가 오고, 여름'],
  );
  document.body.classList.remove('fin');
  G.cut = 0;
  begin4();
}
