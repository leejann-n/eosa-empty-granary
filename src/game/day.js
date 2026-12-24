/* ---------- 하루의 흐름 ---------- */
const ND = ['첫째 날', '둘째 날', '셋째 날'];
function todo() {
  if (G.ch == 3)
    return !has('dike4') ? '할 일: 저수지 둑 살펴보기' : `할 일: 푸른 띠 말뚝 찾기 ${G.clues.length - 1}/10, 돌려받기 ${back4()}/10`;
  if (G.ch == 2) {
    const c = CASE.clue,
      n = (k) => has(k) || !c[k];
    return !n('mold3')
      ? '할 일: 곳간 앞 궤짝 살펴보기'
      : !n('sack3')
        ? '할 일: 방앗간의 빈 자루 재 보기'
        : !n('water3')
          ? '할 일: 나루터의 배 살펴보기'
          : !n('tw')
            ? '할 일: 훈장의 말 구하기'
            : !n('shop3')
              ? '할 일: 장터의 새 깃발 보기'
              : !n('bill3')
                ? '할 일: 도장의 주인을 아는 사람 찾기'
                : G.clues.length < Object.keys(c).length
                  ? '할 일: 셋째 고발에 답할 증거 찾기'
                  : '준비가 되면 공청에 나가기';
  }
  if (G.ch) {
    if (!has('boat2')) return '할 일: 나루터의 빈 배 살피기';
    if (!has('track2')) return '할 일: 눈 위의 자국 따라가기';
    if (!has('store2')) return '할 일: 자국이 끝나는 곳 찾기';
    return G.clues.length < 6 ? '할 일: 그날 밤 일을 주민에게 묻기' : '확신이 들면 출두하기';
  }
  const n = G.clues.length;
  return !has('lock')
    ? '할 일: 큰 나무 앞 곳간 살펴보기'
    : !has('ledger')
      ? '할 일: 관아 마루의 장부 보기'
      : !has('measure')
        ? '할 일: 곳간 앞 됫박 재 보기'
        : has('load') && !has('forge')
          ? '할 일: 장부의 숫자 다시 보기'
          : st.h >= 21 && !has('shadow')
            ? '할 일: 멀찍이서 곳간 지켜보기'
            : n < 9
              ? '할 일: 주민에게 묻고 단서 보이기'
              : !has('shadow')
                ? '할 일: 밤 아홉 시 넘어 곳간 지켜보기'
                : !has('load')
                  ? '할 일: 쌀 서른 석의 무게 알아보기'
                  : !has('chaff')
                    ? '할 일: 나루터 살펴보기'
                    : !has('slip')
                      ? '할 일: 숨기는 사람에게 단서 보이기'
                      : '확신이 들면 출두하기';
}
function hud() {
  const h = st.h | 0;
  $('clock').textContent =
    `${['가을 ', '겨울 ', '봄 ', '여름 '][G.ch]}${ND[G.day - 1]}, ${h < 12 ? '오전' : h < 18 ? '오후' : '밤'} ${h % 12 || 12}시`;
  $('ttl').textContent = CASE.title;
  $('out').textContent = ['출두', '출두', '공청', '둑으로'][G.ch];
  $('cnt').textContent = G.clues.length;
  $('wait').textContent = st.h < 21 ? '밤까지 기다리기' : '아침까지 자기';
  $('todo').textContent = todo();
}
function morning() {
  G.day++;
  st.h = 8;
  thief.gone = 1;
  run = 0;
  seen = 0;
  folk.forEach((f) => {
    if (f.gone && !f.away) {
      f.gone = 0;
      f.p.set(...f.o.spots[0]);
    }
    f.to = null;
    f.wait = Math.random() * 2;
  });
  if (G.day > CASE.days) {
    G.day = CASE.days;
    st.h = 9;
    save();
    hud();
    sheet(
      `<h2>약속한 날이 지났습니다</h2><p>더 머물 수 없습니다. 지금까지 모은 단서로 결정해야 합니다.</p><div class="row"><button class="btn go" id="ok">${['출두한다', '출두한다', '공청에 나간다', '둑으로 간다'][G.ch]}</button></div>`,
      (p) => (p.querySelector('#ok').onclick = () => (G.ch == 3 ? storm() : G.ch == 2 ? trial() : accuse(true))),
    );
    return;
  }
  save();
  hud();
  toast(ND[G.day - 1] + ' 아침이 밝았습니다');
}
$('note').onclick = () => busy() || notebook();
$('wait').onclick = () => {
  if (busy()) return;
  aim = null;
  me.to = null;
  if (st.h < 21) {
    st.h = 21;
    folk.forEach((f) => {
      f.gone = 1;
      f.to = null;
      f.wait = 1;
    });
    toast(G.ch || has('shadow') ? '마을이 잠들었습니다' : '마을이 잠들었습니다. 곳간을 지켜보세요');
    save();
    hud();
  } else morning();
};
$('out').onclick = () => busy() || (G.ch == 3 ? readyStorm() : G.ch == 2 ? readyTrial() : accuse());
const PATH = [
  [0.6, -9.2],
  [-0.4, -5],
  [-3.2, -1.2],
  [-5.4, 1.2],
  [-6.6, 3],
];
let run = 0,
  leg0 = 0,
  seen = 0;
