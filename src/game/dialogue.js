/* ---------- 대화 ---------- */
function pick(i) {
  st.sel = i;
  const f = folk[i];
  $('talk').hidden = !f;
  if (f) {
    goal.dist = innerWidth < 760 ? 12.5 : 10.5;
    goal.pitch = 0.2;
    goal.yaw = clearYaw(f);
    f.to = null;
    $('nm').textContent = f.o.n + ', ' + f.o.job;
    const tg = $('tp').getContext('2d');
    tg.clearRect(0, 0, 144, 144);
    tg.drawImage(f.pic, 20, 26, 104, 104, 0, 0, 144, 144);
  } else {
    goal.dist = HOME;
    goal.pitch = 0.46;
    for (const f of folk) f.look = 0;
  }
  mode();
}
const btn = (t, f, c = '') => {
  const b = document.createElement('button');
  b.textContent = t;
  b.className = c;
  b.onclick = f;
  return b;
};
function say(i, lines, then) {
  const f = folk[i];
  let k = 0;
  let ty = null;
  const go = () => {
    const tx = lines[k];
    clearInterval(ty);
    if (calm) $('line').textContent = tx;
    else {
      let n = 0;
      $('line').textContent = '';
      ty = setInterval(() => {
        n += 2;
        $('line').textContent = tx.slice(0, n);
        if (n % 6 == 0) tone(f.o.size < 0.9 ? 560 : f.o.lash ? 420 : 240, 0, 0.05, 0.018);
        if (n >= tx.length) {
          clearInterval(ty);
          ty = null;
        }
      }, 34);
    }
    f.talk = 1.6;
    f.smile = 0;
    tone(f.o.size < 0.9 ? 520 : f.o.lash ? 400 : 230, 0, 0.09, 0.05);
    k++;
    $('ask').replaceChildren(
      btn(
        '다음',
        () => {
          if (ty) {
            clearInterval(ty);
            ty = null;
            $('line').textContent = lines[k - 1];
            return;
          }
          k < lines.length ? go() : then();
        },
        'next',
      ),
    );
  };
  go();
}
function menu(i) {
  const c = CASE.folk[i],
    A = $('ask');
  A.replaceChildren();
  c.topics.forEach((t, n) => {
    if ((t.need && !has(t.need)) || (t.act && G.flag[t.act])) return;
    const id = i + '-' + n;
    A.append(
      btn(
        t.q,
        () => {
          if (t.act) return persuade(i, t.act);
          G.asked[id] = 1;
          save();
          say(i, t.a, () => {
            gain(t.give);
            menu(i);
          });
        },
        G.asked[id] ? 'done' : '',
      ),
    );
  });
  if (G.clues.length && G.ch != 3) A.append(btn('단서를 보인다', () => present(i), 'show'));
  A.append(btn('물러난다', () => pick(-1), 'done'));
}
function meet(f) {
  log('talk', f.o.n);
  hear('talk', f.o.n);
  if (G.tut && G.tut < 3 && f.i == 10) return tutTalk();
  me.to = null;
  f.talk = 0;
  me.dir = Math.atan2(f.p.x - me.p.x, f.p.y - me.p.y);
  f.hi = 1.2;
  pick(f.i);
  say(f.i, [CASE.folk[f.i].hi], () => menu(f.i));
  menu(f.i);
}
function present(i) {
  sheet(
    `<h2>${folk[i].o.n}에게 무엇을 보일까요?</h2><div class="cl">${G.clues.map((c) => card(c, 'button')).join('')}</div><div class="row"><button class="btn" id="no">그만두기</button></div>`,
    (p) => {
      p.querySelector('#no').onclick = shut;
      p.querySelectorAll('[data-c]').forEach(
        (b) =>
          (b.onclick = () => {
            shut();
            const r = CASE.folk[i].show[b.dataset.c];
            say(
              i,
              r ? r.a : [['글쎄요, 저는 잘 모르겠습니다.', '그건 처음 보는 이야기네요.', '저 말고 다른 사람에게 물어보시지요.'][tq++ % 3]],
              () => {
                if (r) {
                  if (r.flag && !G.flag[r.flag]) {
                    G.flag[r.flag] = 1;
                    save();
                    chime();
                    toast('수첩의 내용이 바뀌었습니다');
                  }
                  gain(r.give);
                }
                menu(i);
              },
            );
          }),
      );
    },
  );
}
