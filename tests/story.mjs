// 이야기 검사: 모든 판결 조합에서 단서를 얻을 수 있고, 공청의 고발마다 답이 있는지 확인한다.
import { open, check } from './browser.mjs';

const g = await open();
try {
  const r = await g.page.evaluate(() => {
    const v = window.village,
      bad = [],
      say = (m) => bad.length < 20 && bad.push(m);
    let combos = 0;
    // 방과 물건에서 얻는 단서
    const PROP = { notice: 'hs', poem: 'hd' },
      props = v.PROPS.map((p) => PROP[p.id] || p.id);
    const get = (f, V, i) => (typeof f === 'function' ? f(V) : f);
    const obtainable = (c, ch, V, away) => {
      const s = new Set(props.filter((p) => p in c.clue));
      for (const list of Object.values(v.HOT))
        for (const h of list) {
          const k = h.give && get(h.give[ch], V);
          if (k && k in c.clue) s.add(k);
        }
      if (ch === 0) s.add('shadow');
      if (ch === 2) s.add('writ');
      for (let n = 0; n < 6; n++)
        c.folk.forEach((f, i) => {
          if (away.has(i)) return;
          // 장부는 무게를 알고 나서 다시 보면 새 단서가 된다
          if (s.has('ledger') && s.has('load')) s.add('forge');
          for (const t of f.topics) if (t.give && (!t.need || s.has(t.need))) s.add(t.give);
          for (const [k, a] of Object.entries(f.show)) if (a.give && s.has(k)) s.add(a.give);
        });
      return s;
    };
    const lint = (c, name) => {
      if (c.folk.length !== v.WHO.length && c.folk.length < 15) say(name + ': 인물 수가 맞지 않음');
      c.folk.forEach((f, i) => {
        for (const t of f.topics) {
          if (t.give && !(t.give in c.clue)) say(`${name}: ${i}번 인물이 없는 단서 ${t.give}를 줌`);
          if (t.need && !(t.need in c.clue)) say(`${name}: ${i}번 인물이 없는 단서 ${t.need}를 요구`);
          if (t.a && t.a.some((x) => !x || /undefined|NaN/.test(x))) say(`${name}: ${i}번 인물의 빈 대사`);
        }
        for (const k of Object.keys(f.show)) if (!(k in c.clue)) say(`${name}: ${i}번 인물이 없는 단서 ${k}에 반응`);
      });
    };
    lint(v.CH1, '가을');
    const a1 = obtainable(v.CH1, 0, null, new Set());
    for (const k of Object.keys(v.CH1.clue)) if (!a1.has(k)) say('가을에 얻을 수 없는 단서: ' + k);
    for (let T = 0; T < 5; T++)
      for (let C = 0; C < 3; C++)
        for (let S = 0; S < 3; S++)
          for (const X of [[], [2], [10], [1, 7]]) {
            if (T === 4 && (C || !X.length)) continue;
            const V = { T, C, S, X },
              A = C === 0,
              c2 = v.ch2(V),
              n = JSON.stringify(V);
            lint(c2, '겨울 ' + n);
            for (const o of A
              ? [
                  [true, 0],
                  [true, 1],
                  [false, 0],
                ]
              : [
                  [true, 0],
                  [true, 1],
                  [true, 2],
                ]) {
              combos++;
              const V3 = { ...V, J: { A, ok: o[0], j: o[1] } };
              V3.sc =
                [-1, 2, 1, 0, -2][T] + C + [0, 1, -1][S] - X.length + (!o[0] ? -4 : A ? [1, 3][o[1]] : [-2, 3, S === 1 ? 2 : 0][o[1]]);
              const c3 = v.ch3(V3),
                away = new Set([12]);
              lint(c3, '봄 ' + JSON.stringify(V3));
              if (T === 0) away.add(3);
              if (S === 0) away.add(6);
              if (!A && o[1] === 0) away.add(1);
              const s = obtainable(c3, 2, V3, away);
              v.CHARGE(V3).forEach((q, i) => {
                if (!q.ok.some((k) => k === 'admit' || s.has(k))) say(`봄 ${JSON.stringify(V3)}: ${i + 1}번째 고발에 답이 없음`);
              });
              if (!s.has('bill3')) say('봄: 도장의 주인을 밝힐 수 없음 ' + JSON.stringify(V3));
              if (v.CHARGE(V3).some((q) => /undefined|을\(를\)/.test(q.q))) say('봄: 고발 글이 깨짐');
            }
          }
    let codes = 0;
    for (let i = 0; i < 5000; i++) {
      const d = [5, 3, 3, 6, 3, 2, 11, 4].map((m) => Math.floor(Math.random() * m)),
        e = v.decode(v.encode(d));
      if (!e || e.join() !== d.join()) codes++;
    }
    const lore = v.LORE.filter((l) => !/^https:\/\//.test(l.s[1])).length;
    return { bad, combos, codes, lore };
  });
  r.bad.forEach((b) => console.log('  문제:', b));
  check(!r.bad.length, `판결 조합 ${r.combos}가지의 대사, 단서, 고발`);
  check(!r.codes, '판결 암호 5000개를 되돌리기');
  check(!r.lore, '견문록의 모든 출처 링크');
  check(!g.errors.length, '스크립트 오류 없음 ' + (g.errors[0] || ''));
} finally {
  await g.browser.close();
}