function nightWalk(dt, night) {
  if (!G.ch && st.h >= 21.4 && !run && st.h < 23) {
    run = 1;
    leg0 = 1;
    thief.gone = 0;
    thief.p.set(...PATH[0]);
    thief.to = PATH[1];
  }
  if (run != 1 && run != 2) return;
  const d = thief.p.distanceTo(me.p);
  if (run == 1) {
    if (!thief.to) {
      leg0++;
      if (leg0 >= PATH.length) {
        run = 3;
        thief.gone = 1;
        return;
      }
      thief.to = PATH[leg0];
      thief.tt = 0;
    }
    if (d < 13 && (seen += dt) > 3) gain('shadow');
    if (d < 4.2) {
      run = 2;
      gain('shadow');
      toast('들켰습니다! 그림자가 어둠 속으로 달아납니다');
      thief.to = [thief.p.x * 1.2 - 7, thief.p.y - 6];
      thief.tt = 0;
      thief.o.speed = 3.4;
    }
  } else if (!thief.to || thief.tt > 2.2) {
    run = 3;
    thief.gone = 1;
    thief.o.speed = 1.25;
  }
  moveFolk(thief, dt, night);
}

/* ---------- 장이 바뀔 때 마을을 꾸민다 ---------- */
function setChapter(place) {
  const V = G.V;
  CASE = G.ch == 3 ? ch4(V) : G.ch == 2 ? ch3(V) : G.ch ? ch2(V) : CH1;
  st.s = [2, 3, 0, 1][G.ch];
  G.storm = 0;
  st.bad = !G.ch;
  run = 0;
  seen = 0;
  thief.gone = 1;
  const off = new Set();
  if (G.ch < 2) {
    off.add(15);
    off.add(16);
  } else {
    off.add(12);
    if (V.S == 0) off.add(6);
    if (G.ch == 3) {
      off.add(15);
      off.add(16);
    } else {
      if (V.T == 0) off.add(3);
      if (!V.J.A && V.J.j == 0) off.add(1);
    }
  }
  if (G.ch == 1) {
    if (V.T == 0 || V.T == 4) off.add(3);
    if (V.C) off.add(12);
    if (V.S == 0) off.add(6);
    if (V.T == 4) V.X.forEach((i) => off.add(i));
  }
  folk.forEach((f) => {
    f.away = off.has(f.i);
    f.gone = f.away || st.h >= 21 ? 1 : 0;
    f.to = null;
    f.wait = Math.random() * 3;
    f.look = 0;
    f.p.set(...f.o.spots[0]);
  });
  cargo.visible = false;
  pile.visible = G.ch == 1;
  if (G.ch == 1) {
    const q = PROPS.find((q) => q.id == 'store2'),
      p = CASE.A ? [28.8, 25.7] : [15.6, -33];
    q.x = p[0];
    q.z = p[1];
    pile.position.set(p[0], 0, p[1] - 0.5);
  }
  trail();
  refresh4();
  for (const q of PROPS) {
    q.hit.position.x = q.sp.position.x = q.x;
    q.hit.position.z = q.sp.position.z = q.z;
  }
  robe.gone = 1;
  robe.root.visible = false;
  me = folkMe;
  me.gone = 0;
  me.to = null;
  if (place) {
    me.p.set(5, 46);
    me.dir = PI;
    view.x = 5;
    view.z = 46;
  }
  bake();
  season(1);
  hud();
}
