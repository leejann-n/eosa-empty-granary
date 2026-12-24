// 게임을 연 브라우저를 돌려준다. 화면 그리기 루프는 멈추고 시험이 직접 시간을 돌린다.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const three = readFileSync(new URL('../node_modules/three/build/three.min.js', import.meta.url), 'utf8');
const page0 = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');

export async function open({ width = 1100, height = 700 } = {}) {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'],
  });
  const page = await browser.newPage({ viewport: { width, height } });
  page.setDefaultTimeout(60000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.stack || e)));
  await page.route('**/*', (r) => {
    const u = r.request().url();
    if (u.includes('three.min.js')) return r.fulfill({ body: three, contentType: 'text/javascript' });
    if (u === 'http://eosa.test/') return r.fulfill({ body: page0, contentType: 'text/html; charset=utf-8' });
    return r.abort();
  });
  await page.addInitScript(() => {
    window.__stop = 1;
    localStorage.setItem('eosa-quality', 'low');
    localStorage.setItem('eosa-tut', '1');
  });
  await page.goto('http://eosa.test/');
  await page.waitForFunction(() => window.village, null, { timeout: 90000 });

  const g = {
    browser,
    page,
    errors,
    run: (n = 1) =>
      page.evaluate((n) => {
        for (let i = 0; i < n; i++) window.village.step(0.05);
      }, n),
    hidden: (id) => page.evaluate((id) => document.getElementById(id).hidden, id),
    async next() {
      while (await page.locator('#ask .next:visible').count()) await page.click('#ask .next');
    },
    // answers: 숫자는 선택지 번호, 글자는 내밀 단서, 'admit'은 인정
    async flow(answers) {
      const left = [...answers];
      for (let i = 0; i < 700; i++) {
        if (!left.length) return;
        if (!(await g.hidden('sheet'))) {
          const a = left.shift();
          const q = typeof a === 'number' ? `#page [data-v="${a}"]` : a === 'admit' ? '#adm' : `#page [data-c="${a}"]`;
          await page.locator(q).click();
          await page.waitForTimeout(40);
        } else if (!(await g.hidden('talk'))) {
          await g.next();
          await page.waitForTimeout(30);
        } else {
          await g.run(2);
          await page.waitForTimeout(60);
        }
      }
      throw new Error('이야기가 멈췄습니다. 남은 선택: ' + JSON.stringify(left));
    },
    // 대화를 넘기며 다음 창이 뜰 때까지 기다린다
    async sheet() {
      for (let i = 0; i < 700; i++) {
        if (!(await g.hidden('sheet'))) return;
        if (!(await g.hidden('talk'))) await g.next();
        else await g.run(2);
        await page.waitForTimeout(50);
      }
      throw new Error('다음 창이 뜨지 않았습니다');
    },
    async accuse(who) {
      await page.evaluate((who) => {
        window.village.reveal(who, []);
      }, who);
    },
  };
  return g;
}
export const check = (ok, msg) => {
  if (!ok) throw new Error('실패: ' + msg);
  console.log('  통과:', msg);
};
