// IMPARE v5.3 — scripts/validate.mjs
// Validaciones V1–V9 del diseño del catálogo (diseno-catalogo.md §2.4).
// Sin dependencias: solo node:fs / node:path. Cualquier fallo (V1–V7, V9)
// detiene el build antes de escribir nada; V8 es solo aviso.
// Uso: node scripts/validate.mjs  (o importado por build.mjs).
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const RESERVED_SLUGS = ['index', 'collection', 'finder', 'atelier', 'firma',
  'proyectos', 'proyecto-220i', 'proyecto-x5-x6', 'aviso-privacidad', 'terminos', '404'];

// Copy prohibido en texto visible (todo menos alt): diseño §2.4 V6.
export const FORBIDDEN_VISIBLE = [
  /foto real/i, /raya roja en las 12/i, /mauricio/i, /edgard/i,
  /\bmódulo\b/i, /\bmodulo\b/i, /\bkit\b/i, /\badaptador\b/i,
  /bolsa de aire/i, /bolsas de aire/i,
];
// Cantidades fijas prohibidas (diseño §4.6, grupos A–F; el grupo G se conserva).
export const FORBIDDEN_QUANTITIES = [
  /cuatro volantes/i, /los cuatro/i, /four wheels/i, /all four/i,
  /los otros tres/i, /the other three/i, /frente a los otros/i,
  /against the other three/i, /dos cabinas/i, /two cabins/i,
  /\d\s*\/\s*4/, /tres principios/i, /three principles/i,
];

export function fail(code, msg) {
  throw new Error(`${code}: ${msg}`);
}

export function checkVisibleText(text, where) {
  if (typeof text !== 'string') return;
  for (const re of FORBIDDEN_VISIBLE) {
    if (re.test(text)) fail('V6', `copy prohibido (${re}) en ${where}: «${text.slice(0, 80)}»`);
  }
  for (const re of FORBIDDEN_QUANTITIES) {
    if (re.test(text)) fail('V6', `cantidad fija (${re}) en ${where}: «${text.slice(0, 80)}»`);
  }
}

export function checkLocalized(obj, where) {
  if (obj == null || typeof obj !== 'object') fail('V7', `falta objeto {es,en} en ${where}`);
  if (!obj.es || typeof obj.es !== 'string' || !obj.es.trim()) fail('V7', `falta texto ES en ${where}`);
  if (!obj.en || typeof obj.en !== 'string' || !obj.en.trim()) fail('V7', `falta texto EN en ${where}`);
  return obj;
}

// --- Dimensiones reales de un WebP (VP8X / VP8 lossy / VP8L), sin dependencias. ---
export function webpDimensions(buf, where) {
  if (buf.length < 12 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') {
    fail('V3', `${where}: no es un WebP válido`);
  }
  let off = 12;
  while (off + 8 <= buf.length) {
    const tag = buf.toString('ascii', off, off + 4);
    const size = buf.readUInt32LE(off + 4);
    const data = off + 8;
    if (tag === 'VP8X') {
      const w = buf.readUIntLE(data + 4, 3) + 1;
      const h = buf.readUIntLE(data + 7, 3) + 1;
      return { width: w, height: h };
    }
    if (tag === 'VP8 ') {
      const w = buf.readUInt16LE(data + 6) & 0x3fff;
      const h = buf.readUInt16LE(data + 8) & 0x3fff;
      return { width: w, height: h };
    }
    if (tag === 'VP8L') {
      const b = buf.readUInt32LE(data + 1);
      const w = (b & 0x3fff) + 1;
      const h = ((b >> 14) & 0x3fff) + 1;
      return { width: w, height: h };
    }
    off = data + size + (size % 2);
  }
  fail('V3', `${where}: no se halló chunk VP8X/VP8/VP8L`);
}

