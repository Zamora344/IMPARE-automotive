// IMPARE v5.3 — scripts/build.mjs
// Mecanismo (a) del diseño del catálogo: data/catalog.json + plantillas en
// templates/ -> HTML generado. Node sin dependencias (solo node:fs/path).
// Todo o nada: valida primero (V1–V9) y solo escribe si todo cuadra.
// Uso: desde v5.3/ (o v5.3-qa/):  node scripts/build.mjs
// El build NO borra fichas retiradas: las lista como advertencia para
// borrarlas a mano (diseño §6.4). Tampoco publica ni toca git.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadCatalog, validateCatalog, publishedByCategory, checkPriceRange,
  parseI18nDicts, checkVisibleText, FORBIDDEN_VISIBLE, FORBIDDEN_QUANTITIES } from './validate.mjs';

const ROOT = resolve(process.argv[2] || '.');
const WA_NUMBER = '528123884279';
const BASE_URL = 'https://zamora344.github.io/IMPARE-automotive/';
const fmtMXN = (n) => '$' + n.toLocaleString('es-MX') + ' MXN';
const fmtShort = (n) => '$' + n.toLocaleString('es-MX');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsStr = (s) => JSON.stringify(String(s));

// Texto visible de un atributo de comparador (códigos estables del JSON).
const COMPARE_DISPLAY = {
  es: {
    piel: 'Piel', alcantara: 'Alcántara', plateados: 'Plateados', carbono: 'Fibra de carbono',
    multifuncion: 'No', m1m2: 'Sí', negro: 'Negro',
  },
  en: {
    piel: 'Leather', alcantara: 'Alcantara', plateados: 'Silver', carbono: 'Carbon fibre',
    multifuncion: 'No', m1m2: 'Yes', negro: 'Black',
  },
};
function compareValue(product, field, lang) {
  if (field === 'price') return product.price.mode === 'fixed' ? fmtMXN(product.price.amount_mxn) : product.price.label[lang];
  if (field === 'first') return product.price.mode === 'fixed' ? `Primera compra: ${fmtMXN(product.price.first_purchase_mxn)}`.replace('Primera compra', lang === 'en' ? 'First purchase' : 'Primera compra') : '';
  const raw = product.attributes?.[field];
  if (raw == null) return '';
  if (field === 'diameter_in' || field === 'width_in') return `${raw}″`;
  return COMPARE_DISPLAY[lang][String(raw).toLowerCase()] ?? String(raw);
}

function fill(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, k) => (values[k] ?? ''));
}

function replaceMarker(html, name, content) {
  const re = new RegExp(`([ \\t]*)<!-- GENERATED:${name} -->[\\s\\S]*?<!-- /GENERATED:${name} -->`, 'g');
  if (!re.test(html)) throw new Error(`build: marcador GENERATED:${name} no hallado en la plantilla`);
  return html.replace(re, (_, indent) => `${indent}<!-- GENERATED:${name} -->\n${content}\n${indent}<!-- /GENERATED:${name} -->`);
}

function replaceRegion(text, begin, end, content) {
  // Por líneas exactas (no por regex sobre el texto): un marcador dentro de
  // un valor string nunca es una línea completa por sí sola, así que un
  // i18n.js ya generado no puede confundir al splitter.
  const lines = text.split('\n');
  const bi = lines.findIndex((l) => l.trim() === begin);
  if (bi === -1) throw new Error(`build: región ${begin} no hallada en i18n.js`);
  const ei = lines.findIndex((l, i) => i > bi && l.trim() === end);
  if (ei === -1) throw new Error(`build: cierre ${end} no hallado en i18n.js`);
  // El contenido generado ya lleva su propia indentación; no se reindenta.
  // Con función de reemplazo, "$1"/"$2" serían literales: se devuelven los
  // marcadores reales, no referencias de grupo.
  return [...lines.slice(0, bi + 1), ...content.split('\n'), ...lines.slice(ei)].join('\n');
}
function replaceNthRegion(text, begin, end, content, n) {
  const lines = text.split('\n');
  let seen = -1; let bi = -1; let ei = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim() === begin) {
      seen++;
      if (seen === n) {
        bi = i;
        for (let j = i + 1; j < lines.length; j++) {
          if (lines[j].trim() === end) { ei = j; break; }
        }
        break;
      }
    }
  }
  if (bi === -1 || ei === -1) throw new Error(`build: región ${begin} (#${n}) no hallada en i18n.js`);
  // El contenido generado ya lleva su propia indentación; no se reindenta.
  return [...lines.slice(0, bi + 1), ...content.split('\n'), ...lines.slice(ei)].join('\n');
}

