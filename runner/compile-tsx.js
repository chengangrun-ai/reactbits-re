// 用 esbuild 真正编译全部反编译产出，证明是可构建的代码
const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

const DIR = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx';
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.tsx')) files.push(p);
  }
})(DIR);

(async () => {
  let ok = 0, bad = 0;
  const errs = [];
  for (const f of files) {
    const src = fs.readFileSync(f, 'utf8');
    try {
      await esbuild.transform(src, { loader: 'tsx', jsx: 'automatic', target: 'es2020' });
      ok++;
    } catch (e) {
      bad++;
      errs.push({ file: path.relative(DIR, f), msg: (e.errors?.[0]?.text || String(e)).slice(0, 100) });
    }
  }
  console.log(`esbuild 编译: 通过 ${ok}, 失败 ${bad}  (共 ${files.length})`);
  if (errs.length) {
    console.log('\n失败:');
    errs.slice(0, 20).forEach(e => console.log('  ', e.file, '::', e.msg));
  }
  fs.writeFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/esbuild-report.json', JSON.stringify({ ok, bad, errs }, null, 1));
})();
