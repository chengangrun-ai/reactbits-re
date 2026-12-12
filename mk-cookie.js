const fs = require('fs');

const raw = fs.readFileSync('signup.json', 'utf8');
const json = JSON.parse(raw.slice(0, raw.lastIndexOf('\nHTTP:')));
const access = json.access_token;
const refresh = json.refresh_token;
const email = json.user.email;

// @supabase/ssr stores session as base64-<base64url(json)>
const session = {
  access_token: access,
  token_type: 'bearer',
  expires_in: 3600,
  expires_at: json.expires_at,
  refresh_token: refresh,
  user: json.user,
};
const b64 = 'base64-' + Buffer.from(JSON.stringify(session)).toString('base64url');
const ref = 'njtskxjkauggedwwfcos';
const cookieName = `sb-${ref}-auth-token`;

fs.writeFileSync('session.json', JSON.stringify({ email, access, refresh, cookieName, cookieValue: b64 }, null, 2));

// chunk at 3180 chars as @supabase/ssr does
const MAX = 3180;
const chunks = [];
if (b64.length <= MAX) chunks.push([cookieName, b64]);
else {
  for (let i = 0; i * MAX < b64.length; i++) chunks.push([`${cookieName}.${i}`, b64.slice(i * MAX, (i + 1) * MAX)]);
}
const cookieHeader = chunks.map(([k, v]) => `${k}=${v}`).join('; ');
fs.writeFileSync('cookie.txt', cookieHeader);
console.log('email', email);
console.log('cookieName', cookieName, 'len', b64.length, 'chunks', chunks.length);
console.log('cookie header bytes', cookieHeader.length);