// ---------------------------------------------------------------- catálogo
const catalog = loadCatalog(ROOT);
const i18nPath = join(ROOT, 'i18n.js');
const i18nText = readFileSync(i18nPath, 'utf8');
const i18n = parseI18nDicts(i18nText);
const { warnings } = validateCatalog(catalog, ROOT, i18n);
const { cats, pubs, byCat } = publishedByCategory(catalog);
const nonEmptyCats = cats.filter((c) => (byCat.get(c.id) || []).length > 0);
const catOf = (id) => cats.find((c) => c.id === id);
const includesOf = (p) => p.includes ?? catOf(p.category_id)?.default_includes ?? [];
const publishedProjects = (catalog.projects || []).filter((p) => p.status === 'published')
  .sort((a, b) => a.sort_order - b.sort_order);

// Relacionadas: misma categoría, publicados, distinto id, por sort_order, hasta 3.
function relatedOf(product) {
  let list = (byCat.get(product.category_id) || []).filter((p) => p.id !== product.id);
  if (Array.isArray(product.related_override) && product.related_override.length) {
    const wanted = product.related_override;
    const kept = wanted.map((id) => list.find((p) => p.id === id)).filter(Boolean);
    for (const id of wanted) if (!kept.some((p) => p.id === id)) warnings.push(`${product.id}: related_override ignora ${id} (retirado o en draft)`);
    list = kept;
  }
  return list.slice(0, 3);
}

// ---------------------------------------------------------------- plantillas
const readTpl = (rel) => readFileSync(join(ROOT, 'templates', rel), 'utf8');
// Los parciales llevan su documentación en un comentario HTML inicial; no
// pertenece al HTML generado, así que se retira al cargarlos.
const readPartial = (rel) => readTpl(rel).replace(/^\s*<!--[\s\S]*?-->\n?/, '');
const cardTpl = readPartial('partials/card.html');
const catBlockTpl = readPartial('partials/category-block.html');
const finderRowTpl = readPartial('partials/finder-rows.html');
const projectCardTpl = readPartial('partials/project-card.html');
const headMetaTpl = readPartial('partials/head-meta.html');
const jsonldProductTpl = readPartial('partials/jsonld-product.html');
const jsonldItemlistTpl = readPartial('partials/jsonld-itemlist.html');
const fichaTpl = readPartial('partials/ficha.html');

function priceText(p, lang) {
  return p.price.mode === 'fixed' ? fmtMXN(p.price.amount_mxn) : p.price.label[lang];
}
function renderCard(p, { firstLine, sizes }) {
  const first = firstLine && p.price.mode === 'fixed'
    ? `<span class="wheel-price-first" data-i18n="wheel.${p.id}.first">Primera compra: ${fmtMXN(p.price.first_purchase_mxn)}</span>\n    ` : '';
  return fill(cardTpl, {
    slug: p.slug, waKey: p.id,
    imgClass: p.scale_91 ? ' class="scale-91"' : '',
    heroSrc: p.photos.hero.src, heroW: p.photos.hero.width, heroH: p.photos.hero.height,
    src800: p.photos.hero.src_800, sizes,
    heroAltEs: esc(p.photos.hero.alt.es),
    nameEs: esc(p.name.es), lineEs: esc(p.line.es),
    priceText: p.price.mode === 'fixed' ? fmtMXN(p.price.amount_mxn) : esc(p.price.label.es),
    firstLine: first, availEs: esc(p.availability_label.es),
  });
}
const INDEX_SIZES = '(max-width: 640px) 90vw, (max-width: 1200px) 45vw, 280px';
const COLLECTION_SIZES = '(max-width: 640px) 90vw, 580px';

function renderCategoryGroups({ headingTag, gridClass, firstMargin, restMargin, cardOpts }) {
  if (nonEmptyCats.length === 1) {
    const c = nonEmptyCats[0];
    const cards = byCat.get(c.id).map((p) => renderCard(p, cardOpts)).join('\n');
    return `<div class="${gridClass}" style="margin-top:${firstMargin}">${cards ? '\n' + cards + '\n' : ''}</div>`;
  }
  return nonEmptyCats.map((c, i) => fill(catBlockTpl, {
    headingTag, catSlug: c.slug, catId: c.id, catLabelEs: esc(c.label.es), catBlurbEs: esc(c.blurb.es),
    gridClass, gridMargin: i === 0 ? firstMargin : restMargin,
    cards: '\n' + byCat.get(c.id).map((p) => renderCard(p, cardOpts)).join('\n') + '\n',
  })).join('\n');
}

