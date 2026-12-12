// Extract every paid component / block / app-ui source from the mirrored docs chunks.
// Each chunk is a webpack module containing the real implementation as minified React.
// We emit beautified TSX-ish source per slug.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const mirror = path.join(ROOT, 'mirror-pro');
const chunkDir = path.join(mirror, '_next/static/chunks');
const outRoot = path.join(ROOT, 'extracted');

// ---- metadata (slugs, names, categories) from the data chunk ----
function loadMeta() {
  const t = fs.readFileSync(path.join(chunkDir, '18543-d8ef138869de44dd.js'), 'utf8');
  const meta = { components: [], blocks: [], appui: [] };
  const grab = (marker, key) => {
    const start = t.indexOf(marker);
    if (start < 0) return [];
    const i = t.indexOf('[', start);
    let depth = 0, end = -1;
    for (let j = i; j < t.length; j++) {
      const c = t[j];
      if (c === '[' || c === '{') depth++;
      else if (c === ']' || c === '}') { depth--; if (depth === 0) { end = j; break; } }
    }
    try { return eval(t.slice(i, end + 1)); } catch (e) { console.error('meta parse fail', marker, e.message); return []; }
  };
  meta.components = grab('let a=[{name:"Staggered Text"');
  meta.blocks = grab('r=[{name:"Hero Section"');
  meta.appui = grab('s=[{name:"AI Chat"');
  return meta;
}

// ---- slug -> demo chunk from docs pages ----
function loadSlugChunkMap() {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'slug-chunk-map.json'), 'utf8'));
  return m;
}

// ---- light beautifier for minified webpack module ----
function beautify(src) {
  let s = src;
  // newline after ; { } at top level-ish
  s = s.replace(/;/g, ';\n').replace(/\{/g, '{\n').replace(/\}/g, '\n}').replace(/,/g, ',\n');
  // collapse excessive blank lines
  s = s.replace(/\n{3,}/g, '\n\n');
  return s;
}

function main() {
  const meta = loadMeta();
  const map = loadSlugChunkMap();
  fs.mkdirSync(outRoot, { recursive: true });

  const stats = { components: 0, blocks: 0, appui: 0, missing: [] };

  const emit = (kind, slug, entry, chunkFiles) => {
    const dir = path.join(outRoot, kind, slug);
    fs.mkdirSync(dir, { recursive: true });
    const parts = [];
    for (const cf of chunkFiles) {
      const p = path.join(chunkDir, cf);
      if (!fs.existsSync(p)) { stats.missing.push({ slug, chunk: cf }); continue; }
      const raw = fs.readFileSync(p, 'utf8');
      parts.push(`// ---- chunk ${cf} (${raw.length} bytes) ----\n` + beautify(raw));
    }
    if (!parts.length) { stats.missing.push({ slug, chunk: chunkFiles.join(',') }); return false; }
    const header = `/**\n * ${entry.name}\n * ${entry.description || ''}\n * slug: ${slug}\n * tier: ${entry.tier || 'starter'}\n * category: ${entry.category || ''}\n * Extracted from React Bits Pro docs bundle (offline copy).\n */\n`;
    fs.writeFileSync(path.join(dir, 'source.js'), header + parts.join('\n\n'), 'utf8');
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ slug, kind, ...entry }, null, 2), 'utf8');
    return true;
  };

  for (const c of meta.components) {
    const key = `/docs/components/${c.slug}`;
    const chunks = map[key];
    if (!chunks) { stats.missing.push({ slug: c.slug, chunk: 'no-map' }); continue; }
    if (emit('components', c.slug, c, chunks)) stats.components++;
  }

  // blocks + app-ui: no per-page demo chunk, they live in shared chunk(s). Search by content.
  const allChunks = fs.readdirSync(chunkDir).filter(f => f.endsWith('.js'));
  const chunkText = new Map();
  for (const f of allChunks) {
    try { chunkText.set(f, fs.readFileSync(path.join(chunkDir, f), 'utf8')); } catch {}
  }
  const findChunk = needles => {
    const hits = new Set();
    for (const [f, t] of chunkText) {
      if (needles.some(n => t.includes(n))) hits.add(f);
    }
    return [...hits];
  };

  const handleList = (kind, list) => {
    for (const item of list) {
      // build search needles from variants' descriptions (distinctive text) or name
      const variants = item.variants || [];
      const needles = [];
      for (const v of variants.slice(0, 2)) if (v.description && v.description.length > 12) needles.push(v.description.slice(0, 24));
      if (item.description && item.description.length > 12) needles.push(item.description.slice(0, 24));
      const chunks = needles.length ? findChunk(needles) : [];
      if (!chunks.length) { stats.missing.push({ slug: item.slug, chunk: 'no-content-match', kind }); continue; }
      if (emit(kind, item.slug, item, chunks.slice(0, 4))) stats[kind === 'blocks' ? 'blocks' : 'appui']++;
    }
  };
  if (meta.blocks.length) handleList('blocks', meta.blocks);
  if (meta.appui.length) handleList('appui', meta.appui);

  fs.writeFileSync(path.join(ROOT, 'extract-stats.json'), JSON.stringify(stats, null, 1));
  console.log('components', stats.components, 'blocks', stats.blocks, 'appui', stats.appui, 'missing', stats.missing.length);
}
main();