export function loadCatalog(root) {
  const path = join(root, 'data', 'catalog.json');
  let raw;
  try {
    raw = readFileSync(path, 'utf8');
  } catch (e) {
    fail('V1', `no se pudo leer data/catalog.json: ${e.message}`);
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    fail('V1', `data/catalog.json no es JSON válido: ${e.message}`);
  }
}

// Extrae DICT.es / DICT.en de i18n.js (mismo formato que el parseo de QA).
export function parseI18nDicts(i18nText) {
  const out = {};
  for (const lang of ['es', 'en']) {
    const start = i18nText.indexOf(`"${lang}": {`);
    if (start === -1) fail('V7', `i18n.js sin bloque "${lang}"`);
    const end = lang === 'es' ? i18nText.indexOf('"en": {', start) : i18nText.indexOf('var META', start);
    const block = i18nText.slice(start, end);
    const dict = {};
    const re = /^\s*"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"\s*,?\s*$/gm;
    for (const m of block.matchAll(re)) {
      dict[JSON.parse(`"${m[1]}"`)] = JSON.parse(`"${m[2]}"`);
    }
    out[lang] = dict;
  }
  return out;
}

export function validateCatalog(catalog, root, i18n = null) {
  const warnings = [];
  const isTest = (id) => id.startsWith('prueba-');

  // V1 — unicidad y referencias.
  if (!catalog || typeof catalog !== 'object') fail('V1', 'catálogo vacío');
  if (!Array.isArray(catalog.categories) || !Array.isArray(catalog.products)) {
    fail('V1', 'el catálogo necesita arrays categories y products');
  }
  const catIds = new Set();
  const catOrders = new Set();
  for (const c of catalog.categories) {
    if (!c.id || !c.slug) fail('V1', `categoría sin id/slug: ${JSON.stringify(c)}`);
    if (catIds.has(c.id)) fail('V1', `id de categoría duplicado: ${c.id}`);
    if (catOrders.has(c.sort_order)) fail('V1', `sort_order de categoría duplicado: ${c.sort_order}`);
    catIds.add(c.id); catOrders.add(c.sort_order);
    checkLocalized(c.label, `categoría ${c.id}.label`);
    checkLocalized(c.nav_label, `categoría ${c.id}.nav_label`);
    if (c.blurb) checkLocalized(c.blurb, `categoría ${c.id}.blurb`);
    if (c.default_includes) for (const [i, it] of c.default_includes.entries()) {
      checkLocalized(it, `categoría ${c.id}.default_includes[${i}]`);
      checkVisibleText(it.es, `categoría ${c.id}.default_includes[${i}].es`);
      checkVisibleText(it.en, `categoría ${c.id}.default_includes[${i}].en`);
    }
    for (const field of ['label', 'nav_label', 'blurb']) {
      if (c[field]) { checkVisibleText(c[field].es, `categoría ${c.id}.${field}.es`); checkVisibleText(c[field].en, `categoría ${c.id}.${field}.en`); }
    }
  }
  const ids = new Set(); const slugs = new Set();
  const ordersByCat = new Map();
  const discount = catalog.site?.first_purchase_discount ?? 0.10;
  for (const p of catalog.products) {
    const where = `producto ${p.id || '(sin id)'}`;
    if (!p.id) fail('V1', 'producto sin id');
    if (ids.has(p.id)) fail('V1', `id de producto duplicado: ${p.id}`);
    if (!p.slug) fail('V1', `${where}: sin slug`);
    if (slugs.has(p.slug)) fail('V1', `slug duplicado: ${p.slug}`);
    if (!catIds.has(p.category_id)) fail('V1', `${where}: category_id inexistente: ${p.category_id}`);
    const key = p.category_id;
    if (!ordersByCat.has(key)) ordersByCat.set(key, new Set());
    if (ordersByCat.get(key).has(p.sort_order)) fail('V1', `${where}: sort_order duplicado en ${key}: ${p.sort_order}`);
    ordersByCat.get(key).add(p.sort_order);
    ids.add(p.id); slugs.add(p.slug);
    // V9 — slug contra páginas reservadas.
    if (RESERVED_SLUGS.includes(p.slug)) fail('V9', `${where}: slug «${p.slug}» colisiona con una página existente`);

    // Textos visibles (todo menos alt) + V7 ES/EN.
    for (const f of ['name', 'name_seo', 'line', 'data_line', 'desc', 'seo_desc', 'vs', 'availability_label', 'wa_message']) {
      if (p[f] == null) fail('V7', `${where}: falta ${f}`);
      checkLocalized(p[f], `${where}.${f}`);
      checkVisibleText(p[f].es, `${where}.${f}.es`);
      checkVisibleText(p[f].en, `${where}.${f}.en`);
    }
    for (const f of ['spec_material', 'spec_buttons', 'spec_src']) {
      if (p[f] != null) {
        checkLocalized(p[f], `${where}.${f}`);
        checkVisibleText(p[f].es, `${where}.${f}.es`);
        checkVisibleText(p[f].en, `${where}.${f}.en`);
      }
    }
    if (p.includes) for (const [i, it] of p.includes.entries()) {
      checkLocalized(it, `${where}.includes[${i}]`);
      checkVisibleText(it.es, `${where}.includes[${i}].es`);
      checkVisibleText(it.en, `${where}.includes[${i}].en`);
    }
    if (p.compatibility) {
      if (p.compatibility.fit_lines) for (const [i, it] of p.compatibility.fit_lines.entries()) {
        checkLocalized(it, `${where}.fit_lines[${i}]`);
        checkVisibleText(it.es, `${where}.fit_lines[${i}].es`);
        checkVisibleText(it.en, `${where}.fit_lines[${i}].en`);
      }
      if (p.compatibility.review_note) {
        checkLocalized(p.compatibility.review_note, `${where}.review_note`);
        checkVisibleText(p.compatibility.review_note.es, `${where}.review_note.es`);
        checkVisibleText(p.compatibility.review_note.en, `${where}.review_note.en`);
      }
    }
    // alt: único lugar donde se permite «raya roja en las 12»; nada de lo demás.
    const alt = p.photos?.hero?.alt;
    if (alt) {
      checkLocalized(alt, `${where}.photos.hero.alt`);
      if (!alt.es.trim() || !alt.en.trim()) fail('V3', `${where}: alt vacío`);
      for (const re of FORBIDDEN_VISIBLE) {
        if (re.source.includes('raya')) continue;
        if (re.test(alt.es) || re.test(alt.en)) fail('V6', `copy prohibido en alt de ${where}: ${re}`);
      }
    }

    // V2 — precio.
    const price = p.price;
    if (!price || !price.mode) fail('V2', `${where}: sin price.mode`);
    if (price.mode === 'fixed') {
      if (!Number.isInteger(price.amount_mxn) || price.amount_mxn <= 0) fail('V2', `${where}: amount_mxn debe ser entero > 0`);
      if (!isTest(p.id) && price.first_purchase_mxn !== Math.round(price.amount_mxn * (1 - discount))) {
        fail('V2', `${where}: first_purchase_mxn ${price.first_purchase_mxn} ≠ round(${price.amount_mxn} × ${1 - discount})`);
      }
    } else if (price.mode === 'on_request') {
      if (price.amount_mxn != null || price.first_purchase_mxn != null) fail('V2', `${where}: on_request no admite amount_mxn`);
      checkLocalized(price.label, `${where}.price.label`);
      checkVisibleText(price.label.es, `${where}.price.label.es`);
      checkVisibleText(price.label.en, `${where}.price.label.en`);
    } else {
      fail('V2', `${where}: price.mode desconocido: ${price.mode}`);
    }
    if (p.category_id === 'autos' && price.mode !== 'on_request') {
      fail('V2', `${where}: un auto siempre es on_request (consulta de unidad)`);
    }

    // V3 — fotos en disco y dimensiones reales (solo publicados; un draft sin
    // foto aprobada no bloquea, pero si trae foto, debe existir y cuadrar).
    const mustCheckPhotos = p.status === 'published';
    const hero = p.photos?.hero;
    if (mustCheckPhotos && !hero?.src) fail('V3', `${where}: publicado sin photos.hero.src`);
    if (hero?.src) {
      for (const [field, src] of [['hero', hero.src], ['hero800', hero.src_800]]) {
        if (!src) { if (mustCheckPhotos) fail('V3', `${where}: falta photos.hero.${field === 'hero' ? 'src' : 'src_800'}`); continue; }
        const abs = join(root, src);
        if (!existsSync(abs)) fail('V3', `${where}: foto inexistente en disco: ${src}`);
        if (field === 'hero') {
          const dim = webpDimensions(readFileSync(abs), `${where} ${src}`);
          if (hero.width !== dim.width || hero.height !== dim.height) {
            fail('V3', `${where}: dimensiones declaradas ${hero.width}x${hero.height} ≠ reales ${dim.width}x${dim.height} (${src})`);
          }
        }
      }
    }
    for (const [i, d] of (p.photos?.details || []).entries()) {
      const abs = join(root, d.src);
      if (!existsSync(abs)) fail('V3', `${where}: detalle inexistente: ${d.src}`);
      const dim = webpDimensions(readFileSync(abs), `${where} ${d.src}`);
      if (d.width !== dim.width || d.height !== dim.height) {
        fail('V3', `${where}: detalle ${d.src} declarado ${d.width}x${d.height} ≠ real ${dim.width}x${dim.height}`);
      }
      checkLocalized(d.alt, `${where}.details[${i}].alt`);
      checkLocalized(d.caption, `${where}.details[${i}].caption`);
      checkVisibleText(d.caption.es, `${where}.details[${i}].caption.es`);
      checkVisibleText(d.caption.en, `${where}.details[${i}].caption.en`);
    }

    // V5 — compatibilidad.
    const comp = p.compatibility || {};
    const fam = catalog.finder_rules?.families || [];
    if (comp.finder_eligible) {
      if (!fam.includes(p.category_id)) fail('V5', `${where}: finder_eligible pero su familia no está en finder_rules.families`);
      if (!comp.rules_verified) fail('V5', `${where}: finder_eligible exige rules_verified true`);
    }
    if (comp.rules_verified && !fam.includes(p.category_id)) {
      fail('V5', `${where}: rules_verified true sin reglas para su familia`);
    }
    if (!comp.finder_eligible && (comp.fit_lines || []).length > 0) {
      fail('V5', `${where}: no elegible para el Finder pero trae fit_lines que prometen aplicación`);
    }
    // Finder: el veredicto por producto (finder.v.<id>.aplica) debe existir en i18n.
    if (comp.finder_eligible && i18n) {
      if (!i18n.es[`finder.v.${p.id}.aplica`] || !i18n.en[`finder.v.${p.id}.aplica`]) {
        fail('V7', `${where}: falta la clave finder.v.${p.id}.aplica en i18n.js (ES y EN)`);
      }
    }
    if (p.related_override) {
      for (const rid of p.related_override) {
        if (!ids.has(rid)) warnings.push(`${where}: related_override con id inexistente: ${rid} (se ignora)`);
      }
    }
  }
  // V4 — unicidad de foto hero entre publicados (excepción: registros prueba-*).
  const heroBySrc = new Map();
  for (const p of catalog.products.filter((x) => x.status === 'published' && !isTest(x.id))) {
    const src = p.photos?.hero?.src;
    if (!src) continue;
    if (heroBySrc.has(src)) fail('V4', `foto hero compartida por publicados: ${src} (${heroBySrc.get(src)} y ${p.id})`);
    heroBySrc.set(src, p.id);
  }
  // Proyectos.
  const projIds = new Set();
  for (const pr of catalog.projects || []) {
    if (projIds.has(pr.id)) fail('V1', `id de proyecto duplicado: ${pr.id}`);
    projIds.add(pr.id);
    for (const f of ['car', 'intervention', 'title', 'desc']) {
      checkLocalized(pr[f], `proyecto ${pr.id}.${f}`);
      checkVisibleText(pr[f].es, `proyecto ${pr.id}.${f}.es`);
      checkVisibleText(pr[f].en, `proyecto ${pr.id}.${f}.en`);
    }
    const abs = join(root, pr.photo.src);
    if (!existsSync(abs)) fail('V3', `proyecto ${pr.id}: foto inexistente: ${pr.photo.src}`);
    const dim = webpDimensions(readFileSync(abs), `proyecto ${pr.id} ${pr.photo.src}`);
    if (pr.photo.width !== dim.width || pr.photo.height !== dim.height) {
      fail('V3', `proyecto ${pr.id}: foto declarada ${pr.photo.width}x${pr.photo.height} ≠ real ${dim.width}x${dim.height}`);
    }
    for (const pid of pr.product_ids || []) {
      if (!ids.has(pid)) warnings.push(`proyecto ${pr.id}: product_id inexistente: ${pid}`);
    }
    if (!['documented', 'reference'].includes(pr.kind)) fail('V1', `proyecto ${pr.id}: kind desconocido: ${pr.kind}`);
  }
  return { warnings };
}

