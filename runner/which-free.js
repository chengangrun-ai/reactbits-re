const fs = require('fs');
const path = require('path');
const DIR = 'C:/Cami chan/dsh工作塔台/reactbits-re/agentkit-dump';

for (const f of fs.readdirSync(DIR).filter(x => x.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
  const free = /Free, no licence required/i.test(d.text);
  const gated = /Pro or Ultimate|Unlock|Sign in/i.test(d.text);
  // 元信息：N sections / N words / vX
  const meta = (d.text.match(/(\w+)·([^·\n]{0,30})·(\d+) sections·([\d,]+) words·(v[\d.]+)/) || [])[0] || '';
  console.log(`${free ? 'FREE ' : '     '}${f.padEnd(34)} text=${String(d.text.length).padStart(6)} pre=${String(d.pres.length).padStart(2)}  ${meta.replace(/\n/g, ' ').slice(0, 60)}`);
}