// Samler alle tegninger i drawings/ til v1/feed.json, som Pixelpalet-appen henter.
// Brug: node tools/build.js            (bygger alt)
//       node tools/build.js --check    (tjekker kun, skriver intet)
// Hver fil hedder drawings/ÅÅÅÅ-MM-DD.js (udgivelsesdatoen) og sætter PICS = [3 tegninger].
// Den sidste tegning hver dag er betalt (paid: true), de to første er gratis.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LANGS = ['da', 'en', 'de', 'fr', 'es', 'pt', 'sv', 'nb', 'ja', 'ko'];
const ENGINE = fs.readFileSync(path.join(ROOT, 'engine', 'engine.js'), 'utf8');
const CHECK = process.argv.includes('--check');

function compile(def) {
  const G = def.draw();
  if (!G || !Array.isArray(G.g) || !G.w || !G.h) throw new Error('draw() skal returnere et canvasGrid');
  const cells0 = G.g.map(norm);
  const counts = {};
  cells0.forEach(c => { counts[c] = (counts[c] || 0) + 1; });
  const palette = Object.keys(counts).sort((a, b) => lum(b) - lum(a));
  const idx = {};
  palette.forEach((c, i) => { idx[c] = i; });
  return { w: G.w, h: G.h, palette, cells: cells0.map(c => idx[c]) };
}
// norm og lum findes i motoren; hent dem herind
const { norm, lum } = new Function(ENGINE + '\nreturn {norm, lum};')();

function rle(cells) {
  const out = [];
  for (let i = 0; i < cells.length;) {
    let j = i;
    while (j < cells.length && cells[j] === cells[i]) j++;
    const n = j - i;
    out.push(n > 1 ? cells[i].toString(36) + '*' + n.toString(36) : cells[i].toString(36));
    i = j;
  }
  return out.join(',');
}

const errors = [];
const items = [];
const seen = new Set();
const files = fs.readdirSync(path.join(ROOT, 'drawings')).filter(f => /^\d{4}-\d{2}-\d{2}\.js$/.test(f)).sort();

for (const f of files) {
  const date = f.slice(0, 10);
  const src = fs.readFileSync(path.join(ROOT, 'drawings', f), 'utf8');
  let defs;
  try {
    defs = new Function(ENGINE + '\nlet PICS = [];\n' + src + '\nreturn PICS;')();
  } catch (e) { errors.push(`${f}: kunne ikke køre (${e.message})`); continue; }
  if (!Array.isArray(defs) || defs.length !== 3) { errors.push(`${f}: skal have præcis 3 tegninger`); continue; }
  defs.forEach((d, i) => {
    const id = `${date}-${'abc'[i]}`;
    const where = `${f} #${i + 1}`;
    if (!!d.paid !== (i === 2)) errors.push(`${where}: kun den 3. tegning må være betalt`);
    for (const L of LANGS) if (!d.title || typeof d.title[L] !== 'string' || !d.title[L].trim()) errors.push(`${where}: mangler titel på ${L}`);
    let c;
    try { c = compile(d); } catch (e) { errors.push(`${where}: ${e.message}`); return; }
    if (c.w < 24 || c.h < 24 || c.w > 96 || c.h > 96) errors.push(`${where}: størrelse ${c.w}×${c.h} (24–96)`);
    if (c.palette.length < 5 || c.palette.length > 40) errors.push(`${where}: ${c.palette.length} farver (5–40)`);
    const tiny = c.palette.filter((_, k) => c.cells.filter(v => v === k).length < 2);
    if (tiny.length) errors.push(`${where}: farver med under 2 felter: ${tiny.join(' ')}`);
    if (seen.has(id)) errors.push(`${where}: id findes allerede`);
    seen.add(id);
    items.push({ id, release: date, order: i, paid: i === 2, theme: d.theme || '', title: d.title, w: c.w, h: c.h, palette: c.palette, cells: rle(c.cells) });
  });
}

if (errors.length) {
  console.error('FEJL:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`${items.length} tegninger fra ${files.length} dage er OK`);
if (!CHECK) {
  const feed = { version: 1, generated: new Date().toISOString(), items };
  fs.mkdirSync(path.join(ROOT, 'v1'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'v1', 'feed.json'), JSON.stringify(feed));
  console.log('Skrev v1/feed.json', (fs.statSync(path.join(ROOT, 'v1', 'feed.json')).size / 1024).toFixed(1) + ' KB');
}