function renderNavCategories() {
  return nonEmptyCats.map((c) =>
    `    <a href="collection.html#${c.slug}" data-i18n="cat.${c.id}.nav_label">${esc(c.nav_label.es)}</a>`).join('\n');
}
function renderFooterCategories() {
  return nonEmptyCats.map((c) => {
    const links = byCat.get(c.id).map((p) =>
      `        <a href="${p.slug}.html" translate="no" data-i18n="wheel.${p.id}.name">${esc(p.name.es)}</a>`).join('\n');
    const finderLink = c.id === 'volantes'
      ? `\n        <a href="finder.html" data-i18n="nav.finder">Compatibilidad</a>` : '';
    const aria = c.id === 'volantes' ? ` data-i18n-aria="footer.nav.wheels" aria-label="Volantes"` : ` aria-label="${esc(c.label.es)}"`;
    return `      <nav${aria}>\n${links}${finderLink}\n      </nav>`;
  }).join('\n');
}

// ---------------------------------------------------------------- JSON generado (app.js)
const generated = {
  version: 1,
  generated_from: 'data/catalog.json',
  categories: nonEmptyCats.map((c) => ({ id: c.id, slug: c.slug, sort_order: c.sort_order, label: c.label, nav_label: c.nav_label, blurb: c.blurb, compare_fields: c.compare_fields || [], product_count: byCat.get(c.id).length })),
  products: pubs.map((p) => ({ id: p.id, slug: p.slug, category_id: p.category_id, sort_order: p.sort_order, wa_key: p.contact.wa_key, finder_param: p.contact.finder_param, finder_eligible: !!p.compatibility?.finder_eligible, price: p.price })),
  finder_eligible: pubs.filter((p) => p.compatibility?.finder_eligible).map((p) => p.id),
  finder_param_map: Object.fromEntries(pubs.filter((p) => p.contact.finder_param).map((p) => [p.contact.finder_param, p.id])),
  finder_rules: catalog.finder_rules,
  compare: Object.fromEntries(nonEmptyCats.filter((c) => (c.compare_fields || []).length && byCat.get(c.id).length >= 2)
    .map((c) => [c.id, byCat.get(c.id).map((p) => p.id)])),
  projects: publishedProjects.map((p) => ({ id: p.id, slug: p.slug, sort_order: p.sort_order, kind: p.kind, car: p.car, intervention: p.intervention, product_ids: p.product_ids || [] })),
  urls: ['index.html', 'collection.html', 'finder.html', 'proyectos.html', 'atelier.html', 'firma.html',
    'proyecto-220i.html', 'proyecto-x5-x6.html', 'aviso-privacidad.html', 'terminos.html', '404.html',
    ...pubs.map((p) => `${p.slug}.html`)],
};
const catalogInline = `<script>window.IMPARE_CATALOG = ${JSON.stringify(generated)};</script>`;

