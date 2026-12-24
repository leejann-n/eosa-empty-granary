/* ---------- 4장: 말뚝 찾기와 큰비 ---------- */
const stakeGeo = (() => {
  const k = new Kit();
  k.add(cyl(0.085, 0.09, 1.3, 12), '#c08b57');
  k.add(new T.ConeGeometry(0.09, 0.2, 12), '#a9764a', [0, -0.75, 0], [PI, 0, 0]);
  k.add(cyl(0.1, 0.1, 0.16, 14), '#2c6fd8', [0, 0.36, 0]);
  k.add(cyl(0.07, 0.085, 0.03, 12), '#e2bd86', [0, 0.665, 0]);
  return k.mesh().geometry;
})();
const stakeAt = (k) => {
  const m = new T.Mesh(stakeGeo, M.folk);
  m.castShadow = m.receiveShadow = true;
  m.position.set(...k.p);
  m.rotation.set(...k.r);
  m.scale.set(1, k.s || 1, 1);
  return m;
};
const lose = (k) => G.ch == 3 && !G.flag[k.id];
for (const k of SK)
  if (k.at) {
    k.m = new T.Mesh(stakeGeo, M.folk);
    k.m.castShadow = true;
    k.m.position.set(k.at[0], 1.25, k.at[1]);
    k.m.scale.set(1.5, 1.7, 1.5);
    S.add(k.m);
    const cap = new Kit();
    if (k.id == 'k_mk') cap.add(rbox(0.9, 0.6, 0.03, 0.02), '#3a6ea8', [0.5, 2.15, 0]);
    else if (k.id == 'k_ju') {
      for (let i = 0; i < 5; i++)
        cap.add(rbox(0.5, 0.04, 2, 0.02), i % 2 ? '#d6533f' : '#fff3df', [-2 + i * 0.5, 2.45, -0.8], [0.16, 0, 0]);
    }
    k.cap = cap.p.length ? cap.mesh() : new T.Group();
    k.cap.position.set(k.at[0], 0, k.at[1]);
    S.add(k.cap);
    k.hit = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 3, 8), new T.MeshBasicMaterial({ visible: false }));
    k.hit.position.set(k.at[0], 1.5, k.at[1]);
    S.add(k.hit);
    PROPS.push({ id: k.id, name: k.n, x: k.at[0], z: k.at[1], y: 2, sp: { position: {}, visible: false }, hit: k.hit, quiet: 1 });
    EXAM[k.id] = () => found(k);
  }
prop('dike4', '저수지 둑', 34.3, 12.6, 2.2);
function found(k, back) {
  const empty = folk[k.i].away;
  sheet(
    `<h2>${k.n}</h2><p>자세히 보니 <b>푸른 띠</b>가 둘려 있습니다. 둑에서 뽑아 온 말뚝입니다.</p><p>${empty ? '주인이 없는 자리입니다. 바로 둑으로 돌려보냅니다.' : folk[k.i].o.n + '에게 가서 이야기를 꺼내 보세요. 억지로 뽑아 가면 다음 비에 또 뽑힐 것입니다.'}</p><div class="row"><button class="btn go" id="ok">수첩에 적는다</button></div>`,
    (p) =>
      (p.querySelector('#ok').onclick = () => {
        shut();
        if (empty) G.flag[k.id] = 1;
        gain(k.id);
        refresh4();
      }),
  );
}
EXAM.dike4 = () =>
  look(
    '저수지 둑',
    '<p>물이 둑 턱밑까지 차올랐습니다. 둑을 받치는 말뚝 사이로 이 빠진 자리가 보입니다.</p><p>세어 보니 쉰 개 가운데 <b>열 개</b>가 없습니다. 남은 말뚝에는 모두 푸른 띠가 둘려 있습니다.</p><p>마을 어딘가에 같은 띠를 두른 나무가 있을 것입니다. 집 안도 들여다보세요.</p>',
    'dike4',
  );
