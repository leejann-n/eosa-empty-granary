/* ---------- 출두와 판결 ---------- */
const sayP = (i, l) => new Promise((r) => say(i, l, r)),
  choose = (h, b, opts, low) =>
    new Promise((res) =>
      sheet(
        `<h2>${h}</h2>${b}<div class="row">${opts.map((o, i) => `<button class="btn ${opts.length == 1 ? 'go' : ''}" data-v="${i}">${o}</button>`).join('')}</div>`,
        (p) =>
          p.querySelectorAll('[data-v]').forEach(
            (b) =>
              (b.onclick = () => {
                shut();
                res(+b.dataset.v);
              }),
          ),
      ),
    );
const josa = (w, a, b) => w + ((w.charCodeAt(w.length - 1) - 44032) % 28 ? a : b),
  nap = (ms) => new Promise((r) => setTimeout(r, ms));
function accuse(force) {
  const P = folk
      .filter((f) => !f.away)
      .map((f) => `<button aria-pressed="false" data-i="${f.i}">${f.o.n}</button>`)
      .join(''),
    mw = G.ch ? 1 : 2;
  sheet(
    `<h2>${G.ch ? '누가 구휼미를 옮겼습니까?' : '누가 곳간의 쌀을 빼돌렸습니까?'}</h2><p>${G.ch ? '앞장선 한 사람을 고르세요.' : '한 사람이나 두 사람을 고를 수 있습니다.'} 마패를 꺼내면 되돌릴 수 없습니다.</p><div class="ppl">${P}</div>${G.clues.length ? `<p style="margin-top:16px">내밀 증거를 셋까지 고르세요.</p><div class="cl">${G.clues.map((c) => card(c, 'button')).join('')}</div>` : ''}<div class="row"><button class="btn go" id="yes" disabled style="opacity:.45">마패를 꺼낸다</button>${force ? '' : '<button class="btn" id="no">더 조사한다</button>'}</div>`,
    (p) => {
      const W = [],
        ev = [],
        tog = (L, v, m) => {
          const n = L.indexOf(v);
          if (n >= 0) L.splice(n, 1);
          else {
            L.push(v);
            if (L.length > m) L.shift();
          }
        };
      faces(p, (b) => {
        tog(W, +b.dataset.i, mw);
        p.querySelectorAll('.ppl button').forEach((q) => q.setAttribute('aria-pressed', W.includes(+q.dataset.i)));
        const y = p.querySelector('#yes');
        y.disabled = !W.length;
        y.style.opacity = W.length ? 1 : 0.45;
      });
      p.querySelectorAll('[data-c]').forEach(
        (b) =>
          (b.onclick = () => {
            tog(ev, b.dataset.c, 3);
            p.querySelectorAll('[data-c]').forEach((q) => q.setAttribute('aria-pressed', ev.includes(q.dataset.c)));
          }),
      );
      if (!force) p.querySelector('#no').onclick = shut;
      p.querySelector('#yes').onclick = () => reveal(W, ev);
    },
  );
}
async function reveal(W, ev) {
  G.cut = 1;
  shut();
  me.hi = 1.6;
  hear('ev', 'cry');
  await cry(() => {
    st.h = 10;
    thief.gone = 1;
    run = 3;
    aim = null;
    me.gone = 1;
    me.root.visible = false;
    me = robe;
    me.gone = 0;
    me.p.set(1.8, 6.8);
    me.dir = PI;
    me.to = null;
    view.x = 0;
    view.z = 2;
    view.yaw = 1.5;
    view.pitch = 0.75;
    view.dist = 30;
    goal.yaw = 0.12;
    goal.dist = innerWidth < 760 ? 24 : 18;
    goal.pitch = 0.34;
    let n = 0;
    const R0 = folk.filter((f) => !f.away && !W.includes(f.i)),
      m = Math.max(1, R0.length - 1);
    folk.forEach((f) => {
      if (f.away) return;
      f.gone = 0;
      f.to = null;
      f.wait = 1e9;
      const w = W.indexOf(f.i);
      if (w >= 0) f.p.set(-0.5 - w * 1.9, 4.6 - w * 0.3);
      else {
        const a = PI * (1.02 + (0.96 * n++) / m);
        f.p.set(Math.cos(a) * 6.3, 1 + Math.sin(a) * 4.8);
      }
      f.dir = Math.atan2(1 - f.p.x, 7 - f.p.y);
    });
  });
  /* 역졸들이 들이닥치고 마을이 들썩인다 */
  folk.forEach((f, i) => {
    f.hop = 0.9 + (i % 4) * 0.12;
    f.hi = 2.4;
  });
  guards.forEach((g, i) => {
    const s = i % 2 ? 1 : -1;
    g.gone = 0;
    g.p.set(s * 15, 9 + (i > 1 ? 5 : 0));
    g.to = [s * (i > 1 ? 5.4 : 4.2), i > 1 ? 7.6 : 4.8];
    g.tt = 0;
    g.key = null;
  });
  for (let i = 0; i < 9; i++) drum(0.08 * i);
  await nap(calm ? 300 : 1700);
  const speakAs = async (i, l) => {
    pick(i);
    goal.yaw = 0.1;
    goal.dist = innerWidth < 760 ? 16 : 13;
    await sayP(i, l);
    pick(-1);
  };
  G.ch ? await end2(W, ev, speakAs) : await end1(W, ev, speakAs);
  guards.forEach((g) => (g.gone = 1));
  G.cut = 0;
}
async function end1(W, ev, speakAs) {
  const t = W.includes(3),
    c = W.includes(12),
    V = { T: 3, C: 0, S: 2, X: W.filter((i) => ![3, 12, 6].includes(i)) },
    L = [];
  for (const i of W)
    await speakAs(
      i,
      i == 3
        ? [...CASE.confess, ...(c ? [] : ['그런데 서른 석이라니. 나는 열 석을 옮겼네. 나머지는 정말 모르는 일일세.'])]
        : i == 12
          ? [...CASE.confessC, ...(t ? [] : ['하지만 처음의 열 석은 내가 아니오! 그건 다른 놈이 가져갔소!'])]
          : i == 6
            ? CASE.denySatto
            : CASE.deny,
    );
  if (t) {
    V.T = await choose('한 훈장을 어찌하겠습니까?', '<p>나라의 쌀 열 석을 훔쳤습니다. 그 쌀로 고개 너머 아이들이 살았습니다.</p>', [
      '법대로 유배 보낸다',
      '가르치며 갚게 한다',
      '죄를 덮는다',
    ]);
    L.push(
      [
        '훈장 한 아무개는 먼 섬으로 떠났다. 법은 바로 섰으나 서당의 글 읽는 소리가 그쳤다.',
        '훈장 한 아무개는 십 년 동안 아이들을 가르치며 열 석을 갚기로 하였다. 너그럽다는 말과 무르다는 말이 함께 돌았다.',
        '어사는 장계에 훈장의 이름을 적지 않았다. 훈장은 고맙다는 말도, 기쁘다는 말도 하지 않았다.',
      ][V.T],
    );
  }
  if (c) {
    V.C =
      1 +
      (await choose('박 이방을 어찌하겠습니까?', '<p>훈장이 적은 열(十)을 서른(卅)으로 고치고 쌀 스무 석을 한양에 팔았습니다.</p>', [
        '법대로 유배 보낸다',
        '스무 석을 물어내게 하고 내쫓는다',
      ]));
    L.push(
      V.C == 1
        ? '이방 박 아무개는 북쪽 변방으로 끌려갔다. 팔린 쌀 스무 석은 돌아오지 않았다.'
        : '이방 박 아무개는 집과 비단을 팔아 스무 석을 물어내고 고을을 떠났다. 곳간이 조금 찼다.',
    );
  }
  if (W.includes(6)) V.S = 0;
  else if (has('measure'))
    V.S = await choose('됫박을 깎은 사또는 어찌하겠습니까?', '<p>세곡을 채우려고 굶는 백성의 곡식을 여섯 석 덜어 냈습니다.</p>', [
      '벼슬을 빼앗는다',
      '곡식을 돌려주고 자리를 지키게 한다',
    ]);
  if (!t && !c) {
    V.T = 4;
    L.push(
      `어사가 ${josa(W.map((i) => (i == 6 ? '수령' : folk[i].o.n)).join(', '), '을', '를')} 잡아들였으나, 서른 석의 행방은 밝히지 못하였다.`,
      '이튿날 새벽, 훈장이 스스로 관아 앞에 꿇어앉아 열 석을 자복하였다. 어사는 이미 고개를 넘은 뒤였다.',
    );
  } else {
    if (V.X.length) L.push(`${josa(V.X.map((i) => folk[i].o.n).join(', '), '은', '는')} 죄 없이 함께 끌려갔다가 석 달 뒤에야 돌아왔다.`);
    if (!c) L.push('장부에서 사라진 스무 석은 끝내 설명되지 않았다. 이방이 어사를 고개까지 배웅하였다.');
    if (!t) L.push('이방이 모른다던 열 석의 주인은 찾지 못하였다. 훈장은 어사가 떠날 때까지 말이 없었다.');
  }
  L.push(
    V.S == 0
      ? '됫박을 깎은 수령은 벼슬을 잃었다.'
      : V.S == 1
        ? '수령은 깎은 됫박을 마당에서 부수고 여섯 석을 돌려주었다.'
        : '관아의 됫박이 작다는 것은 적지 않았다. 아무도 알아채지 못하였기 때문이다.',
  );
  G.V = V;
  G.over = true;
  G.rec = L;
  log('verdict', `훈장 ${NAMES[V.T]}, 이방 ${['놓침', '유배', '갚고 추방'][V.C]}, 사또 ${['파직', '유임', '못 알아챔'][V.S]}`);
  save();
  await chapterBreak();
}
async function chapterBreak() {
  if (G.ch == 2) return begin4();
  if (G.ch == 1) return breakTo3();
  await choose(
    '1장의 기록',
    `<div class="rec">${(G.rec || ['지난가을, 어사는 빈 곳간의 일을 판결하고 고을을 떠났다.']).map((x) => `<p>${x}</p>`).join('')}</div><small>찾은 단서 ${G.clues.length} / ${Object.keys(CH1.clue).length}. 이 판결이 다음 장의 마을을 바꿉니다.</small>`,
    ['석 달 뒤, 겨울'],
  );
  Object.assign(G, { ch: 1, day: 1, clues: [], asked: {}, flag: {}, over: false, on: true, next: 0 });
  st.h = 9;
  setChapter(1);
  save();
  const V = G.V;
  await titleCard('겨울', '사라진 구휼선');
  hear('ch', 1);
  await choose(
    '2장. 사라진 구휼선',
    `<p>첫눈이 내린 날, 다시 봉서를 받았습니다. “그 고을에 보낸 구휼미 <b>쉰 석</b>이 하룻밤 새 배에서 사라졌다.”</p><p>${V.T == 0 ? '서당에는 자물쇠가 걸렸습니다. ' : V.T == 4 ? '훈장은 옥에 있습니다. ' : V.T == 1 ? '서당에서는 글 읽는 소리가 납니다. ' : ''}${V.C ? '이방의 자리는 비었습니다. ' : '이방은 전보다 좋은 갓을 쓰고 다닙니다. '}${V.S == 0 ? '새 사또는 아직 오지 않았습니다.' : V.S == 1 ? '관아 마당에는 새 됫박이 놓여 있습니다.' : ''}</p><p>이번에는 이틀뿐입니다. 눈이 녹기 전에 자국을 따라가세요.</p>`,
    ['나루터에 내린다'],
  );
  chime();
}
async function end2(W, ev, speakAs) {
  const V = G.V,
    A = CASE.A,
    ok = !A || W[0] == 12;
  let j;
  if (!ok) {
    await speakAs(W[0], CASE.deny);
  } else if (A) {
    await speakAs(12, CASE.confess);
    j = await choose('박 이방을 어찌하겠습니까?', `<p>구휼미 쉰 석을 빼돌렸습니다. 지난가을의 스무 석도 그의 짓이었습니다.</p>`, [
      '서울로 보내 벌을 받게 한다',
      '모두 물어내게 한 뒤 내쫓는다',
    ]);
  } else {
    const c = [1, 2, 14, 5].filter((i) => !folk[i].away),
      who = [W[0], ...c.filter((i) => i != W[0])].slice(0, 4);
    for (let i = 0; i < who.length; i++)
      await speakAs(who[i], [
        i == 0 && !c.includes(W[0])
          ? '나리, 이건 한 사람이 한 일이 아닙니다.'
          : { 1: CASE.crowd[0], 2: CASE.crowd[1], 14: CASE.crowd[2], 5: CASE.crowd[3] }[who[i]],
      ]);
    j = await choose(
      '온 마을이 앞으로 나섰습니다',
      `<p>${CASE.clue.talk2[1]} 그래서 관아보다 먼저 쌀을 옮겼다고 합니다. 한 톨도 먹지 않았습니다.</p>`,
      ['앞장선 사람을 벌한다', '벽에 적힌 몫대로 나누게 한다', '관아로 가져가 나눈다'],
    );
  }
  V.J = { A, ok, j: j || 0 };
  if (!ok && !V.X.includes(W[0])) V.X.push(W[0]);
  V.sc = score(V);
  log('verdict', ok ? (A ? '이방 ' : '마을 ') + (j + 1) + '번 선택' : '범인을 놓침');
  G.rec = [
    !ok
      ? '그믐에 변 행수의 배가 쌀을 싣고 떠났다. 박 이방도 그 배를 타고 사라졌다. 고을은 솔잎을 벗겨 먹으며 겨울을 났다.'
      : A
        ? [
            '이방은 서울로 끌려가고, 쌀자루 백 개는 고을로 돌아왔다.',
            '이방은 쌀자루 백 개를 내놓고, 지난가을의 스무 석까지 물어낸 뒤 고을을 떠났다.',
          ][j]
        : [
            '앞장선 봉선이 옥에 갇혔다. 쌀은 나뉘었으나 주막에는 겨우내 불이 꺼져 있었다.',
            '벽에 적힌 몫대로 쌀이 나뉘었다. 한 집도 빠지지 않았다.',
            V.S == 1
              ? '쌀은 관아로 돌아가 새 됫박으로 나뉘었다. 사또가 손수 재었다.'
              : V.S == 0
                ? '쌀은 관아로 돌아갔으나, 도장 찍을 사람이 없어 보름을 더 기다려야 했다.'
                : '쌀은 관아로 돌아가 작은 됫박으로 나뉘었다. 사람들은 어사에게 더 말하지 않았다.',
          ][j],
    ok
      ? '그런데 받은 쌀을 재어 본 집마다 고개를 갸웃하였다. 어느 집이나 꼭 다섯에 하나가 모자랐다.'
      : '나루터에는 구휼미를 담았던 빈 자루 몇 개만 남았다. 반 석 자루라기에는 어쩐지 작았다.',
    '어사가 고개를 넘을 때, 비단옷을 입은 장사꾼 하나가 배에서 내려 오래 그 뒷모습을 바라보았다.',
  ];
  G.over = true;
  save();
  try {
    localStorage.setItem('eosa-last', JSON.stringify(V));
  } catch (e) {}
  await breakTo3();
}
async function breakTo3() {
  const V = G.V;
  if (!V.J) return pastWinter(V);
  await choose(
    '2장의 기록',
    `<div class="rec">${(G.rec || ['지난겨울, 어사는 사라진 구휼미의 일을 판결하고 고을을 떠났다.']).map((x) => `<p>${x}</p>`).join('')}</div><small>지금까지의 판결이 모두 봄으로 돌아옵니다.</small>`,
    ['눈이 녹고, 봄'],
  );
  begin3();
}
function readyTrial() {
  sheet(
    `<h2>공청에 나가겠습니까?</h2><p>고발은 셋입니다. 고발마다 증거 하나를 내밀거나 잘못을 인정해야 합니다. 시작하면 멈출 수 없습니다.</p><p>지금까지 모은 단서 ${G.clues.length} / ${Object.keys(CASE.clue).length}</p><div class="row"><button class="btn go" id="yes">공청에 나간다</button><button class="btn" id="no">더 준비한다</button></div>`,
    (p) => {
      p.querySelector('#yes').onclick = trial;
      p.querySelector('#no').onclick = shut;
    },
  );
}
