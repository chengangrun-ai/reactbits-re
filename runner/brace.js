/**
 * 稳健的花括号配对：跳过字符串、模板串、正则字面量和注释
 */
const REGEX_PREV = new Set(['(', ',', '=', ':', '[', '!', '&', '|', '?', '{', '}', ';', '\n', '+', '-', '*', '%', '<', '>', '~', '^']);

function regexAllowedAt(s, i) {
  // 往回找第一个非空白字符
  let j = i - 1;
  while (j >= 0 && /\s/.test(s[j])) j--;
  if (j < 0) return true;
  const c = s[j];
  if (REGEX_PREV.has(c)) return true;
  // 关键字后面允许正则
  const before = s.slice(Math.max(0, j - 12), j + 1);
  if (/(?:^|[^\w$])(return|typeof|instanceof|in|of|new|delete|void|case|do|else|yield|await)$/.test(before)) return true;
  return false;
}

function findMatchingBrace(s, open) {
  let depth = 0;
  let i = open;
  const n = s.length;
  while (i < n) {
    const c = s[i];
    if (c === '/' && s[i + 1] === '/') { while (i < n && s[i] !== '\n') i++; continue; }
    if (c === '/' && s[i + 1] === '*') { i += 2; while (i < n && !(s[i] === '*' && s[i + 1] === '/')) i++; i += 2; continue; }
    if (c === '/' && regexAllowedAt(s, i)) {
      // 正则字面量
      i++;
      let inClass = false;
      while (i < n) {
        const d = s[i];
        if (d === '\\') { i += 2; continue; }
        if (d === '[') inClass = true;
        else if (d === ']') inClass = false;
        else if (d === '/' && !inClass) { i++; break; }
        else if (d === '\n') break;   // 换行说明不是正则
        i++;
      }
      while (i < n && /[a-z]/.test(s[i])) i++;  // flags
      continue;
    }
    if (c === '"' || c === "'") {
      const q = c; i++;
      while (i < n) {
        if (s[i] === '\\') { i += 2; continue; }
        if (s[i] === q) { i++; break; }
        i++;
      }
      continue;
    }
    if (c === '`') {
      i++;
      while (i < n) {
        if (s[i] === '\\') { i += 2; continue; }
        if (s[i] === '`') { i++; break; }
        if (s[i] === '$' && s[i + 1] === '{') {
          const close = findMatchingBrace(s, i + 1);
          i = close < 0 ? n : close + 1;
          continue;
        }
        i++;
      }
      continue;
    }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) return i; }
    i++;
  }
  return -1;
}

function splitModules(text) {
  const marks = [];
  const re = /\{?(\d{1,6}):\(([a-z]),\s*([a-z]),\s*([a-z])(?:,[a-z])?\)=>\{/g;
  let m;
  while ((m = re.exec(text))) marks.push({ id: m[1], start: m.index, braceAt: m.index + m[0].length - 1 });
  const out = [];
  for (let i = 0; i < marks.length; i++) {
    const close = findMatchingBrace(text, marks[i].braceAt);
    const end = close < 0 ? (i + 1 < marks.length ? marks[i + 1].start : text.length) : close + 1;
    out.push({ id: marks[i].id, body: text.slice(marks[i].start, end) });
  }
  return out;
}

module.exports = { findMatchingBrace, splitModules };
