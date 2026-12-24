/* ---------- 조사 ---------- */
const look = (t, b, c, g) =>
  sheet(
    `<h2>${t}</h2>${g ? glyph(g, 'big') : ''}${b}<div class="row"><button class="btn go" id="ok">수첩에 적는다</button></div>`,
    (p) =>
      (p.querySelector('#ok').onclick = () => {
        shut();
        gain(c);
      }),
  );
const drag = (t, intro, svg, label, done, c, move) =>
  sheet(
    `<h2>${t}</h2><p>${intro}</p>${svg}<label for="yard">${label}</label><input id="yard" type="range" min="0" max="120" value="0"><p id="res" style="min-height:52px"></p><div class="row"><button class="btn" id="ok">그만두기</button></div>`,
    (p) => {
      let d = 0;
      p.querySelector('#yard').oninput = (e) => {
        const y = +e.target.value;
        move(p, y);
        if (y >= 117 && !d) {
          d = 1;
          p.querySelector('#res').textContent = done;
          tone(300, 0, 0.2);
          const b = p.querySelector('#ok');
          b.textContent = '수첩에 적는다';
          b.classList.add('go');
        }
      };
      p.querySelector('#ok').onclick = () => {
        shut();
        if (d) gain(c);
      };
    },
  );
const EXAM = {
  lock: () =>
    look(
      '곳간 자물쇠',
      '<p>커다란 놋쇠 자물쇠가 걸려 있습니다. 긁히거나 부서진 자국이 없습니다.</p><p>문틈으로 들여다보니 쌀 자리가 휑합니다.</p>',
      'lock',
    ),
  ledger: () =>
    has('ledger') && has('load') && !has('forge')
      ? drag(
          '곳간 장부, 다시 보기',
          '서른(卅)이라는 숫자가 마음에 걸립니다. 등불을 가까이 대어 먹빛을 살펴봅시다.',
          number(),
          '등불을 가까이 대기',
          '가운데 열 십(十) 자는 새까만데, 양옆의 두 획은 갈색이 돕니다. 다른 먹으로 나중에 그은 것입니다. 본래 숫자는 서른이 아니라 열이었습니다.',
          'forge',
          (p, y) => {
            p.querySelector('.add').setAttribute('stroke', `rgb(${(28 + y * 1.05) | 0},${(23 + y * 0.5) | 0},${(20 + y * 0.2) | 0})`);
            p.querySelector('.big').style.background = `rgb(255,${(255 - y * 0.12) | 0},${(255 - y * 0.55) | 0})`;
          },
        )
      : look(
          '곳간 장부',
          '<p>“천자고의 쌀 서른(卅) 석, 쥐가 먹고 습기에 썩어 버림.”</p><p>지난달부터 글씨가 반듯합니다. 곳간 이름의 하늘 천 자가 눈에 띕니다.</p>',
          'ledger',
          'h2',
        ),
  notice: () => look('관아에서 붙인 방', '<p>“하늘이 비를 아끼니 백성은 물을 아껴라.” 아래에 사또의 도장이 찍혀 있습니다.</p>', 'hs', 's'),
  poem: () => look('정자에 걸린 시', '<p>하늘과 달과 빈 술잔을 읊은 시입니다. 끝에 최도윤이라고 적혀 있습니다.</p>', 'hd', 'd'),
  chaff: () =>
    look(
      '나루터 바닥',
      '<p>널빤지 틈에 하얀 쌀알이 끼어 있습니다. 흉년에 쌀알을 흘리고도 줍지 않은 사람이 있습니다.</p><p>곁에는 푸른 물을 들인 새끼줄 한 토막이 있습니다. 곳간 앞 자루에 묶인 것과 같습니다.</p>',
      'chaff',
    ),
  measure: () =>
    drag(
      '관아 됫박',
      '곡식을 꿔 줄 때 쓰는 됫박입니다. 품에서 유척을 꺼내 깊이를 재어 봅시다.',
      `<svg viewBox="0 0 420 210" style="width:100%"><path d="M120 60h180v130H120z" fill="#dcae6d"/><path d="M138 60h144v96H138z" fill="#8d5f33"/><path d="M120 60h18v130h-18zM282 60h18v130h-18z" fill="#c9965a"/><path d="M308 60h40M308 180h40" stroke="#c8402f" stroke-width="3"/><path d="M340 62v116" stroke="#c8402f" stroke-width="3" stroke-dasharray="5 5"/><text x="352" y="116" font-size="16" fill="#8d2619">바른 깊이</text><text x="352" y="136" font-size="16" fill="#8d2619">다섯 칸</text><g id="rod"><path d="M196 -96h28v132h-28z" fill="#e8c25a" stroke="#8f6420" stroke-width="2"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M196 ${36 - i * 24}h${i % 5 ? 14 : 28}" stroke="#6b4614" stroke-width="2.5"/>`).join('')}</g></svg>`,
      '유척을 바닥까지 내리기',
      '네 칸에서 멈춥니다. 바른 됫박은 다섯 칸입니다. 누군가 바닥을 두껍게 덧댔습니다.',
      'measure',
      (p, y) => p.querySelector('#rod').setAttribute('transform', `translate(0 ${y})`),
    ),
  boat2: () =>
    look(
      '빈 구휼선',
      '<p>나라에서 보낸 쌀 쉰 석이 실려 있던 배입니다. 뱃바닥에는 자루 자국만 남았습니다.</p><p>밧줄을 칼로 끊지 않고 곱게 풀었습니다. 눈 위에 난 썰매 자국이 마을 안쪽으로 이어집니다.</p>',
      'boat2',
    ),
  track2: () =>
    look(
      '눈 위의 자국',
      CASE.A
        ? '<p>깊게 팬 썰매 자국이 여러 겹입니다. 곁에는 어른 발자국이 세 사람 것뿐입니다.</p><p>방향은 방앗간 쪽입니다.</p>'
        : '<p>발자국이 셀 수 없이 많습니다. 큰 짚신, 작은 짚신, 지팡이 자국, 강아지 발자국까지 있습니다.</p><p>모두 한 방향으로, 고을을 가로질러 암자까지 이어집니다.</p>',
      'track2',
    ),
  store2: () =>
    look(
      CASE.A ? '방앗간 뒤편' : '암자 뒤편',
      CASE.A
        ? '<p>거적을 들추니 자루가 쌓여 있습니다. “종자”라고 쓴 표 밑에 나라의 구휼미 도장이 비칩니다.</p><p>물표도 있습니다. “그믐에 쉰 석을 넘김. 박.”</p>'
        : '<p>쌀자루 백 개가 가지런히 쌓여 있습니다. 하나도 뜯기지 않았습니다. 들어 보니 생각보다 가볍습니다.</p><p>벽에는 숯으로 집집마다 식구 수와 몫이 적혀 있습니다. 맨 아래 줄은 “고개 너머 칠복네, 세 식구”입니다.</p>',
      'store2',
    ),
};
/* 장소별 조사할 것과 필요한 때 */
prop('chaff', '나루터 바닥', 5, 43.4, 1.5);
prop('boat2', '빈 구휼선', 5.6, 45.4, 1.8);
prop('track2', '눈 위의 자국', 0, 0, 1.2);
prop('store2', '쌓인 자루', 0, 0, 2.6);
const CID = { notice: 'hs', poem: 'hd' },
  open1 = (q) => {
    const c = CID[q.id] || q.id;
    return c in CASE.clue && (!has(c) || (q.id == 'ledger' && has('load') && !has('forge')));
  },
  live = (q) => (CID[q.id] || q.id) in CASE.clue && (!q.quiet || (has('dike4') && !has(q.id) && !G.flag[q.id]));
const pile = (() => {
  const k = new Kit();
  for (let i = 0; i < 18; i++) sack(k, -1.4 + (i % 6) * 0.56, ((i / 6) | 0) * 0.5, (i % 2) * 0.4, ((i % 3) - 1) * 0.08);
  const m = k.mesh();
  m.visible = false;
  S.add(m);
  return m;
})();
const prints = new T.InstancedMesh(
  new T.CircleGeometry(1, 10).rotateX(-PI / 2),
  new T.MeshStandardMaterial({ color: '#8496b3', roughness: 1 }),
  1800,
);
prints.count = 0;
prints.receiveShadow = true;
prints.frustumCulled = false;
S.add(prints);
function trail() {
  let n = 0;
  if (G.ch == 1) {
    const to = CASE.A ? [27.6, 26.4] : [14.6, -31.6],
      P = [[4.6, 42.6], ...route({ x: 4.6, y: 42.6 }, to)];
    let L = 0;
    const put = (x, z, a, w, l) => {
      if (n >= 1800) return;
      _m.compose(_v.set(x, 0.025, z), _q.setFromEuler(_e.set(0, a, 0)), new T.Vector3(w, 1, l));
      prints.setMatrixAt(n++, _m);
    };
    for (let i = 0; i < P.length - 1; i++) {
      const [a, b] = [P[i], P[i + 1]],
        d = Math.hypot(b[0] - a[0], b[1] - a[1]),
        ux = (b[0] - a[0]) / d,
        uz = (b[1] - a[1]) / d,
        an = Math.atan2(ux, uz);
      for (let s = 0; s < d; s += 0.5) {
        const x = a[0] + ux * s,
          z = a[1] + uz * s;
        if (L < 13 && (L += 0.5) >= 13) {
          const q = PROPS.find((q) => q.id == 'track2');
          q.x = x;
          q.z = z;
        }
        for (const o of [-0.42, 0.42]) put(x + uz * o, z - ux * o, an, 0.07, 0.32);
        const k = CASE.A ? 2 : 9;
        for (let j = 0; j < k; j++) {
          const o = (Math.random() - 0.5) * (CASE.A ? 2 : 4.2),
            f = Math.random() * 0.5,
            w = CASE.A ? 0.1 : 0.055 + Math.random() * 0.06;
          put(x + uz * o + ux * f, z - ux * o + uz * f, an + Math.random() * 0.4 - 0.2, w, w * 2);
        }
      }
    }
  }
  prints.count = n;
  prints.instanceMatrix.needsUpdate = true;
}
