const { put, list } = require('@vercel/blob');
const PATH = 'lista-casa/state.json';
const MAX = 600;
const str = (v, n) => String(v == null ? '' : v).slice(0, n);
const pri = v => ([1, 2, 3].includes(Number(v)) ? Number(v) : 2);
const num = v => (typeof v === 'number' && isFinite(v) ? v : null);

function cleanCompra(d, base) {
  const o = Object.assign({}, base);
  if ('nombre' in d) o.nombre = str(d.nombre, 80);
  if ('categoria' in d) o.categoria = str(d.categoria, 30);
  if ('prioridad' in d) o.prioridad = pri(d.prioridad);
  if ('precio' in d) o.precio = num(d.precio);
  if ('negocio' in d) o.negocio = str(d.negocio, 40);
  if ('comprado' in d) o.comprado = !!d.comprado;
  if ('creado' in d) o.creado = num(d.creado) || Date.now();
  if ('hechoEn' in d) o.hechoEn = num(d.hechoEn);
  return o;
}
function cleanTarea(d, base) {
  const o = Object.assign({}, base);
  if ('texto' in d) o.texto = str(d.texto, 120);
  if ('persona' in d) o.persona = d.persona === 'mau' ? 'mau' : 'cyn';
  if ('prioridad' in d) o.prioridad = pri(d.prioridad);
  if ('hecha' in d) o.hecha = !!d.hecha;
  if ('creado' in d) o.creado = num(d.creado) || Date.now();
  if ('hechoEn' in d) o.hechoEn = num(d.hechoEn);
  return o;
}
const CLEAN = { compras: cleanCompra, tareas: cleanTarea };

async function load() {
  const { blobs } = await list({ prefix: PATH, limit: 1 });
  if (!blobs.length) return { rev: 0, compras: [], tareas: [] };
  const r = await fetch(blobs[0].url + '?t=' + Date.now(), { cache: 'no-store' });
  if (!r.ok) throw new Error('read ' + r.status);
  const s = await r.json();
  return { rev: s.rev || 0, compras: s.compras || [], tareas: s.tareas || [] };
}
async function save(s) {
  await put(PATH, JSON.stringify(s), {
    access: 'public', addRandomSuffix: false, allowOverwrite: true,
    contentType: 'application/json', cacheControlMaxAge: 60,
  });
}
function apply(s, op) {
  const col = op && op.col;
  if (!CLEAN[col]) return;
  const arr = s[col];
  const id = str(op.id, 64);
  if (op.op === 'add' && op.item && typeof op.item === 'object') {
    const iid = str(op.item.id, 64);
    if (!iid || arr.some(i => i.id === iid) || arr.length >= MAX) return;
    arr.push(CLEAN[col](op.item, { id: iid }));
  } else if (op.op === 'upd' && op.patch && typeof op.patch === 'object') {
    const i = arr.findIndex(x => x.id === id);
    if (i >= 0) arr[i] = CLEAN[col](op.patch, arr[i]);
  } else if (op.op === 'del') {
    const i = arr.findIndex(x => x.id === id);
    if (i >= 0) arr.splice(i, 1);
  } else if (op.op === 'clr' && Array.isArray(op.ids)) {
    const ids = new Set(op.ids.map(x => str(x, 64)));
    s[col] = arr.filter(x => !ids.has(x.id));
  }
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') return res.status(200).json(await load());
    if (req.method === 'POST') {
      const ops = Array.isArray(req.body && req.body.ops) ? req.body.ops.slice(0, 50) : [];
      const s = await load();
      ops.forEach(o => apply(s, o));
      s.rev = (s.rev || 0) + 1;
      await save(s);
      return res.status(200).json(s);
    }
    return res.status(405).json({ error: 'method' });
  } catch (e) {
    return res.status(500).json({ error: 'server' });
  }
};
