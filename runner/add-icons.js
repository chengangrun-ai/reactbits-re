const fs = require('fs');
const path = require('path');
const p = path.join('C:/Cami chan/dsh工作塔台/reactbits-app', 'components', 'icons.tsx');
let t = fs.readFileSync(p, 'utf8');

// 需要新增的图标
const NEED = [
  ['EyeOff', 'EyeOffIcon'],
  ['Trash2', 'TrashIcon'],
  ['Undo2', 'UndoIcon'],
  ['Redo2', 'RedoIcon'],
  ['Plus', 'PlusIcon'],
  ['ArrowUpRight', 'ArrowUpRightIcon'],
];

// 加进 import
const toAdd = NEED.filter(([a]) => !new RegExp(`\\b${a} as ${NEED.find(x => x[0] === a)[1]}\\b`).test(t));
if (toAdd.length) {
  t = t.replace(/} from 'lucide-react';/, toAdd.map(([a, b]) => `  ${a} as ${b},`).join('\n') + "\n} from 'lucide-react';");
}

// 加进 export
const exportBlock = t.match(/export \{([\s\S]*?)\};/);
if (exportBlock) {
  let names = exportBlock[1];
  for (const [, b] of toAdd) {
    if (!names.includes(b)) names = names.replace(/\n\};?$/, '') + `\n  ${b},\n`;
    else continue;
  }
  // 简单追加
  const missing = toAdd.map(([, b]) => b).filter(b => !exportBlock[1].includes(b));
  if (missing.length) {
    t = t.replace(/export \{([\s\S]*?)\};/, (m, inner) => `export {${inner.replace(/\s*$/, '')}\n  ${missing.join(',\n  ')},\n};`);
  }
}

fs.writeFileSync(p, t);
console.log('已补图标:', toAdd.map(x => x[1]).join(', ') || '（无需新增）');
console.log('Undo 在文件里:', /UndoIcon/.test(t), '| PlusIcon:', /PlusIcon/.test(t));