// ---------------------------------------------------------------- región GENERATED de i18n.js
function generatedDictLines(lang) {
  const lines = [];
  for (const c of nonEmptyCats) {
    lines.push(`    "cat.${c.id}.label": ${jsStr(c.label[lang])},`);
    lines.push(`    "cat.${c.id}.nav_label": ${jsStr(c.nav_label[lang])},`);
    if (c.blurb) lines.push(`    "cat.${c.id}.blurb": ${jsStr(c.blurb[lang])},`);
  }
  for (const p of pubs) {
    const k = p.id;
    const price = p.price.mode === 'fixed' ? fmtMXN(p.price.amount_mxn) : p.price.label[lang];
    const first = p.price.mode === 'fixed' ? `Primera compra: ${fmtMXN(p.price.first_purchase_mxn)}` : null;
    lines.push(`    "wheel.${k}.name": ${jsStr(p.name[lang])},`);
    lines.push(`    "wheel.${k}.line": ${jsStr(p.line[lang])},`);
    lines.push(`    "wheel.${k}.data": ${jsStr(p.data_line[lang])},`);
    lines.push(`    "wheel.${k}.desc": ${jsStr(p.desc[lang])},`);
    lines.push(`    "wheel.${k}.vs": ${jsStr(p.vs[lang])},`);
    lines.push(`    "wheel.${k}.price": ${jsStr(price)},`);
    if (first) lines.push(`    "wheel.${k}.first": ${jsStr(lang === 'en' ? `First purchase: ${fmtMXN(p.price.first_purchase_mxn)}` : first)},`);
    lines.push(`    "wheel.${k}.avail": ${jsStr(p.availability_label[lang])},`);
    if (p.spec_material) lines.push(`    "wheel.${k}.material": ${jsStr(p.spec_material[lang])},`);
    if (p.spec_buttons) lines.push(`    "wheel.${k}.buttons": ${jsStr(p.spec_buttons[lang])},`);
    if (p.spec_src) lines.push(`    "wheel.${k}.src": ${jsStr(p.spec_src[lang])},`);
    (p.compatibility?.fit_lines || []).forEach((fl, i) => {
      lines.push(`    "wheel.${k}.fit.${i === 0 ? 'a' : 'b'}": ${jsStr(fl[lang])},`);
    });
    if (p.compatibility?.review_note) lines.push(`    "wheel.${k}.review": ${jsStr(p.compatibility.review_note[lang])},`);
    if (p.category_id !== 'volantes') {
      includesOf(p).forEach((it, i) => lines.push(`    "wheel.${k}.incl.${i}": ${jsStr(it[lang])},`));
    }
    (p.photos.details || []).forEach((d, i) => {
      lines.push(`    "wheel.${k}.d${i + 1}": ${jsStr(d.caption[lang])},`);
      lines.push(`    "wheel.${k}.d${i + 1}.alt": ${jsStr(d.alt[lang])},`);
    });
    lines.push(`    "alt.${k}": ${jsStr(p.photos.hero.alt[lang])},`);
    lines.push(`    "wa.wheel.${k}": ${jsStr(p.wa_message[lang])},`);
    const cat = catOf(p.category_id);
    for (const field of cat.compare_fields || []) {
      lines.push(`    "v5.compare.${k}.${field}": ${jsStr(compareValue(p, field, lang))},`);
    }
  }
  const knownProjectKeys = { 'proyecto-220i': ['proj.c220.h', 'proj.c220.p'], 'proyecto-x5-x6': ['proj.cx6.h', 'proj.cx6.p'] };
  for (const pr of publishedProjects) {
    lines.push(`    "proj.${pr.slug}.car": ${jsStr(pr.car[lang])},`);
    lines.push(`    "proj.${pr.slug}.intervention": ${jsStr(pr.intervention[lang])},`);
    lines.push(`    "proj.${pr.slug}.photo.alt": ${jsStr(pr.photo.alt[lang])},`);
    if (!knownProjectKeys[pr.id]) {
      lines.push(`    "proj.${pr.slug}.title": ${jsStr(pr.title[lang])},`);
      lines.push(`    "proj.${pr.slug}.desc": ${jsStr(pr.desc[lang])},`);
    }
  }
  return lines.join('\n');
}
function generatedMetaLines() {
  return pubs.map((p) => {
    const titleEs = p.price.mode === 'fixed' ? `${p.name_seo.es} — ${fmtMXN(p.price.amount_mxn)} | IMPARE Automotive` : `${p.name_seo.es} | IMPARE Automotive`;
    const titleEn = p.price.mode === 'fixed' ? `${p.name_seo.en} — ${fmtMXN(p.price.amount_mxn)} | IMPARE Automotive` : `${p.name_seo.en} | IMPARE Automotive`;
    return `  "${p.slug}": {\n    "title": {\n      "es": ${jsStr(titleEs)},\n      "en": ${jsStr(titleEn)}\n    },\n    "desc": {\n      "es": ${jsStr(p.seo_desc.es)},\n      "en": ${jsStr(p.seo_desc.en)}\n    }\n  },`;
  }).join('\n');
}

// ---------------------------------------------------------------- comparador
function renderCompare2() {
  const blocks = [];
  let first = true;
  for (const c of nonEmptyCats) {
    const fields = c.compare_fields || [];
    const prods = byCat.get(c.id);
    if (!fields.length || prods.length < 2) continue;
    const aId = first ? 'cmp-a' : `cmp-a-${c.id}`;
    const bId = first ? 'cmp-b' : `cmp-b-${c.id}`;
    first = false;
    const opts = (selKey) => prods.map((p) =>
      `<option value="${p.id}" data-i18n="wheel.${p.id}.name" translate="no"${p.id === selKey ? ' selected' : ''}>${esc(p.name.es)}</option>`).join('');
    const rows = fields.map((f) => {
      const labelKey = f === 'price' ? 'v5.compare.r.price' : f === 'first' ? 'v5.compare2.r.first' : `v5.compare.r.${f}`;
      const labelEs = i18n.es[labelKey];
      if (labelEs == null) throw new Error(`build: falta la etiqueta de comparador ${labelKey} en i18n.js (ES)`);
      return `            <tr><th scope="row" data-i18n="${labelKey}">${esc(labelEs)}</th><td data-cmp="a" data-field="${f}"></td><td data-cmp="b" data-field="${f}"></td></tr>`;
    }).join('\n');
    blocks.push(`      <details class="compare2-details" data-compare="${c.id}">
        <summary data-i18n="v5.compare2.toggle">Comparar dos volantes</summary>
        <div class="compare2" aria-labelledby="compare-h-${c.id}">
          <h2 class="serif" id="compare-h-${c.id}" data-i18n="v5.compare.h">Cómo se diferencian</h2>
          <p class="lede" data-i18n="v5.compare2.p">Elige dos y compáralos lado a lado: material, radios, botones M1 y M2 y precio.</p>
          <div class="compare2-pick">
            <div><label for="${aId}" data-i18n="v5.compare2.a">Primer volante</label><select id="${aId}" data-cmp-select="a">${opts(prods[0].id)}</select></div>
            <div><label for="${bId}" data-i18n="v5.compare2.b">Segundo volante</label><select id="${bId}" data-cmp-select="b">${opts(prods[Math.min(2, prods.length - 1)].id)}</select></div>
          </div>
          <table class="compare2-table">
            <thead><tr><th scope="col"></th><th scope="col" data-cmp-name="a"></th><th scope="col" data-cmp-name="b"></th></tr></thead>
            <tbody>
${rows}
            </tbody>
          </table>
          <p class="fine-print" data-i18n="v5.compare.note">Los botones M1 y M2 son parte del aspecto en un auto que no es M: no activan modos M. La primera compra de cada volante tiene 10% de descuento.</p>
        </div>
      </details>`);
  }
  return blocks.join('\n');
}