export function publishedByCategory(catalog) {
  const cats = [...catalog.categories].sort((a, b) => a.sort_order - b.sort_order);
  const pubs = catalog.products.filter((p) => p.status === 'published')
    .sort((a, b) => {
      const ca = cats.find((c) => c.id === a.category_id)?.sort_order ?? 99;
      const cb = cats.find((c) => c.id === b.category_id)?.sort_order ?? 99;
      return ca - cb || a.sort_order - b.sort_order;
    });
  const byCat = new Map(cats.map((c) => [c.id, []]));
  for (const p of pubs) byCat.get(p.category_id)?.push(p);
  return { cats, pubs, byCat };
}

// V8 — el rango de precios del copy debe coincidir con el catálogo (aviso, no fallo).
export function checkPriceRange(catalog, i18n) {
  const warnings = [];
  const wheels = catalog.products.filter((p) => p.status === 'published' && p.category_id === 'volantes' && p.price?.mode === 'fixed');
  if (!wheels.length) return warnings;
  const min = Math.min(...wheels.map((p) => p.price.amount_mxn));
  const max = Math.max(...wheels.map((p) => p.price.amount_mxn));
  const fmt = (n) => '$' + n.toLocaleString('es-MX');
  for (const key of ['faq.a3', 'atelier.faq.a2']) {
    const es = i18n.es[key];
    if (es && !(es.includes(fmt(min)) && es.includes(fmt(max)))) {
      warnings.push(`V8: ${key} no menciona el rango real $${min.toLocaleString('es-MX')}–$${max.toLocaleString('es-MX')} de los volantes publicados`);
    }
  }
  return warnings;
}

if (import.meta.url === `file://${resolve(process.argv[1])}`) {
  const root = resolve(process.argv[2] || '.');
  const catalog = loadCatalog(root);
  let i18n = null;
  try { i18n = parseI18nDicts(readFileSync(join(root, 'i18n.js'), 'utf8')); } catch { /* sin i18n: se salta el chequeo de finder */ }
  const { warnings } = validateCatalog(catalog, root, i18n);
  const { cats, pubs, byCat } = publishedByCategory(catalog);
  console.log(`validate: OK — ${pubs.length} publicados (${[...byCat.entries()].filter(([, v]) => v.length).map(([k, v]) => `${k}: ${v.length}`).join(', ') || 'ninguno'})`);
  for (const w of [...warnings, ...(i18n ? checkPriceRange(catalog, i18n) : [])]) console.log(`  aviso: ${w}`);
}
