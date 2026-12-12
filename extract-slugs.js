const fs = require('fs');
const t = fs.readFileSync('chunks/18543-d8ef138869de44dd.js', 'utf8');
const slugs = [...t.matchAll(/slug:"([a-z0-9\-]+)"/g)].map(x => x[1]);
const uniq = [...new Set(slugs)];
console.log('count', uniq.length);
console.log(uniq.join('\n'));
fs.writeFileSync('slugs-all.txt', uniq.join('\n'));

// Also dump the template array region
const idx = t.indexOf('IT:()=>n');
console.log('--- region around IT ---');
console.log(t.slice(idx - 200, idx + 300));