// ---------------------------------------------------------------- fichas
function renderFicha(p) {
  const cat = catOf(p.category_id);
  const fixed = p.price.mode === 'fixed';
  const priceBlock = fixed
    ? `<div class="wheel-price-block"><span class="wheel-price-now" data-i18n="wheel.${p.id}.price">${fmtMXN(p.price.amount_mxn)}</span><span class="wheel-price-first" data-i18n="wheel.${p.id}.first">Primera compra: ${fmtMXN(p.price.first_purchase_mxn)}</span></div>`
    : `<div class="wheel-price-block"><span class="wheel-price-now" data-i18n="wheel.${p.id}.price">${esc(p.price.label.es)}</span></div>`;
  const scopeBlock = p.category_id === 'volantes'
    ? `<p class="wheel-scope" data-i18n="v5.ficha.scope">Incluye el volante, con sus botones y mandos; la verificación de compatibilidad por vehículo, en persona; y la instalación documentada con fotos del antes y el después.</p>`
    : `<p class="wheel-scope" data-i18n="wheel.${p.id}.review">${esc(p.compatibility.review_note.es)}</p>`;
  const ctaRow = `<div class="button-row">
          <a class="button button-wa" data-wa="wheel:${p.id}" href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener" data-i18n="v5.ficha.cta.wa">Consultar este volante por WhatsApp</a>${p.contact.finder_param ? `
          <a class="button-ghost" href="finder.html?volante=${p.contact.finder_param}" data-i18n="v5.ficha.finder">¿Le queda a mi BMW?</a>` : ''}
        </div>`;
  const specItems = [];
  if (p.spec_material) specItems.push(`          <li data-i18n="wheel.${p.id}.material">${esc(p.spec_material.es)}</li>`);
  if (p.spec_buttons) specItems.push(`          <li data-i18n="wheel.${p.id}.buttons">${esc(p.spec_buttons.es)}</li>`);
  if (p.spec_src) specItems.push(`          <li data-i18n="wheel.${p.id}.src">${esc(p.spec_src.es)}</li>`);
  (p.compatibility?.fit_lines || []).forEach((fl, i) => {
    specItems.push(`          <li data-i18n="wheel.${p.id}.fit.${i === 0 ? 'a' : 'b'}">${esc(fl.es)}</li>`);
  });
  if (!p.compatibility?.finder_eligible && p.compatibility?.review_note) {
    specItems.push(`          <li data-i18n="wheel.${p.id}.review">${esc(p.compatibility.review_note.es)}</li>`);
  }
  const specsList = `      <ul class="wheel-facts" style="max-width:720px">\n${specItems.join('\n')}\n        </ul>`;
  const details = p.photos.details || [];
  const detailSection = details.length ? `  <section class="white-band tight" aria-labelledby="detail-h">
    <div class="shell">
      <h2 class="serif" id="detail-h" data-i18n="v5.ficha.detail.h">El detalle</h2>
      <p class="lede" data-i18n="v5.ficha.detail.p">Ampliaciones de la foto de estudio: recortes de la misma foto, para ver el material y los mandos de cerca.</p>
      <div class="detail-grid${details.length === 2 ? ' detail-grid--2' : ''}" style="margin-top:32px">
${details.map((d, i) => `        <figure><div class="ratio-frame"><img src="${d.src}" width="${d.width}" height="${d.height}" alt="${esc(d.caption.es)}" data-i18n-alt="wheel.${p.id}.d${i + 1}.alt" data-lightbox></div><figcaption data-i18n="wheel.${p.id}.d${i + 1}">${esc(d.caption.es)}</figcaption></figure>`).join('\n')}
      </div>
    </div>
  </section>` : '';
  const inc = includesOf(p);
  const includesList = p.category_id === 'volantes'
    ? `      <ul class="wheel-facts" style="max-width:720px">
        <li data-i18n="v5.incl.l1">El volante, con sus botones y mandos</li>
        <li data-i18n="v5.incl.l2">Verificación de compatibilidad por vehículo, en persona</li>
        <li data-i18n="v5.incl.l3">Instalación documentada: fotos del antes y el después</li>
        <li data-i18n="v5.incl.l4">Primera compra: 10% de descuento</li>
      </ul>`
    : inc.length ? `      <ul class="wheel-facts" style="max-width:720px">\n${inc.map((it, i) => `        <li data-i18n="wheel.${p.id}.incl.${i}">${esc(it.es)}</li>`).join('\n')}\n      </ul>` : '';
  const headMeta = fill(headMetaTpl, {
    titleEs: esc(fixed ? `${p.name_seo.es} — ${fmtMXN(p.price.amount_mxn)} | IMPARE Automotive` : `${p.name_seo.es} | IMPARE Automotive`),
    descEs: esc(p.seo_desc.es), ogDescEs: esc(p.desc.es),
    baseUrl: BASE_URL, slug: p.slug,
    heroSrc: p.photos.hero.src, heroW: p.photos.hero.width, heroH: p.photos.hero.height,
    heroAltEs: esc(p.photos.hero.alt.es),
  });
  const offers = fixed ? `,\n      "offers": {\n        "@type": "Offer",\n        "priceCurrency": "MXN",\n        "price": "${p.price.amount_mxn}",\n        "availability": "https://schema.org/InStock",\n        "url": "${BASE_URL}${p.slug}.html"\n      }` : '';
  const jsonld = fill(jsonldProductTpl, {
    nameSeoEs: esc(p.name_seo.es), baseUrl: BASE_URL, heroSrc: p.photos.hero.src,
    jsonldDescEs: esc(p.seo_desc.es + (fixed ? ' Primera compra: 10% de descuento.' : '')),
    offers, slug: p.slug, nameEs: esc(p.name.es),
  });
  // V5.3 QA: la ficha muestra el enlace «Ver el proyecto» solo si un
  // proyecto publicado lista la pieza en product_ids (diseño §1.7; en
  // v5.2 era el quiet-link de M Custom a proyecto-220i). El texto es
  // genérico (clave v5.p220.cta, la misma del índice) y no nombra el
  // proyecto; la dirección inversa (proyecto → ficha) sigue prohibida
  // mientras el SKU no esté confirmado (recorrido C6).
  const project = publishedProjects.find((pr) => (pr.product_ids || []).includes(p.id));
  const projectLink = project
    ? `<p style="margin-top:16px"><a class="quiet-link" href="${project.slug}.html" data-i18n="v5.p220.cta">Ver el proyecto completo</a></p>`
    : '';
  let html = fill(fichaTpl, {
    slug: p.slug, waKey: p.id, categoryId: p.category_id, categoryLabelEs: esc(cat.label.es),
    nameEs: esc(p.name.es), dataLineEs: esc(p.data_line.es), descEs: esc(p.desc.es), vsEs: esc(p.vs.es),
    projectLink,
    availEs: esc(p.availability_label.es),
    heroImgClass: p.scale_91 ? ' class="scale-91"' : '',
    heroSrc: p.photos.hero.src, heroW: p.photos.hero.width, heroH: p.photos.hero.height,
    src800: p.photos.hero.src_800, heroAltEs: esc(p.photos.hero.alt.es),
    priceBlock, scopeBlock, ctaRow, specsList, detailSection, includesList, headMeta, jsonld,
  });
  const rel = relatedOf(p);
  const relatedSection = rel.length ? `  <section class="white-band tight" aria-labelledby="related-h">
    <div class="shell">
      <h2 class="serif" id="related-h" data-i18n="v5.ficha.related.h">Piezas relacionadas</h2>
      <div class="wheel-grid wheel-grid--3">
${rel.map((r) => renderCard(r, { firstLine: false, sizes: INDEX_SIZES })).join('\n')}
      </div>
    </div>
  </section>` : '';
  html = replaceMarker(html, 'related', relatedSection);
  html = replaceMarker(html, 'nav-categories', renderNavCategories());
  html = replaceMarker(html, 'footer-categories', renderFooterCategories());
  html = replaceMarker(html, 'catalog-inline', catalogInline);
  return html;
}

