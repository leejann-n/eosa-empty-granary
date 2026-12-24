// 자동 플레이: 가을부터 여름 결말까지 실제 화면을 눌러 끝낸다.
import { open, check } from './browser.mjs';

const g = await open();
const { page } = g;
const title = () => page.innerText('#page h2');
const V = () => page.evaluate(() => window.village.V);
try {
  console.log('가을');
  await page.click('#go0');
  await g.flow([0]);
  check((await page.evaluate(() => window.village.G.on)) === true, '이야기 시작');
  await page.evaluate(() => window.village.gain('measure'));
  await g.accuse([3, 12]);
  await g.flow([1, 1, 1]);
  await g.sheet();
  check((await title()).includes('1장의 기록'), '훈장과 이방을 함께 밝힘');
  await g.flow([0, 0]);
  check((await V()).C === 2 && (await V()).T === 1, '판결이 겨울로 이어짐');

  console.log('겨울');
  await g.accuse([14]);
  await g.flow([1]);
  await g.sheet();
  check((await title()).includes('2장의 기록'), '마을 사람들이 앞으로 나섬');
  await g.flow([0, 0]);

  console.log('봄');
  await page.evaluate(() => ['tw', 'sack3', 'pw', 'bill3'].forEach((c) => window.village.gain(c)));
  await page.evaluate(() => {
    window.village.trial();
  });
  await g.flow(['tw', 'sack3', 'pw', 'bill3', 1]);
  await g.sheet();
  check((await V()).E.caught === true, '고발을 모두 뒤집고 진짜 고발인을 밝힘');
  await g.flow([0, 0]);

  console.log('여름');
  await page.evaluate(() => {
    window.village.SK.forEach((k) => {
      window.village.G.clues.push(k.id);
      window.village.G.flag[k.id] = 1;
    });
    window.village.storm();
  });
  await g.sheet();
  check((await title()) === '가득 찬 곳간', '둑을 지키고 마지막 결말에 도착');
  check(/판결 암호는\s*[가-힣]{5}/.test(await page.innerText('#page')), '판결 암호가 나옴');
  check(!g.errors.length, '스크립트 오류 없음 ' + (g.errors[0] || ''));
} finally {
  await g.browser.close();
}
