/*
 * wasm-bindgen 이 만든 두 파일(JS 연결 코드 + .wasm)을 스크립트 하나로 합칩니다.
 *
 *   node wasm/bundle.js <wasm-bindgen 출력 폴더> <결과 파일>
 *
 * .wasm 을 따로 두면 fetch 로 받아야 하는데, 브라우저는 file:// 에서 fetch 를 막습니다.
 * 이 앱은 index.html 을 그냥 더블클릭해도 열리는 게 장점이라 base64 로 품어 둡니다.
 */
const fs = require('fs');
const path = require('path');
const [dir, out] = process.argv.slice(2);

const glue = fs.readFileSync(path.join(dir, 'kopi_order.js'), 'utf8');
const wasm = fs.readFileSync(path.join(dir, 'kopi_order_bg.wasm'));

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, `/* 자동 생성 파일입니다. 고치려면 wasm/src 를 고치고 npm run build:wasm 을 실행하세요 */
${glue}
wasm_bindgen.ready = wasm_bindgen({
  module_or_path: Uint8Array.from(atob('${wasm.toString('base64')}'), c => c.charCodeAt(0))
});
`);
console.log(`${out}  (wasm ${(wasm.length / 1024).toFixed(1)}KB, 합친 파일 ${(fs.statSync(out).size / 1024).toFixed(1)}KB)`);