// ---------------------------------------------------------------- render de páginas
const outputs = new Map(); // ruta relativa -> contenido
function renderPage(file) {
  let html = readTpl(`pages/${file}`);
  html = replaceMarker(html, 'nav-categories', renderNavCategories());
  html = replaceMarker(html, 'footer-categories', renderFooterCategories());
  html = replaceMarker(html, 'catalog-inline', catalogInline);
  if (file === 'index.html') {
    html = replaceMarker(html, 'index-cards', renderCategoryGroups({
      headingTag: 'h3', gridClass: 'wheel-grid', firstMargin: '40px', restMargin: '32px',
      cardOpts: { firstLine: false, sizes: INDEX_SIZES },
    }));
  }
  if (file === 'collection.html') {
    html = replaceMarker(html, 'collection-blocks', renderCategoryGroups({
      headingTag: 'h2', gridClass: 'wheel-grid collection-grid', firstMargin: '24px', restMargin: '32px',
      cardOpts: { firstLine: true, sizes: COLLECTION_SIZES },
    }));
    html = replaceMarker(html, 'compare2', renderCompare2());
    const items = pubs.map((p, i) => {
      const it = `        {\n          "@type": "ListItem",\n          "position": ${i + 1},\n          "name": "${p.name_seo.es}",\n          "item": "${BASE_URL}${p.slug}.html"\n        }`;
      return it;
    }).join(',\n');
    html = replaceMarker(html, 'collection-jsonld', fill(jsonldItemlistTpl, { baseUrl: BASE_URL, items }));
  }
  if (file === 'finder.html') {
    const rows = pubs.filter((p) => p.compatibility?.finder_eligible).map((p) => fill(finderRowTpl, {
      waKey: p.id, nameEs: esc(p.name.es),
      priceText: p.price.mode === 'fixed' ? fmtMXN(p.price.amount_mxn) : esc(p.price.label.es),
    })).join('\n');
    html = replaceMarker(html, 'finder-rows', rows);
  }
  if (file === 'proyectos.html') {
    const known = { 'proyecto-220i': ['proj.c220.h', 'proj.c220.p'], 'proyecto-x5-x6': ['proj.cx6.h', 'proj.cx6.p'] };
    const cards = publishedProjects.map((pr, i) => fill(projectCardTpl, {
      extraClass: i === 0 ? ' project-card--featured' : (pr.kind === 'reference' ? ' project-card--x6' : ''),
      slug: pr.slug, photoSrc: pr.photo.src, photoW: pr.photo.width, photoH: pr.photo.height,
      photoAltEs: esc(pr.photo.alt.es),
      tagClass: pr.kind === 'documented' ? 'tag-doc' : 'tag-ref',
      tagKey: pr.kind === 'documented' ? 'proj.tag.doc' : 'proj.tag.ref',
      tagText: pr.kind === 'documented' ? 'Proyecto documentado' : 'Imagen de referencia',
      carEs: esc(pr.car.es), interventionEs: esc(pr.intervention.es),
      titleKey: known[pr.id]?.[0] ?? `proj.${pr.slug}.title`,
      titleEs: esc(pr.title.es),
      descKey: known[pr.id]?.[1] ?? `proj.${pr.slug}.desc`,
      descEs: esc(pr.desc.es),
    })).join('\n');
    html = replaceMarker(html, 'projects', cards);
  }
  return html;
}

