const chime = () => [392, 440, 587].forEach((f, i) => tone(f, i * 0.11, 0.7)),
  drum = (t) => tone(130, t, 0.5, 0.6, 'sine');

/* ---------- 창과 알림 ---------- */
let tt;
const toast = (t) => {
  $('toast').textContent = t;
  $('toast').classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => $('toast').classList.remove('on'), 2600);
};
const mode = () => {
  document.body.classList.toggle('busy', !!busy());
  document.body.classList.toggle('untitled', !!G.title);
};
function sheet(html, wire) {
  $('page').innerHTML = html;
  $('sheet').hidden = false;
  $('page').scrollTop = 0;
  mode();
  wire && wire($('page'));
  $('page').querySelector('.btn, button:not(.dot)')?.focus({ preventScroll: true });
}
const shut = () => {
  $('sheet').hidden = true;
  mode();
};
function gain(c) {
  if (!c || has(c)) return;
  G.clues.push(c);
  log('clue', CASE.clue[c][0]);
  hear('clue', c);
  nudge(c);
  save();
  hud();
  chime();
  toast('단서: ' + CASE.clue[c][0]);
}
const card = (c, tag = 'div') => {
  const [a, b, h] = CASE.clue[c];
  return `<${tag} ${tag == 'button' ? 'aria-pressed="false"' : ''} data-c="${c}">${h ? glyph(h) : ''}<span><b>${a}</b>${c == 'sacks' && G.flag.cotton ? '확인해 보니 솜 자루였다.' : c == 'measure' && G.flag.satto ? b + ' 사또가 여섯 석을 그렇게 모았다고 인정했다.' : c.startsWith('k_') && G.flag[c] ? '둑으로 돌아갔다.' : b}</span></${tag}>`;
};
function notebook() {
  if (G.tut == 5) tut(6);
  sheet(
    `<h2>수첩</h2>${
      G.clues.length
        ? `<p>글씨 단서는 나란히 놓고 견주어 보세요.</p><div class="cl">${[...G.clues]
            .sort((a, b) => !!CASE.clue[b][2] - !!CASE.clue[a][2])
            .map((c) => card(c))
            .join('')}</div>`
        : '<p>아직 적은 것이 없습니다. 느낌표가 뜬 곳을 살피고 주민에게 말을 걸어 보세요.</p>'
    }<div class="row"><button class="btn go" id="ok">덮기</button><button class="btn" id="lb">견문록 ${LR.length} / ${LORE.length}</button></div>`,
    (p) => {
      p.querySelector('#ok').onclick = shut;
      p.querySelector('#lb').onclick = () => {
        shut();
        loreBook();
      };
    },
  );
}
