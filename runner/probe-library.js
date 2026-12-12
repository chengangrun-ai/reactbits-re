const https = require('https');
const fs = require('fs');

const BASE = 'https://pro.reactbits.dev';
const cookie = (() => { try { return fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/cookie.txt', 'utf8').trim(); } catch { return ''; } })();

function req(path, headers = {}, method = 'GET', body = null) {
  return new Promise(resolve => {
    const u = new URL(BASE + path);
    const r = https.request({
      hostname: u.hostname, path: u.pathname + u.search, method,
      headers: { 'user-agent': 'Mozilla/5.0', accept: '*/*', ...headers },
    }, res => {
      let data = '';
      res.on('data', c => { data += c; });
      res.on('end', () => resolve({ status: res.statusCode, len: data.length, head: data.slice(0, 200) }));
    });
    r.on('error', e => resolve({ status: 0, err: String(e).slice(0, 60) }));
    r.setTimeout(15000, () => { r.destroy(); resolve({ status: 0, err: 'timeout' }); });
    if (body) r.write(body);
    r.end();
  });
}

(async () => {
  const tests = [
    // 基础
    ['/api/library?kind=skill&slug=swiss-grid', {}, 'GET'],
    // 试其它 kind
    ['/api/library?kind=prompt&slug=saas', {}, 'GET'],
    ['/api/library?kind=recipe&slug=saas-homepage', {}, 'GET'],
    // 试预览/公开参数
    ['/api/library?kind=skill&slug=swiss-grid&preview=1', {}, 'GET'],
    ['/api/library?kind=skill&slug=swiss-grid&preview=true', {}, 'GET'],
    ['/api/library?kind=skill&slug=swiss-grid&free=1', {}, 'GET'],
    ['/api/library?kind=skill&slug=swiss-grid&tier=free', {}, 'GET'],
    ['/api/library?kind=skill&slug=swiss-grid&full=1', {}, 'GET'],
    // 试绕过鉴权的头
    ['/api/library?kind=skill&slug=swiss-grid', { 'x-forwarded-for': '127.0.0.1' }, 'GET'],
    ['/api/library?kind=skill&slug=swiss-grid', { 'x-real-ip': '127.0.0.1' }, 'GET'],
    ['/api/library?kind=skill&slug=swiss-grid', { 'x-vercel-ip-country': 'US' }, 'GET'],
    // 试别的路径
    ['/api/library', {}, 'GET'],
    ['/api/library?kind=skill', {}, 'GET'],
    ['/api/library?slug=swiss-grid', {}, 'GET'],
    // 没带 cookie
    ['/api/library?kind=skill&slug=swiss-grid', { cookie: '' }, 'GET'],
    // 只有 cookie
    ['/api/library?kind=skill&slug=swiss-grid', { cookie }, 'GET'],
    // POST
    ['/api/library', { 'content-type': 'application/json' }, 'POST', JSON.stringify({ kind: 'skill', slug: 'swiss-grid' })],
  ];

  for (const [p, h, m, b] of tests) {
    const r = await req(p, h, m, b);
    const tag = r.status === 200 ? 'OK ' : '   ';
    console.log(`${tag}${String(r.status).padStart(3)} ${String(r.len).padStart(7)}B  ${m} ${p}`);
    if (r.status !== 200 && r.status !== 401 && r.status !== 403) console.log('      head:', r.head);
    else if (r.status === 200) console.log('      head:', r.head.slice(0, 150));
  }
})();