const PAGES = ['index.html', 'collection.html', 'finder.html', 'proyectos.html', 'atelier.html',
  'firma.html', 'proyecto-220i.html', 'proyecto-x5-x6.html', 'aviso-privacidad.html', 'terminos.html', '404.html'];
for (const f of PAGES) outputs.set(f, renderPage(f));
for (const p of pubs) outputs.set(`${p.slug}.html`, renderFicha(p));

// ---------------------------------------------------------------- i18n.js (región GENERATED + META)
// La región aparece dos veces (ES y EN): se reconstruye desde el original,
// primer bloque = ES, segundo = EN.
let newI18n = replaceNthRegion(i18nText,
  '/* BEGIN GENERATED: catalog — no editar a mano. Lo escribe scripts/build.mjs desde data/catalog.json. */',
  '/* END GENERATED: catalog */', generatedDictLines('es'), 0);
newI18n = replaceNthRegion(newI18n,
  '/* BEGIN GENERATED: catalog — no editar a mano. Lo escribe scripts/build.mjs desde data/catalog.json. */',
  '/* END GENERATED: catalog */', generatedDictLines('en'), 1);
newI18n = replaceRegion(newI18n,
  '/* BEGIN GENERATED: catalog-meta — no editar a mano. Lo escribe scripts/build.mjs. */',
  '/* END GENERATED: catalog-meta */', generatedMetaLines());