const back4 = () => SK.filter((k) => G.flag[k.id]).length;
function refresh4() {
  for (const k of SK) if (k.at) k.m.visible = k.cap.visible = k.hit.visible = lose(k);
  const n = G.ch == 3 ? back4() : 10;
  holes.forEach((m, i) => (m.visible = i < n));
  resv.position.y = [0.12, 0.4, 0.75, 1.22][G.ch];
}
/* 설득: 사람마다 통하는 말이 다르다 */
function persuade(i, id) {
  const V = G.V,
    k = SK.find((k) => k.id == id),
    A = $('ask');
  if (G.flag[id]) return say(i, ['그 말뚝은 벌써 둑에 돌려놓았습니다.'], () => menu(i));
  if (G.flag['no' + id] == G.day)
    return say(i, [G.day < CASE.days ? '오늘은 더 할 말이 없습니다. 내일 다시 오시지요.' : '이제 와서 또 말씀하셔도요.'], () => menu(i));
  say(i, [k.why], () => {
    A.replaceChildren(
      ...(k.opts || ['law', 'ask', 'self']).map((o) =>
        btn(ASK[o], () => {
          const right = V.X.includes(i) ? 'self' : k.w(V),
            ok = o == right || (V.s3 >= 5 && !V.X.includes(i) && k.id != 'k_hut' && o != 'law');
          const pre = { law: null, ask: null, self: V.X.includes(i) ? '지난번에 죄 없는 당신을 끌고 간 것은 내 잘못이었소.' : null }[o];
          say(
            i,
            [ok ? (V.X.includes(i) && o == 'self' ? '그 말을 듣기까지 오래 걸렸네요. 좋아요. 이번 한 번은 믿어 볼게요.' : k.yes) : k.no],
            () => {
              if (ok) {
                G.flag[id] = 1;
                chime();
                toast(`말뚝을 돌려받았습니다. ${back4()} / 10`);
                folk[i].smile = 5;
              } else {
                G.flag['no' + id] = G.day;
                tone(140, 0, 0.4, 0.12);
              }
              save();
              refresh4();
              hud();
              menu(i);
            },
          );
          if (pre) toast('“' + pre + '”');
        }),
      ),
    );
  });
}
function begin4() {
  robe.gone = 1;
  Object.assign(G, { ch: 3, day: 1, clues: [], asked: {}, flag: {}, over: false, on: true, next: 0, cut: 0, storm: 0, end: 0 });
  st.h = 9;
  setChapter(1);
  save();
  open4();
}
async function open4() {
  const E = G.V.E;
  await titleCard('여름', '둑이 우는 밤');
  await choose(
    '하늘이 이번에는 너무 많이 줍니다',
    `<p>${E.tr <= 0 ? '마패는 없습니다. 그래도 당신은 <b>나그네</b>로 이 고을에 돌아왔습니다. 장마 소식을 듣고 발이 먼저 움직였습니다.' : '세 번째로 마패를 품고 고을에 들어섭니다. 이번에는 범인을 잡으라는 명이 아닙니다. <b>둑을 지키라</b>는 명입니다.'}</p><p>열흘째 비가 옵니다. 모레 밤 가장 큰비가 온다고 합니다. 그런데 둑을 받치던 말뚝이 여기저기 비었습니다.</p><p>이번에는 붙잡을 사람이 없습니다. <b>돌려받을 마음</b>만 있습니다. 사람마다 통하는 말이 다르고, 지난 계절에 당신이 한 일을 모두 기억하고 있습니다.</p>`,
    ['비옷을 여미고 나선다'],
  );
  chime();
}
function readyStorm() {
  const n = back4();
  sheet(
    `<h2>둑으로 모이겠습니까?</h2><p>돌려받은 말뚝은 <b>${n} / 10</b>입니다. ${n >= 9 ? '이만하면 버틸 만합니다.' : '덕배 말로는 아홉은 있어야 합니다.'}</p><p>둑으로 가면 큰비가 내리는 밤이 시작됩니다.</p><div class="row"><button class="btn go" id="yes">둑으로 간다</button><button class="btn" id="no">더 찾아본다</button></div>`,
    (p) => {
      p.querySelector('#yes').onclick = storm;
      p.querySelector('#no').onclick = shut;
    },
  );
}
async function storm() {
  G.cut = 1;
  shut();
  aim = null;
  const V = G.V,
    mine = SK.filter((k) => G.flag[k.id] && !folk[k.i].away).map((k) => k.i),
    extra1 = V.s3 >= 1 ? [0, 4, 5, 9] : [5, 9],
    come = [...new Set([...mine, ...extra1])].filter((i) => !folk[i].away);
  let n = back4();
  st.h = 22;
  G.storm = 1;
  const place = () => {
    let j = 0;
    folk.forEach((f) => {
      const q = come.indexOf(f.i);
      f.gone = q < 0 || f.away ? 1 : 0;
      if (q >= 0) {
        f.p.set(33.2 - (q % 2) * 1.5, 7.4 + q * (10.4 / come.length));
        f.to = null;
        f.wait = 1e9;
        f.dir = PI / 2;
      }
    });
    me.p.set(31.8, 13);
    me.dir = PI / 2;
    me.to = null;
    view.x = 32;
    view.z = 13;
    goal.yaw = -1.78;
    goal.dist = innerWidth < 760 ? 20 : 16;
    goal.pitch = 0.3;
  };
  await titleCard('그날 밤', '둑이 울다');
  G.cut = 1;
  mode();
  place();
  drum(0);
  drum(0.4);
  await nap(calm ? 200 : 1500);
  const sp = async (i, l) => {
    if (folk[i].gone) return;
    pick(i);
    goal.yaw = -1.78;
    goal.pitch = 0.24;
    goal.dist = innerWidth < 760 ? 15 : 12;
    await sayP(i, l);
    pick(-1);
    G.cut = 1;
    mode();
    goal.yaw = -1.78;
    goal.pitch = 0.3;
    goal.dist = 16;
  };
  await sp(10, ['물이 턱까지 왔소! 말뚝을 박으시오, 어서!']);
  await sp(2, ['하나 더! 여기 하나 더요!']);
  if (come.includes(13)) await sp(13, ['저도 왔어요. 우리 집 기둥이에요. 튼튼해요!']);
  let gate = 0;
  if (n < 9) {
    const v = await choose(
      `말뚝이 ${10 - n}개 모자랍니다`,
      `<p>둑이 낮게 웁니다. 틈으로 물이 새기 시작합니다. 관아 대문을 헐면 말뚝 두 개는 나옵니다.</p>`,
      ['관아 대문을 헐어 박는다', '사람부터 높은 곳으로 피하게 한다'],
    );
    if (v == 0) {
      gate = 1;
      n = Math.min(10, n + 2);
      holes.forEach((m, i) => (m.visible = i < n));
      drum(0);
      drum(0.3);
      drum(0.6);
    } else gate = 2;
  }
  const hold = n >= 9,
    part = !hold && n >= 6;
  G.flash = 1.2;
  drum(0.1);
  if (hold) {
    for (let i = 0; i < 8; i++) drum(0.5 + i * 0.32);
    await nap(calm ? 200 : 2600);
    await sp(folk[14].gone ? 5 : 14, [folk[14].gone ? '비가 그쳤어요! 둑이 안 울어요!' : '들리십니까. 둑이 울음을 그쳤습니다.']);
  } else {
    tone(60, 0, 2.2, 0.6, 'sine');
    tone(48, 0.4, 2.4, 0.5, 'sine');
    await nap(calm ? 200 : 1800);
    await sp(10, [part ? '한쪽이 터졌소! 그래도 큰물은 막았소!' : '둑이 넘어가오! 다들 뛰시오, 높은 데로!']);
  }
  await end4(n, hold, part, gate, mine.length);
}
async function end4(n, hold, part, gate, hands) {
  const V = G.V,
    E = V.E,
    J = V.J,
    tot = V.s3 + (hold ? 3 : part ? 1 : -1),
    L = [],
    P = (a, ...b) => L.push([a, b.filter(Boolean).join(' ')]);
  P(
    '둑',
    hold
      ? `말뚝 ${n}개가 제자리로 돌아왔고, 둑은 밤새 버텼다. 박은 사람의 이름은 적지 않았다. 너무 많았기 때문이다.`
      : part
        ? '둑 한쪽이 터졌으나 큰물은 막았다. 이튿날부터 온 마을이 흙을 날랐다.'
        : '둑은 새벽에 무너졌다. 미리 피한 덕에 잃은 사람은 없었다. 사람들은 저마다 제집의 푸른 띠를 오래 들여다보았다.',
  );
  if (gate == 1) P('관아', '대문이 없어진 관아에는 아무나 드나들었다. 고치자는 말이 나왔으나, 아무도 서두르지 않았다.');
  else
    P(
      '관아',
      V.S == 0
        ? '새 수령은 비가 그친 날 제일 먼저 삽을 들고 나왔다.'
        : V.S == 1
          ? '사또는 부순 됫박 조각 옆에 푸른 띠 하나를 묶어 걸었다.'
          : '사또가 새 됫박을 만들어 어사에게 먼저 재어 달라고 하였다.',
    );
  P(
    '서당',
    G.flag.k_hut
      ? '칠복네가 여름을 났다. 할머니가 옛이야기를 하는 날에는 글공부보다 아이가 많이 모였다.'
      : V.T == 1
        ? '벽의 글씨가 “일곱 석 남음”으로 바뀌었다.'
        : '비가 새는 천장 아래에서도 글 읽는 소리가 그치지 않았다.',
  );
  P(
    '고개 너머',
    hold || tot >= 5
      ? '떠났던 이웃이 하나둘 돌아왔다. 칠복이 문마다 이름을 써 주었다.'
      : '돌아온 집은 아직 둘뿐이다. 칠복은 셋째 집의 문패를 미리 써 두었다.',
  );
  if (V.X.length)
    P(
      '남은 빚',
      `${josa(V.X.map((i) => WHO[i].n).join(', '), '은', '는')} ${V.X.some((i) => SK.some((k) => k.i == i && G.flag[k.id])) ? '처음으로 어사에게 물 한 그릇을 내주었다.' : '끝내 어사와 마주 앉지 않았다. 그것 또한 어사가 남긴 기록이다.'}`,
    );
  P(
    '한양',
    E.caught
      ? E.k == 1
        ? '어사가 먼저 푼 삼백 석은 뒤늦게 옳은 일로 적혔다. 녹봉은 돌려주지 않았다.'
        : '변 행수의 창고는 구휼 곳간이 되었다. 됫박의 본은 모두 불태웠다.'
      : '변 행수는 아직 쌀을 판다. 다만 이 고을 사람들은 그의 자루를 꼭 재어 보고 산다.',
  );
  P(
    '곳간',
    hold
      ? '추수가 끝난 날, 곳간 문을 열자 쌀이 문턱까지 차 있었다.'
      : part
        ? '추수가 끝난 날, 곳간은 반쯤 찼다. 아무도 숫자를 고쳐 적지 않았다.'
        : '그해 곳간은 다시 비었다. 그러나 이번에는 모두가 그 까닭을 알았다.',
    '어사는 됫박 하나를 집어 유척으로 재어 보았다. 다섯 칸이었다.',
  );
  const name = hold && tot >= 7 ? '가득 찬 곳간' : hold ? '함께 지킨 둑' : part ? '반쯤 찬 곳간' : '다시 박는 말뚝';
  await titleCard('다시, 가을', name);
  G.cut = 1;
  mode();
  G.storm = 0;
  G.over = true;
  G.end = 1;
  log('verdict', '말뚝 ' + n + '개');
  const code = encode(digits(V, n));
  try {
    localStorage.setItem('eosa-final', code);
  } catch (e) {}
  save();
  st.s = 2;
  st.bad = false;
  st.h = 10;
  U.uSnow.value = 0;
  folk.forEach((f, i) => {
    f.gone = f.away ? 1 : 0;
    f.p.set(...f.o.spots[0]);
    const a = (i / 15) * PI * 2;
    if (!f.away && (tot >= 0 || i % 2)) f.p.set(Math.cos(a) * 4.6, 1 + Math.sin(a) * 4.2);
    f.wait = 2 + Math.random() * 6;
    f.smile = 14;
  });
  me.p.set(1.2, 6.2);
  view.x = 1;
  view.z = 6;
  goal.yaw = 0.35;
  goal.dist = HOME;
  goal.pitch = 0.42;
  chime();
  document.body.classList.add('fin');
  refresh4();
  const v = await choose(
    name,
    `<dl class="rec3">${L.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><p><b>가을 훈장 ${NAMES[V.T]}, 이방 ${['놓침', '유배', '갚고 추방'][V.C]} / 겨울 ${J.A ? (J.ok ? ['이방을 서울로 보냄', '이방에게 물어내게 함'][J.j] : '범인을 놓침') : ['봉선을 벌함', '벽의 몫대로 나눔', '관아에서 나눔'][J.j]} / 봄 ${E.tr <= 0 ? '파직' : E.caught ? '변 행수를 잡음' : '혐의를 벗음'} / 여름 말뚝 ${n}개</b><br><small>마지막 결말은 넷입니다. 이 기록과 인물은 모두 지어낸 것입니다.</small></p><p>나의 판결 암호는 <b style="color:var(--red);font-size:22px">${code}</b>입니다. 친구의 암호와 견주어 보세요.</p>`,
    ['친구와 견주기', '처음부터 다시', '여름만 다시', '계절 고르기'],
  );
  document.body.classList.remove('fin');
  G.cut = 0;
  if (v == 0) {
    G.end = 0;
    G.on = false;
    G.over = false;
    intro();
    return compare(code);
  }
  G.end = 0;
  if (v == 1) reset();
  else if (v == 2) begin4();
  else pickPast();
}
/* 빗줄기와 번개 */
const rain = (() => {
  const n = calm ? 260 : 900,
    p = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) {
    const x = rr(-22, 22),
      y = rr(0, 18),
      z = rr(-22, 22);
    p.set([x, y, z, x + 0.09, y + 0.75, z], i * 6);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(p, 3));
  const m = new T.LineSegments(g, new T.LineBasicMaterial({ color: '#dcebf5', transparent: true, opacity: 0.6, depthWrite: false }));
  m.frustumCulled = false;
  m.visible = false;
  S.add(m);
  return m;
})();
const torch = new T.PointLight('#ffb266', 0, 16, 1.5);
torch.position.set(31.6, 3.2, 12.6);
S.add(torch);
const GREY = C('#8fa3ab');
function weather(dt, night) {
  const on = G.ch == 3 && st.s == 1;
  rain.visible = on;
  torch.intensity = G.storm && on ? 34 : 0;
  groundMat.roughness = on ? 0.62 : 1;
  if (!on) {
    G.flash = 0;
    return;
  }
  const hard = G.storm ? 1 : 0.45 + 0.25 * (G.day - 1),
    p = rain.geometry.attributes.position,
    a = p.array,
    v = dt * (G.storm ? 30 : 22);
  for (let i = 0; i < a.length; i += 6) {
    a[i + 1] -= v;
    a[i + 4] -= v;
    if (a[i + 1] < 0) {
      a[i + 1] += 18;
      a[i + 4] += 18;
    }
  }
  p.needsUpdate = true;
  rain.geometry.setDrawRange(0, (((a.length / 6) * hard) | 0) * 2);
  rain.position.set(view.x, 0, view.z);
  const k = 0.62;
  sky.material.uniforms.a.value.lerp(tmp.set(night > 0.5 ? '#141c2c' : '#6f858f'), k);
  hz.lerp(tmp.set(night > 0.5 ? '#222c3c' : '#a9b8bc'), k);
  sky.material.uniforms.b.value.copy(hz);
  S.fog.color.copy(hz);
  sun.intensity *= 0.42;
  hemi.intensity *= G.storm ? 1.35 : 0.95;
  clouds.forEach((c) => c.children[0].material.color.lerp(tmp.set(night > 0.5 ? '#2a3444' : '#8b999f'), 0.6));
  G.flash = Math.max(0, (G.flash || 0) - dt);
  if (G.storm && !calm && Math.random() < dt * 0.16) {
    G.flash = 0.35;
    drum(0.5 + Math.random());
  }
  if (G.flash > 0 && !calm) {
    const q = G.flash * (0.6 + 0.4 * Math.sin(U.uT.value * 40));
    hemi.intensity += q * 3;
    sky.material.uniforms.a.value.lerp(tmp.set('#dfe8ff'), cl(q));
  }
}
function begin3() {
  robe.gone = 1;
  Object.assign(G, { ch: 2, day: 1, clues: ['writ'], asked: {}, flag: {}, over: false, on: true, next: 0, cut: 0 });
  st.h = 9;
  setChapter(1);
  save();
  open3();
}
async function open3() {
  await titleCard('봄', '저울');
  hear('ch', 2);
  await choose(
    '이번에는 당신이 심판받습니다',
    `<p>한양에서 <b>서 감찰</b>이 내려왔습니다. 누군가 이름 없는 고발장을 보냈습니다. 지난 두 번의 판결을 문제 삼은, <b>당신에 대한 고발</b>입니다.</p><ul class="chgs">${CHARGE(
      G.V,
    )
      .map((c) => `<li>${c.q}</li>`)
      .join('')}</ul><p>사흘 안에 답할 증거를 모아 <b>공청</b>에 나가세요. 증거로 뒤집을 고발이 있고, 인정해야 할 고발이 있습니다.</p>`,
    ['마패를 맡기고 마을로 간다'],
  );
  chime();
}
/* 지난 판결을 골라 3장부터 */
async function pickPast() {
  const o = (h, b, l) => choose(h, `<p>${b}</p>`, l),
    n = await o('어느 계절부터 하겠습니까?', '건너뛴 계절의 판결은 직접 고릅니다.', ['가을', '겨울', '봄', '여름']);
  if (n == 0) return reset();
  const V = { X: [] };
  V.T = await o('지난가을, 한 훈장을', '어떻게 판결했습니까?', ['유배 보냈다', '가르치며 갚게 했다', '죄를 덮었다', '찾지 못했다']);
  V.C = await o('지난가을, 박 이방을', '어떻게 판결했습니까?', ['놓쳤다', '유배 보냈다', '물어내게 하고 내쫓았다']);
  V.S = await o('됫박을 깎은 사또를', '어떻게 판결했습니까?', ['벼슬을 빼앗았다', '자리를 지키게 했다', '알아채지 못했다']);
  if (n == 1) {
    Object.assign(G, { V, ch: 0, over: true, on: true, rec: null });
    return chapterBreak();
  }
  await pastWinter(V, n);
}
async function pastWinter(V, n = 2) {
  const A = V.C == 0,
    l = A
      ? ['이방을 서울로 보냈다', '이방에게 모두 물어내게 했다', '범인을 놓쳤다']
      : ['앞장선 사람을 벌했다', '벽에 적힌 몫대로 나누게 했다', '관아로 가져가 나눴다'],
    j = await choose('지난겨울, 사라진 구휼미를', `<p>어떻게 판결했습니까?</p>`, l);
  V.J = A ? { A, ok: j < 2, j: j % 2 } : { A, ok: true, j };
  V.sc = score(V);
  G.V = V;
  if (n < 3) return begin3();
  const e = await choose('지난봄, 공청에서', `<p>어떻게 되었습니까?</p>`, ['변 행수를 잡았다', '혐의만 벗었다', '파직되었다']);
  V.E = { tr: e == 2 ? 0 : 3, caught: e == 0, k: 0, adm: 0 };
  V.s3 = V.sc + (e == 0 ? 2 : e == 2 ? -2 : 0);
  begin4();
}
const score = (V) =>
  [-1, 2, 1, 0, -2][V.T] +
  [0, 1, 2][V.C] +
  [0, 1, -1][V.S] -
  V.X.length +
  (!V.J.ok ? -4 : V.J.A ? [1, 3][V.J.j] : [-2, 3, V.S == 1 ? 2 : 0][V.J.j]);
