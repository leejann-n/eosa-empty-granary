// src/order.json 순서대로 이어 붙여 dist/index.html 한 파일을 만든다.
import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import { createServer } from 'node:http';

const root = new URL('.', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

export function build() {
  const files = JSON.parse(read('src/order.json'));
  const body = files.map((f) => `/* ===== src/${f} ===== */\n${read('src/' + f)}`).join('\n');
  const js = `{
const $ = (id) => document.getElementById(id), T = window.THREE;
if (!T) {
  $('load').textContent = '3D 라이브러리를 불러오지 못했습니다. 새로고침해 주세요.';
} else if (!document.createElement('canvas').getContext('webgl2')) {
  $('load').textContent = '이 브라우저에서는 3D 화면을 열 수 없습니다. 최신 크롬이나 사파리로 열어 주세요.';
} else {
${body}
}
}`;
  // 치환 문자열의 $ 해석을 막으려고 함수로 넘긴다
  const html = read('src/index.html')
    .replace('/*__CSS__*/', () => read('src/styles.css'))
    .replace('/*__JS__*/', () => js);
  mkdirSync(new URL('dist/', root), { recursive: true });
  writeFileSync(new URL('dist/index.html', root), html);
  // 제작기 페이지는 그대로 복사한다: 주소 뒤에 /portfolio/
  cpSync(new URL('portfolio/', root), new URL('dist/portfolio/', root), { recursive: true });
  return { files: files.length, bytes: Buffer.byteLength(html) };
}

if (process.argv[1]?.endsWith('build.mjs')) {
  const r = build();
  console.log(`dist/index.html 생성: 소스 ${r.files}개, ${(r.bytes / 1024).toFixed(0)} KB`);
  if (process.argv.includes('--serve')) {
    createServer((_, res) => {
      build();
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      res.end(read('dist/index.html'));
    }).listen(5173, '127.0.0.1', () => console.log('http://localhost:5173 (새로고침할 때마다 다시 빌드)'));
  }
}