// ---------------------------------------------------------------- V7: claves data-i18n usadas existen (ES y EN)
const resolvedEs = parseI18nDicts(newI18n).es;
const resolvedEn = parseI18nDicts(newI18n).en;
{
  const used = new Set();
  for (const html of outputs.values()) {
    for (const m of html.matchAll(/data-i18n(?:-alt|-aria|-ph)?="([^"]+)"/g)) used.add(m[1]);
  }
  const missing = [...used].filter((k) => resolvedEs[k] == null || resolvedEn[k] == null);
  if (missing.length) throw new Error(`V7: claves data-i18n sin traducir (ES y EN): ${missing.join(', ')}`);
  for (const html of outputs.values()) {
    for (const m of html.matchAll(/data-wa="wheel:([^"]+)"/g)) {
      if (resolvedEs[`wa.wheel.${m[1]}`] == null) throw new Error(`V7: falta wa.wheel.${m[1]} para data-wa="wheel:${m[1]}"`);
    }
  }
}
// V6: grep de copy prohibido / cantidades fijas sobre el HTML generado
// (sin atributos alt) y sobre los valores del diccionario (salvo alt.*).
for (const [file, html] of outputs) {
  // Sin atributos alt (img alt y og:image:alt: la excepción de accesibilidad
  // cubre ambos; el resto del texto visible no puede llevar la frase).
  const noAlt = html.replace(/ alt="[^"]*"/g, '').replace(/<meta property="og:image:alt"[^>]*>/g, '');
  for (const re of [...FORBIDDEN_VISIBLE, ...FORBIDDEN_QUANTITIES]) {
    if (re.test(noAlt)) throw new Error(`V6: ${re} en HTML generado ${file}`);
  }
}
for (const [lang, dict] of [['es', resolvedEs], ['en', resolvedEn]]) {
  for (const [k, v] of Object.entries(dict)) {
    if (k.startsWith('alt.')) continue;
    checkVisibleText(v, `i18n.js ${lang}.${k}`);
  }
}
for (const w of checkPriceRange(catalog, { es: resolvedEs, en: resolvedEn })) warnings.push(w);
// Consistencia proyectos: título/desc del catálogo vs claves de mano.
{
  const known = { 'proyecto-220i': ['proj.c220.h', 'proj.c220.p'], 'proyecto-x5-x6': ['proj.cx6.h', 'proj.cx6.p'] };
  for (const pr of publishedProjects) {
    const keys = known[pr.id];
    if (!keys) continue;
    if (resolvedEs[keys[0]] !== pr.title.es || resolvedEn[keys[0]] !== pr.title.en) {
      warnings.push(`proyecto ${pr.id}: título del catálogo difiere de ${keys[0]} (manda la clave de mano)`);
    }
    if (resolvedEs[keys[1]] !== pr.desc.es || resolvedEn[keys[1]] !== pr.desc.en) {
      warnings.push(`proyecto ${pr.id}: descripción del catálogo difiere de ${keys[1]} (manda la clave de mano)`);
    }
  }
}

// Retirados: fichas que existían en el generado anterior y ya no se publican.
let prevGenerated = null;
try { prevGenerated = JSON.parse(readFileSync(join(ROOT, 'data', 'catalog.generated.json'), 'utf8')); } catch { /* primera vez */ }
const prevSlugs = new Set((prevGenerated?.products || []).map((p) => p.slug));
const retired = [...prevSlugs].filter((s) => !pubs.some((p) => p.slug === s));
for (const s of retired) {
  warnings.push(`retirado: ${s}.html ya no se genera — bórralo a mano de ${ROOT}/ (el build no borra archivos)`);
  if (existsSync(join(ROOT, `${s}.html`))) warnings.push(`  (el archivo ${s}.html sigue en disco)`);
}
generated.retired = retired;

// ---------------------------------------------------------------- escribir (todo o nada)
for (const [file, content] of outputs) writeFileSync(join(ROOT, file), content);
writeFileSync(i18nPath, newI18n);
writeFileSync(join(ROOT, 'data', 'catalog.generated.json'), JSON.stringify(generated, null, 2) + '\n');
console.log(`build: OK — ${pubs.length} publicados (${nonEmptyCats.map((c) => `${c.id}: ${byCat.get(c.id).length}`).join(', ')})`);
console.log(`  fichas: ${pubs.map((p) => p.slug + '.html').join(', ')}`);
console.log(`  categorías omitidas por vacías: ${cats.filter((c) => !nonEmptyCats.includes(c)).map((c) => c.id).join(', ') || 'ninguna'}`);
for (const w of warnings) console.log(`  aviso: ${w}`);