/* 장 제목 */
function titleCard(a, b) {
  return new Promise((r) => {
    const e = $('ttc');
    e.innerHTML = `<p>${a}</p><h2>${b}</h2>`;
    e.className = 'on';
    G.cut = 1;
    mode();
    if (!calm) {
      view.dist = 62;
      view.pitch = 0.95;
      view.yaw = goal.yaw + 1.6;
      G.fly = 3.2;
    }
    drum(0.2);
    drum(0.9);
    setTimeout(
      () => {
        e.className = '';
        G.cut = 0;
        mode();
        r();
      },
      calm ? 1200 : 3300,
    );
  });
}
window.cpy = async (b) => {
  const p = $('page'),
    t = `암행어사: ${p.querySelector('h2').textContent}\n${p.querySelector('b').textContent}`;
  try {
    await navigator.clipboard.writeText(t);
    b.textContent = '복사했습니다';
  } catch (e) {
    b.textContent = '복사하지 못했습니다';
  }
};
function reset() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(OLD);
  } catch (e) {}
  tip();
  Object.assign(G, {
    tut: 0,
    once: 0,
    ch: 0,
    V: null,
    day: 1,
    clues: [],
    asked: {},
    flag: {},
    on: false,
    over: false,
    cut: 0,
    rec: null,
    next: 0,
  });
  st.h = 9;
  setChapter(1);
  pick(-1);
  intro();
}
const folkMe = me;
