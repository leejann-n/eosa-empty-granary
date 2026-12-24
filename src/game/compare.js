/* ==================== 판결 견주기: 서버 없이 암호로 ==================== */
const AL = '가나다라마바사아자차카타파하고노도로모보소오조초코토포호구누두루무부수우주추쿠투',
  RX = [5, 3, 3, 6, 3, 2, 11, 4];
const VQ = [
  ['가을', '한 훈장', NAMES],
  ['가을', '박 이방', ['놓침', '유배 보냄', '갚고 추방']],
  ['가을', '됫박을 깎은 사또', ['벼슬을 빼앗음', '자리를 지킴', '알아채지 못함']],
  ['겨울', '사라진 구휼미', ['이방을 서울로', '이방이 물어내게', '범인을 놓침', '봉선을 벌함', '벽의 몫대로 나눔', '관아에서 나눔']],
  ['봄', '공청', ['파직', '혐의를 벗음', '변 행수를 잡음']],
  ['봄', '쌀 삼백 석', ['명을 기다림', '먼저 나눔']],
  ['여름', '제자리에 박힌 말뚝', null],
  ['', '억울하게 끌고 간 사람', null],
];
const digits = (V, n) => [
  V.T,
  V.C,
  V.S,
  V.J.A ? (V.J.ok ? V.J.j : 2) : 3 + V.J.j,
  V.E.tr <= 0 ? 0 : V.E.caught ? 2 : 1,
  V.E.k ? 1 : 0,
  n,
  Math.min(3, V.X.length),
];
function encode(d) {
  let n = 0;
  d.forEach((x, i) => (n = n * RX[i] + x));
  const c = n % 37;
  let s = '';
  for (let i = 0; i < 4; i++) {
    s = AL[n % 40] + s;
    n = (n / 40) | 0;
  }
  return s + AL[c];
}
function decode(s) {
  s = [...String(s).replace(/[^가-힣]/g, '')].slice(-5);
  if (s.length != 5) return null;
  const v = s.map((c) => AL.indexOf(c));
  if (v.includes(-1)) return null;
  let n = 0;
  for (let i = 0; i < 4; i++) n = n * 40 + v[i];
  if (n % 37 != v[4]) return null;
  const d = [];
  for (let i = 7; i >= 0; i--) {
    d[i] = n % RX[i];
    n = (n / RX[i]) | 0;
  }
  return n ? null : d;
}
const vtext = (i, x, d) =>
  i == 5 && d && d[4] != 2
    ? '정할 기회가 없었음'
    : i == 6
      ? x + '개'
      : i == 7
        ? x == 3
          ? '세 명 이상'
          : x
            ? x + '명'
            : '없음'
        : VQ[i][2][x];
function compare(mine) {
  const me0 = mine && decode(mine);
  sheet(
    `<h2>판결 견주기</h2>${me0 ? `<p>나의 판결 암호</p><p class="code">${mine}</p><p><button class="btn" id="cc">초대 글 복사</button></p>` : '<p>여름까지 마치면 나만의 판결 암호가 생깁니다. 친구의 암호는 지금도 열어 볼 수 있습니다.</p>'}<label for="fc">친구의 암호 다섯 글자</label><div class="row" style="margin-top:6px"><input id="fc" type="text" maxlength="12" autocomplete="off" placeholder="예: ${encode([1, 2, 1, 4, 2, 0, 9, 0])}"><button class="btn go" id="fg">견주기</button></div><div id="fr" aria-live="polite"></div><div class="row"><button class="btn" id="ok">닫기</button></div>`,
    (p) => {
      p.querySelector('#ok').onclick = shut;
      if (me0)
        p.querySelector('#cc').onclick = async (e) => {
          const t = `나는 이렇게 판결했다. 너라면?\n암행어사, 빈 곳간\n판결 암호: ${mine}`;
          try {
            await navigator.clipboard.writeText(t);
            e.target.textContent = '복사했습니다';
          } catch (_) {
            e.target.textContent = '암호를 직접 적어 주세요';
          }
        };
      const go = () => {
        const d = decode(p.querySelector('#fc').value),
          r = p.querySelector('#fr');
        if (!d) {
          r.innerHTML = '<p style="margin-top:12px">맞지 않는 암호입니다. 다섯 글자를 다시 확인해 주세요.</p>';
          return;
        }
        const same = me0 ? d.filter((x, i) => i < 6 && vtext(i, x, d) == vtext(i, me0[i], me0)).length : 0;
        r.innerHTML = `${me0 ? `<p style="margin:14px 0 8px"><b>${same == 6 ? '여섯 판결이 모두 같습니다' : same == 0 ? '같은 판결이 하나도 없습니다' : `여섯 판결 가운데 ${['', '하나', '둘', '셋', '넷', '다섯'][same]}가 같습니다`.replace('둘가', '둘이').replace('셋가', '셋이').replace('넷가', '넷이').replace('다섯가', '다섯이')}</b></p>` : '<p style="margin:14px 0 8px"><b>친구의 판결</b></p>'}<div class="vs">${VQ.map((q, i) => `<div class="${me0 && vtext(i, d[i], d) != vtext(i, me0[i], me0) ? 'df' : ''}"><small>${q[0] ? q[0] + ', ' : ''}${q[1]}</small>${me0 ? `<span>나: ${vtext(i, me0[i], me0)}</span>` : ''}<span>친구: ${vtext(i, d[i], d)}</span></div>`).join('')}</div>`;
      };
      p.querySelector('#fg').onclick = go;
      p.querySelector('#fc').onkeydown = (e) => {
        if (e.key == 'Enter') go();
      };
    },
  );
}
