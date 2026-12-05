## v5.3 — Catálogo + contraste y ritmo (2026-12-04)

Ronda sobre la base v5.2 (main `1b13bfa`), sin publicar en vivo en esta
entrega; el preview es el vehículo de revisión. Plan exacto: las dos
auditorías `v5.3-audit/auditoria-recorrido-ritmo.md` (contraste,
Collection, ficha M Performance, ritmo visual) y
`v5.3-audit/diseno-catalogo.md` (mecanismo de catálogo, copy exacto,
eliminación de cantidades fijas, prueba de crecimiento G1–G12).
Conflictos entre auditorías resueltos: el diseño de catálogo manda en
datos/estructura y la auditoría de recorrido en contraste/ritmo
(detalle en el reporte de entrega).

- **Contraste WCAG (recorrido §1):** `.button-wa` ahora sólido por
  defecto (blanco sobre `#0e6b34`, 6.62:1); hover `#0b5c2e`
  (8.13:1); token nuevo `--wa-on-dark #25D366` (9.46:1 sobre
  Obsidiana) solo para oscuro + variante `.button-wa.on-dark` como
  blindaje (ningún elemento la usa en v5.3); `--wa` como texto sobre
  Obsidiana (2.83:1) queda prohibido y así se anota en `tokens.md`.
  Migas de ATELIER en `.dark-band` corregidas de verdad (Titanio
  7.56:1, Marfil 16.23:1, `dark-muted` 7.46:1).
- **Collection (recorrido §2 + catálogo §2):** tarjetas primero y
  comparador después en `<details>` colapsado («Comparar dos
  volantes», clave nueva `v5.compare2.toggle`); presupuesto de primera
  pantalla en 390×844 con la lede exacta del catálogo (opción B: foto
  de tarjeta máx. 260 px en ≤640 px, total ≈824 px); hero ≤900 px
  `gap 20px / padding-top 32px`; foto de ficha máx. 220 px en móvil.
- **Ficha M Performance (recorrido §3):** se conservan los dos
  destinos (primario `.button-wa` con `wa.wheel.performance`; fantasma
  a `finder.html?volante=m-performance`); línea de alcance
  `v5.ficha.scope` junto al precio. Sin respaldo/garantía/condiciones.
- **Ritmo visual (recorrido §4):** Inicio en Obsidiana con la foto
  monocromática real del 220i (sin cambiar la foto); CTA primario
  «Explorar Collection» (`hero.cta1`), secundario «Ver el proyecto
  220i» (`hero.cta2`); descuento fuera del `hero.trust`. Collection en
  Marfil, rejilla ordenada 2×2 sin bento, `object-fit: contain` +
  scale-91 en volantes. Proyecto 220i: NO se repuso el vínculo
  220i→M Custom (SKU sin confirmar). ATELIER en Obsidiana con h1 «Tu
  proyecto, a tu medida» y lede con la pregunta por el proyecto
  completo; menú global «Compatibilidad» (`nav.finder`); «¿Le queda a
  mi BMW?» solo en fichas.
- **Catálogo (diseño completo):** `data/catalog.json` (esquema §1.7:
  4 productos reales con fotos/dimensiones/precios exactos +
  categorías, proyectos y `finder_rules`; 3 registros ficticios
  «PRUEBA — no publicar» en `draft`, nunca publicados),
  `templates/` (11 páginas + parciales `card`, `category-block`,
  `finder-rows`, `project-card`, `head-meta`, `jsonld-product`,
  `jsonld-itemlist`, `ficha`), `scripts/build.mjs` +
  `scripts/validate.mjs` (validaciones V1–V9, incluido grep de copy
  prohibido y de cantidades fijas), región GENERATED en `i18n.js`
  (ES+EN) y `app.js` leyendo las listas del JSON generado
  (`window.IMPARE_CATALOG`) en vez de `WHEELS`/`CMP_WHEELS`/`APPLIES`
  hardcodeados. Las categorías aparecen solo con ≥1 publicado; el
  Finder sigue siendo solo volantes BMW; rines/asientos solo
  «revisión por vehículo» sin veredicto automático; auto = consulta de
  unidad sin precio ni comparador. Relacionadas: misma categoría,
  hasta 3, sección oculta si hay 0.
- **Copy (diseño §6–7):** textos exactos ES/EN (title, H1 «El carácter
  de tu auto cambia en los detalles.», descripción, lede, FAQ — solo
  cambia `faq.a3` conservando el rango $38,000–$59,000 —, título
  «Collection», «Piezas relacionadas»); eliminadas TODAS las
  cantidades fijas de los grupos A–F (conservado el grupo G de
  mecanismo). Claves nuevas: `hero.cta2`, `v5.compare2.toggle`,
  `v5.ficha.scope`, `v5.compare.r.diameter_in/width_in/finish`;
  retiradas: `wheel.*`, `alt.msport*`, `wa.wheel.*`,
  `v5.compare.<id>.*`, `v5.ficha.eyebrow` (la eyebrow de ficha es
  ahora la etiqueta de categoría).
- **Prueba de crecimiento (diseño §6, solo en `v5.3-qa/`, eliminada
  al final):** G1–G12 pasaron (Collection con 3 bloques, menú/pie con
  Rines y Autos, 3 fichas de prueba, relacionadas, comparador con 5
  volantes, Finder con 4 filas, JSON-LD ItemList con 7 ítems, cambio
  ES→EN funcional verificado ejecutando `i18n.js`, sin regresión en
  las 4 fichas reales) y la retirada también (a `draft` y por borrado:
  404 en las 3 fichas, 0 menciones de PRUEBA, Collection con 4).
  La entrega en `v5.3/` lleva únicamente inventario real.
- **Correcciones durante la implementación:** la descripción EN de
  los proyectos en `data/catalog.json` se igualó a las claves de mano
  publicadas (§4.5 «sin cambio»); el escaneo V6 excluye también
  `og:image:alt` (misma excepción de accesibilidad que `alt`); el
  reemplazo de regiones GENERATED en `i18n.js` pasó a ser por líneas
  exactas (un `$` en un precio como `$1 MXN` ya no puede corromper el
  archivo — un build intermedio lo corrompió con líneas `$1`/`$2`
  literales; reparado y verificado byte a byte).
- **Verificación propia:** `node --check` 4/4; `validate: OK — 4
  publicados`; paridad ES/EN 389/389; noindex en 15/15 páginas;
  `robots.txt Disallow: /`; 0 cantidades fijas/prohibidas en texto
  visible; todas las imágenes referenciadas existen; regeneración
  limpia desde cero byte-idéntica (md5sum 17/17).
- **Pendientes que quedan:** fotos F1–F4 (costura, canto de carbono,
  paletas, reverso); respaldo/garantía sin aprobar; `wa.me` en Safari
  iOS/Instagram sin probar — ninguno se da por probado.

## v5.2 — Ronda de las 20 skills (2026-12-04)

Ronda de diseño + estructura/SEO sobre la base v5.1.5, en la rama
`mejora/v5.2`. Especificación: las dos auditorías
(`v5.2-audit/auditoria-diseno-copy.md`, `auditoria-estructura-seo.md`)
y la lista fusionada de 61 ítems (P0 #1–12, P1 #13–41, P2 #42–61).
Sin publicar en vivo en esta entrega; el preview es el vehículo de
revisión. Documentos de proyecto nuevos en `~/workspace/impare/`:
`tokens.md`, `indexacion-preparacion.md`, `PRODUCT.md`, `DESIGN.md`.

- **Contraste y tokens (cro/a11y, #1, #40):** `--titanio-deep`
  `#8f7a63` → `#6d5b49`; `--wa` `#1faa55` → `#0e6b34`. Derivados
  extraídos a `:root`: `--ok` `#2e5c3a`, `--error` `#8c2f2f`
  (sustituidos en `.result-tag--aplica/--no`, `.field--error`,
  `.field-error`); `#fff` como color → `var(--white)` en
  `.button-wa:hover` y `.wa-float`. El anillo `:focus-visible`
  sigue visible sobre Marfil (2 px `--titanio-deep`) y sobre
  Obsidiana (Marfil, regla nueva en `.dark-band`/`.footer`/
  `.menu-overlay`/`.menu-panel`, #59).
- **CTA a WhatsApp (cro, #3, #4, #7):** CTA primario de hero
  (`hero.cta.wa` «Escribir por WhatsApp») y de las 4 fichas
  (`v5.ficha.cta.wa` «Consultar este volante por WhatsApp») → enlace
  directo `wa.me/528123884279` con `target="_blank"`; «Ver la
  Collection» pasa a fantasma y el fantasma de ficha sigue a
  `finder.html?volante=<clave>`. Clave `v5.ficha.cta` eliminada.
  **Advertencia conocida (no resuelta):** en v5.1.2 se observó que
  `wa.me` no respondía al tocarlo en el navegador in-app de iOS
  (hipótesis sin probar del todo). El cambio se implementa igual,
  pero DEBE verificarse en el teléfono de Mauricio antes de
  cualquier publicación en vivo.
- **Fichas (#2, #17, #32):** quitado el `grid-template-columns`
  inline de «Los otros tres» (nueva clase `.wheel-grid--3`);
  eliminado el `.incl-summary` duplicado (HTML + claves
  `v5.ficha.incl.sum` + CSS + regla de orden en `media.css`) —
  queda solo «Qué incluye»; `wheel.*.fit` dividido en `fit.a`/`fit.b`
  (dos `<li>`, textos exactos de la auditoría §3.6).
- **Finder (a11y, #5, #21, #23, #46):** resultado con
  `tabindex="-1"` + `focus({ preventScroll: true })` tras mostrarlo
  y `aria-live="polite"` en `#finder-summary`/`#finder-result`;
  `data-i18n-aria` en los radiogroups (`finder.aria.modelo/gen/ano`);
  paso 1 en 3 fieldsets (Serie / X / Otros) con legend, sin cambiar
  `name`/valores ni `app.js`; precio en cada fila del resultado
  (`.result-price`, claves `wheel.<clave>.price` existentes).
- **La Firma (#6, #19, #20, #48):** eliminada «Foto pendiente…»
  (HTML + clave `firma.photo.note` ES/EN); «Lo que no hacemos» →
  «Nuestro compromiso» («Solo piezas OEM, verificadas auto por auto
  y revisadas contigo, en persona, antes de instalar.»); H1 nuevo
  «Una firma de personalización premium para BMW.» y lede sin su
  primera frase repetida; `<figure>` con `assets/atelier-cabina.webp`
  y pie «La cabina del 220i, con el M Competition de Alcántara.»
  (`firma.founders.cap`).
- **Hero (#15, #16, #41):** `<em>` fuera del h1 (claves `hero.h1`
  ES/EN, regla CSS eliminada); línea de confianza bajo el CTA
  (`hero.trust`, estilo `.hero-trust`); entrada animada por
  IntersectionObserver sobre `.hero-editorial > *` (clase `.in`,
  800 ms `var(--ease-out)`, solo transform/opacity, respetando
  `prefers-reduced-motion` con la variable `reducedMotion`
  existente; CSS cerrado sobre `html.js`).
- **Copy (#18, #31, #45, #49, #56):** reescritos `wheel.msport.desc`
  y `wheel.custom.desc` (textos exactos §3.4–3.5); rango de precios
  añadido a `faq.a3` y `atelier.faq.a2` («Los cuatro volantes van de
  $38,000 a $59,000 MXN.»); `·` → `, ` en `wheel.*.line`/`data`
  (el eyebrow ALL-CAPS se mantiene por decisión); placeholders con
  `…` final («Nombre y apellido…», «Ej. Serie 3 2020…»); lede de
  Collection reescrito (§2.4).
- **Movimiento y táctil (#8, #25, #26, #27, #47, #53, #60, #61):**
  `:root` con `--ease-out` y `--ease-drawer`; 160 ms
  `var(--ease-out)` en `.button`, `.wheel-card`, `.sticky-cta`,
  `.to-top`; `.button:active { transform: scale(.97) }`; targets
  ≥44 px (`.lang-toggle button`, `.wa-icon` en móvil,
  `details.menu summary`, `.menu-toggle`); hover solo bajo
  `@media (hover: hover) and (pointer: fine)` (`.wheel-card`,
  `.button` incl. `.on-dark`/`.button-wa`, `.button-ghost`,
  `.quiet-link`, `.wheel-wa` — con `.wheel-wa:hover` nuevo);
  texto mínimo `.75rem` en `.eyebrow`, `.avail-badge`,
  `.result-tag`; reduced-motion a `.01ms` (no `none`);
  `touch-action: manipulation` en botones;
  `overscroll-behavior: contain` en `.menu-panel`/`.menu-overlay`/
  `.lightbox`; `--sans` sin Roboto/Helvetica/Arial; nudge del
  slider 1500 ms → una sola ida de 300 ms, amplitud 12 → 8.
- **Flotantes y safe areas (#9, #28):** `visibility: hidden` en el
  estado oculto de `.sticky-cta` y `.to-top` (con transición de
  visibilidad retardada para que el fade-out siga funcionando);
  `env(safe-area-inset-*)` en `.wa-float`, `.sticky-cta`, `.to-top`
  (+ variantes `body.has-sticky`, ≤640 y ≤360) y
  `viewport-fit=cover` en las 15 páginas.
- **liquid-glass y theme-color (#29, #30):** etiqueta
  `<script src="liquid-glass.js">` eliminada de las **15** páginas
  (la auditoría decía 12; el grep probó que las 15 lo cargaban) y
  archivo conservado en el repo, sin uso; `<meta name="theme-color"
  content="#F2EEE8">` en las 15.
- **JSON-LD y SEO (#11, #12, #36, #37, #38):** JSON-LD estático en
  `<head>` (nunca por JS): Inicio Organization+WebSite (`@graph`,
  sin sameAs/SearchAction/telephone); cada ficha Product (precio
  38000/45000/50000/59000 MXN, `InStock`, «Primera compra: 10% de
  descuento» como texto) + BreadcrumbList; Collection ItemList +
  BreadcrumbList; BreadcrumbList en proyecto-220i, proyecto-x5-x6,
  proyectos, finder, atelier, firma. Sin aggregateRating/review ni
  FAQPage. Breadcrumbs visuales en 13 páginas (todas salvo Inicio y
  404) con `aria-current="page"`. Títulos/meta reescritos (§2.2):
  fichas «Volante M Sport BMW — $38,000 MXN | IMPARE Automotive»
  (y análogas), Inicio «Volantes BMW OEM en Monterrey | IMPARE
  Automotive» + description 150–160 (ES 150, EN 160 — la variante
  EN elegida es «…, no obligation.»); M1/M2 recortada a ≤160;
  firma ampliada a 150–160 (ES 151, EN 154). Em dash → `:` en las
  8 meta descriptions de fichas. `og:image:alt` en las 14 páginas
  que lo carecían. Enlaces a proyecto-x5-x6 desde Inicio (FAQ q4)
  y Collection («Antes de elegir»); a proyecto-220i desde
  Collection y desde volante-m-custom-alcantara.
- **Navegación y pie (#35, #50, #51, #52):** Finder como 6.º ítem
  de nav (escritorio + móvil) y columna «Volantes» en el footer
  (4 fichas + Finder) en las 15 páginas; eliminado el enlace
  «Volver arriba» del footer (queda el botón flotante);
  `footer.note` dividido en `footer.note.a` (global) y
  `footer.note.b` (frase X5/X6 solo en proyectos.html y
  proyecto-x5-x6.html); `translate="no"` en logo, nombres de
  volante y «ATELIER».
- **Comparador (#33):** las 4 `<option>` escritas en cada `<select>`
  de collection.html (con `data-i18n`, traducen solas);
  `fillCmpSelect` en `app.js` ya no borra ni duplica opciones: si
  el select ya tiene opciones, solo fija `sel.value`.
- **Rendimiento (#13, #14, #57):** `loading="lazy"`
  `decoding="async"` en las 5 imgs bajo el fold de Inicio y las 4
  de Collection (hero con `fetchpriority="high"`); variantes ~800 px
  WebP generadas con PIL (LANCZOS, calidad 80) —
  `volante-m-sport-800.webp`, `volante-m-competition-800.webp`,
  `volante-m-performance-800.webp`,
  `volante-m-custom-alcantara-800.webp` (~38–46 KB frente a
  ~155–188 KB), `hero-220i-cabina-800.webp` — con `srcset`+`sizes`
  en Inicio/Collection/fichas (25 referencias); `width`/`height`
  corregidos a los reales medidos con PIL (detalles 400→480/500,
  `despues.webp` 1200×800→1290×735); `width`/`height` en el `<img>`
  del lightbox; `min-height` reservado en `.compare2` (340 px) y
  `#finder-result` (220 px); `tabular-nums` en precios y
  `.compare2-table td`.
- **Menú móvil (#39, #44):** overlay con `role="dialog"`,
  `aria-modal="true"`, `aria-label` = `t('nav.mobile.aria')`
  («Menú móvil», no el literal «Menú» de la lista) y trampa de foco
  con Tab (mismo patrón que el lightbox); hamburguesa con morph a
  X (dos `.burger-line`, `rotate ±45deg`, clase `open` en el botón
  y `details[open]` en el respaldo sin JS) + stagger de entrada
  (300 ms, delays 0/40/80/120/160/200/240 ms — 7 enlaces, no 5/6:
  el panel y el overlay incluyen el enlace WhatsApp además de los
  6 de navegación).
- **ATELIER (#22):** `id` en cada `.field-error` (`err-nombre`,
  `err-modelo`, `err-cambio`) + `aria-describedby` en
  `showError`/`clearError`; quitado `autocomplete="off"` de
  «Tu BMW».
- **Bento y Double-Bezel (#42, #43):** bento asimétrico solo en
  escritorio y solo en Inicio (3 columnas: primera tarjeta 2 filas
  con foto más grande, última 2 columnas) y Collection (2 columnas:
  primera 2 filas, última 2 columnas en la fila 3); sin huecos en
  ambos; a ≤640 colapsa a 1 columna y los spans se anulan (la regla
  `.page-index .wheel-grid` tiene más especificidad que
  `.wheel-grid`, así que el reset se repite explícitamente en
  `media.css`; a 901–1200 px el bento de 3 columnas persiste por la
  misma especificidad y llena las 6 celdas sin huecos).
  Double-Bezel: `.wheel-card-wrap` marco exterior (`var(--paper)`,
  borde, `radius: 2rem`, `padding: 6px`) + `.wheel-card` núcleo
  (`radius: calc(2rem - 6px)`); SVG de WhatsApp envuelto en
  `<span class="btn-ico">` (círculo 28 px,
  `rgba(255,255,255,.14)`; hover `translate(1px,-1px) scale(1.05)`).
- **Encabezados (#58):** h3→h2 en aviso-privacidad (3), términos
  (4), proyectos (2), firma (3), con estilos `.principle h2`,
  `.faq-item h2`, `.project-card h2` a juego.
- **Proyecto X5/X6 y vídeo (#54, #55):** enlace a Collection al
  final de proyecto-x5-x6.html (`x6.cta.collection`, clase
  `.quiet-link`); pie del vídeo de proyecto-220i con la duración
  medida con ffprobe: **7.207200 s, sin pista de audio** → «Vídeo
  de 7 segundos, sin sonido».
- **Presupuesto de altura a 390 px (fichas):** las breadcrumbs
  nuevas añaden ~41 px a la primera pantalla, así que el presupuesto
  D2 se reequilibró con tres recortes pequeños en `media.css`
  ≤640: padding superior de breadcrumbs 18→10, padding-top de
  ficha 24→16, foto 300→290 px (el aro sigue viéndose entero).
  Nuevo cálculo documentado: **765 px** (h1 a 1 línea) /
  **812 px** (2 líneas); pesimista (h1 2 líneas + precio a 3
  líneas) **839 px ≤ 844**. Nota: el precio a 3 líneas no se
  alcanza con los textos actuales a 360–390 px; el caso pesimista
  es margen de seguridad.
- **i18n:** 363 claves ES + 363 EN, paridad completa. Eliminadas:
  `v5.ficha.cta`, `firma.photo.note`, `hero.cta2`,
  `v5.ficha.incl.sum`, `menu.summary`, `footer.note` (→ `.a`/`.b`),
  `wheel.*.fit` (→ `fit.a`/`fit.b`). Nuevas: `hero.cta.wa`,
  `hero.trust`, `v5.ficha.cta.wa`, `nav.finder`,
  `footer.nav.wheels`, `crumb.aria`, `lightbox.open.aria`,
  `finder.aria.modelo/gen/ano`, `finder.legend.serie/x/otros`,
  `v5.compat.p220/x6`, `x6.cta.collection`, `firma.founders.cap`.
- **Fallbacks ES estáticos:** sincronizados con las claves nuevas en
  los HTML (el `apply()` de i18n los corregiría en runtime, pero el
  HTML sin JS ya debe decir lo mismo): `·` → `, ` en
  `wheel.*.line`/`data` (24 ocurrencias), descs de M Sport y M
  Custom, lede de Collection, `faq.a3`, `atelier.faq.a2`, H1/lede/
  §2 de La Firma y pie del vídeo 220i. Al hacerlo se encontraron y
  eliminaron 8 atributos `translate="no"` duplicados en las
  `<option>` del comparador (el HTML toleraba el duplicado; ya no
  queda ninguno en el sitio).
- **QA:** `node --check` OK en `app.js` e `i18n.js`; script de
  verificación `/tmp/v52_verify.py`: 324 claves `data-i18n*` del
  HTML existen en ES; 12 bloques JSON-LD parsean como JSON válido;
  cero Mauricio/Edgard/«Foto real»/«raya roja en las 12»/módulo/
  kit/adaptador/bolsas de aire en texto visible («raya roja»
  aparece 16x solo en `alt` de fotos, excepción permitida);
  precios exactos en Inicio, Collection y fichas (los precios de
  primera compra nunca estuvieron en las tarjetas de Inicio, ni
  en v5.1 — no es una regresión; el 10% se comunica en la línea de
  confianza del hero); theme-color, `viewport-fit=cover` y cero
  `liquid-glass.js` en las 15 páginas; breadcrumbs en 13;
  `nav.finder` 45 ocurrencias (3 por página: escritorio, móvil,
  footer); columna Volantes en los 15 footers; noindex intacto en
  las 15 páginas y `robots.txt` con Disallow.
- **Tensiones documentadas:** (1) hero oscuro Obsidiana vs guía de
  taste-skill — gana la identidad fijada por Mauricio; (2)
  casi-negro + un solo acento vs defaults de frontend-design —
  gana la identidad; la diferenciación viene de tipografía, layout
  y fotografía real.
- **Pendiente (decisión de Mauricio):** header como píldora
  flotante; alternativas de h1 del hero; h1 de ATELIER «Tu
  proyecto, a tu medida.»; URLs `/en/` con hreflang; quitar el
  noindex / publicar sitemap / canonicales (paquete preparado en
  `~/workspace/impare/indexacion-preparacion.md` — hay que resolver
  antes de activar si aviso/términos van en el sitemap de 14 URLs
  o se quedan fuera, sitemap de 12); `og:type=product` en fichas
  (cuando se indexe); migrar a `/volantes/{slug}` (no migrar sin
  301 reales). Verificación en el teléfono de Mauricio del tap
  `wa.me` en el in-app de iOS y del resto de la ronda en el preview.

## v5.1.5 — Sexta ronda de correcciones (2026-12-03)

Confirmación de Mauricio (17:48, respuesta a la tarjeta de v5.1.4): «Sí, quítala también del texto». Misma rama `mejora/v5.1`. Se publica en vivo en esta entrega.

- **La raya sale también del texto visible:** se quita «Raya roja en las 12» / «red stripe at 12» de líneas wheel-data (`wheel.msport.data`, `wheel.msportm1m2.data`), líneas de tarjeta (`wheel.msport.line`), lede de la ficha M Sport (`wheel.msport.desc`), meta/og/twitter descriptions de `volante-m-sport.html` y descripciones JSON-LD de M Sport y M Sport M1/M2 (ES+EN). Reescritura mínima para que las frases queden gramaticales («Piel · Brazos plateados», «El M Sport de siempre, con piel y brazos plateados.»). Fallbacks ES en los HTML actualizados a juego con las claves.
- **Fotos y alts NO se tocan:** la raya se sigue viendo en las fotos frontales, y los atributos `alt` la siguen describiendo (`alt.msport`, `alt.msportm1m2`, `alt.atelier.macro` ES+EN) — el alt es descripción de accesibilidad para quien no ve la foto; «la gente ya la ve» no aplica ahí. Documentado en QA §27.
- **QA:** qa-v5.1.js con §27 nuevo (cero «raya»/«stripe» en texto visible con alts excluidos, JSON-LD y metas limpios, alts conservados) y los dos checks DICT de §26 invertidos (desc/data ya no mencionan la raya). Paridad i18n 346/346 (sin claves añadidas ni eliminadas).

## v5.1.4 — Quinta ronda de correcciones (2026-12-03)

Orden explícita de Mauricio (voz, 3 Dic 17:40): «En los detalles de los volantes, lo de raya roja a las doce, no ocupas decirlo, explicarlo, la gente ya lo ve. Y lo entiende. Entonces nomás quítalo y ya.» Misma rama `mejora/v5.1`. Sin publicar en vivo en esta entrega.

- **Ítems «Raya roja en las 12» fuera de «El detalle»:** se eliminan los ítems de la raya en M Sport y M Sport M1/M2 — archivo del recorte (`detalle-msport-raya.webp`, `detalle-msportm1m2-raya.webp`), claves de caption ES+EN (`wheel.msport.d1`/`d1.alt`, `wheel.msportm1m2.d1`/`d1.alt`) y `<figure>` en cada ficha. Ambas fichas quedan con 2 detalles y grid de 2 columnas en escritorio (`.detail-grid--2`, la misma clase que ya usaba M Performance). M Custom queda con 3 detalles, sin cambios. Quedan 9 recortes en total.
- **Tercer detalle de M Performance — CANCELADA:** la propuesta pendiente de v5.1.3 (caption «Raya roja en las 12» con recorte de la raya como tercer detalle del M Performance) queda cancelada por la misma orden: el M Performance NO gana ningún ítem nuevo y se queda con sus 2 detalles.
- **La raya NO se toca fuera de «El detalle»:** sigue visible en la foto frontal de cada volante y sigue mencionada en las descripciones (`wheel.msport.desc`, `wheel.msport.data`, alts de la foto frontal y metas) — ahí se ve y ahí se queda. Solo se quitan los ítems de la galería.
- **QA:** qa-v5.1.js con §26 nuevo (cero referencias a los archivos y claves borrados, archivos inexistentes, conteo de figuras por ficha, raya intacta en descripciones) y checks viejos actualizados (paridad i18n 346/346, D5 por ficha, §25 C1, §4/§5/§9 sin la raya).

## v5.1.3 — Cuarta ronda de correcciones (2026-12-03)

Verificación en nube del preview de v5.1.2 (16:50–16:53) + corrección de los recortes de «El detalle». Misma rama `mejora/v5.1`. Sin publicar en vivo en esta entrega.

- **Hipótesis del caché — CONFIRMADA con evidencia:** el preview servía la versión v2 = commit 725eecf (v5.1.1), no 0e5e322. `artifact.status` lo confirmó (versión viva v2, request de re-sincronización a 725eecf) y el diff git muestra que 725eecf carecía de los fixes D1 (CTA a Finder), D6 (cabecera opaca), D7 («(opcional)») y de las reglas `.footer`/`.menu-overlay .lang-toggle` (D4). Por eso la verificación en nube vio comportamiento viejo en los 4 puntos. La re-sincronización de v5.1.2 no llegó a crear una v3 en el artefacto. Acción: re-sincronizar el preview con esta ronda y re-verificar con sesión limpia (tarea del padre, con navegador).
- **D4 «ES» invisible — NO es bug de la fuente:** investigación con `git diff 725eecf 0e5e322`: v5.1.2 añadió exactamente las dos reglas que faltaban (pie y overlay); el marcado y el JS ya eran correctos (el toggle del pie está en `index.html:227` dentro de `<footer class="footer">`; el del overlay se construye en `app.js:459-461`; `i18n.js:902-905` aplica `aria-pressed` + `active` a los cuatro toggles). En 725eecf el botón activo caía en `color: var(--ink)` #101215 sobre fondo #101215 (contraste 1:1). Sin cambios de código en esta ronda por D4. **Pulido pendiente (no D4):** si el idioma guardado es EN, los botones del overlay nacen mostrando ES como activo hasta el primer toque (i18n.js corre antes de que app.js cree el overlay); con el CSS nuevo ambos estados son visibles, solo el indicador queda desincronizado.
- **Recortes «El detalle» (defecto real, independiente del caché):** causa raíz — la galería usa `.detail-grid img { object-fit: cover }` en baldosa cuadrada 1/1 y 3 recortes M1/M2 eran apaisados (800×400, 900×400), así que la baldosa cortaba los botones en la página aunque el archivo los contuviera. 5 regenerados como cuadrados 500×500 desde las fotos de estudio 1400×1400, con coordenadas medidas por análisis de color (no a ojo): detalle-msport-insignia (mostraba el logo M del radio inferior), detalle-msportm1m2-m1m2, detalle-performance-carbono (mostraba sobre todo la botonera), detalle-performance-m1m2 (insignia cortada, botones pequeños, vacío blanco), detalle-custom-m1m2 (mismo defecto que Performance). Los 5 re-inspeccionados visualmente: muestran lo que su caption dice. 6 OK sin tocar. `detalle-performance-raya.webp` ELIMINADO con su caption (claves `wheel.performance.d3`/`d3.alt` ES+EN): el M Performance no tiene radio superior (3 radios), cualquier recorte cuadrado del aro superior es >50% vacío. La ficha queda con 2 detalles y grid de 2 columnas en escritorio (`.detail-grid--2`; ≤900px/≤640px lo sobrescribe media.css). Respaldo de los 6 originales en `/tmp/v513-backup/`.
- **Pendiente:** tercer detalle de M Performance (opción honesta: caption «Raya roja en las 12» con recorte de la raya, como en M Sport — decisión de Mauricio, no hay foto nueva que tomar); tap de WhatsApp del Finder en in-app sin verificar; verificación visual real a 390/1440 px por el padre en el preview; origen del viejo «después» sin identificar; sin foto acreditada del pre-LCI en el 220i.
- **QA:** qa-v5.1.js con §25 nuevo (versión servida/CHANGELOG, pie ES, recortes) y checks viejos actualizados (D5 por ficha, §20 con clase extra, §4/§9 sin la raya, §5 con cuadrados).

## v5.1.2 — Tercera ronda de correcciones (2026-12-03)

Siete defectos de la verificación con navegador en el preview de v5.1.1, en la misma rama `mejora/v5.1`. Sin publicar en vivo en esta entrega.

- **D1 CTA a Finder:** el CTA principal de las 4 fichas ya no abre WhatsApp: ahora es `finder.html?volante=<clave>` (m-sport, m-sport-m1-m2, m-performance, m-custom-alcantara), clase `button` (no `button-wa`), sin `target="_blank"` ni `data-wa`, rótulo «Consultar compatibilidad» intacto. El enlace fantasma «¿Le queda a mi BMW?» sigue al mismo Finder. **Pendiente:** el tap al botón de WhatsApp del Finder en el in-app no está verificado (riesgo residual: mismo patrón `wa.me` + `target="_blank"` que el CTA viejo).
- **D2 Primera vista móvil de ficha:** el `button-row` se mueve en el DOM justo después del bloque de precio y antes del `incl-summary` en las 4 fichas; en `media.css` ≤640px la foto se limita a `max-height: 300px` y se reducen márgenes/gaps. Presupuesto de altura a 390×844: 749 px con h1 a 1 línea, 796 con h1 a 2 líneas, caso pesimista 823 ≤ 844. Escritorio sin cambios.
- **D3 Píldora:** hallazgo — en v5.1 NO hay píldora en las 4 fichas (en v5.0 sí la había): lo del teléfono en ficha pudo ser caché viejo; en el Finder sí estaba y el observador no vigilaba `.result-row`/`.result-tag`. Fix en 3 capas: (1) `app.js` elimina la píldora del DOM en móvil en fichas (`data-page` volante-*) y Finder; (2) `media.css` ≤768px `display:none` a `.sticky-cta` en esas páginas por clase de body; (3) el observador vigila además `.incl-summary`, `.result-row`, `.result-tag`, `.finder-step` y otros. **Hipótesis sin tocar:** el círculo verde `.wa-float` (52 px, fijo abajo-derecha) podría ser el que tapa el extremo de líneas en ficha — queda constancia, no se tocó en esta ronda.
- **D4 «ES» invisible:** el «ES» era el overlay construido por JS (`app.js`), que caía en la regla base de cabecera (tinta Obsidiana sobre fondo Obsidiana, 1:1); fix con reglas `.menu-overlay .lang-toggle` y las mismas en `.footer` (activo en Marfil, inactivo en Marfil atenuado).
- **D5 Lazy:** `loading="lazy"` quitado de las 12 ampliaciones de «El detalle» (3 por ficha); las ruedas relacionadas conservan lazy (3 por ficha). La regla A2 de v5.1.1 (6 lazy por ficha) queda sustituida por esta.
- **D6 Cabecera opaca:** fondo sólido `var(--marfil)`, sin `backdrop-filter`; retirada la llamada `liquidGlass(nav, …)` en `app.js` que lo reinyectaba. `liquid-glass.js` se conserva como utilidad, sin uso en la cabecera.
- **D7 ATELIER opcional:** etiqueta `atelier.f.pres` → «Tu presupuesto (opcional)» / «Your budget (optional)», fallback en `atelier.html:91`; el campo sigue sin `required`; «Lo vemos en persona» intacto.
- **Pendiente:** la prueba en el iPhone requiere recarga forzada por el caché viejo (píldora pre-A1); la verificación visual real a 390 px la hará el padre después con el navegador del dispositivo.
- **QA:** qa-v5.1.js con §24 nuevo (D1–D7) y el check A2 actualizado a la regla D5.

## v5.1.1 — Segunda ronda de correcciones (2026-12-03)

Inspección visual del 220i (23 fotos de `fotos-220i-lci/originales/`): el MISMO volante M Competition de Alcántara LCI en todas; el único archivo incorrecto era `assets/volante-220i-despues.webp` (pre-LCI circular de piel con M1/M2, origen no acreditado como este 220i). Correcciones de Mauricio + 5 defectos de la verificación con navegador, en la misma rama `mejora/v5.1`. Sin publicar en vivo en esta entrega.

- **A1 Píldora flotante:** eliminada de `collection.html`, las 4 fichas, `proyecto-220i.html` y `proyectos.html` (tapaba precios y galería). En las demás páginas se conserva pero el observer ahora vigila cualquier contenido que podría tapar (`main .button, .wheel-card, .project-card, figure, .price, .wheel-price-*, .ba-pair, .field`), además del pie.
- **A2 Carga en blanco:** `loading="lazy"` quitado del contenido inicial (tarjetas de Collection e Inicio, tarjetas de Proyectos, banda ATELIER, 4 figuras de proyecto-220i; el hero ya era eager con `fetchpriority`). Lazy queda SOLO en las galerías de detalle de las 4 fichas (6 imágenes c/u, bajo el pliegue). `.ratio-frame`, `.hero-photo`, `.hero-band`, `.ba-pair img` y `.project-full` con fondo Marfil (translúcido en banda oscura), nunca blanco vacío. JS/CSS muerto de `.reveal` eliminado (era código muerto: ningún HTML tenía la clase).
- **A3 Ancla:** `html { scroll-padding-top: 88px; }` (cabecera fija ~65px: 14px padding + ~36px contenido + borde) y `scroll-margin-top: 88px` en `#main` y en `main h1/h2`: ningún titular queda bajo la cabecera al navegar desde el menú.
- **A4 EN:** botón `.to-top` usa `t('footer.top')` + `data-i18n-aria="footer.top"` en las 15 páginas. Claves nuevas ES+EN con su `data-i18n-aria`: `nav.main.aria`, `nav.mobile.aria`, `footer.nav.sections`, `footer.nav.notices` (también en el menú overlay construido por JS). «La Firma» sin traducir en EN es DECISIÓN CONSCIENTE (nombre propio, igual que ATELIER), documentada en comentario en `i18n.js` junto a `nav.firma`. Comparador: la selección ahora vive en variables propias (`cmpAKey`/`cmpBKey`) y se restaura por clave al reconstruir las opciones; antes se re-leía `sel.value` tras `innerHTML=''`, frágil ante cualquier reconstrucción que pierda la selección (en jsdom el mecanismo viejo preservaba en ES→EN, EN→ES y menú overlay; el reporte de reseteo no se reprodujo, así que se blindó el mecanismo en vez de afirmar una causa no verificada).
- **A5 ATELIER:** verificado, sin cambios: el presupuesto NO es obligatorio (select sin `required`, opción «Lo vemos en persona» presente, envío con «Elige…» pone '—' en el mensaje de WhatsApp) y no se pide teléfono.
- **B6 Inicio:** `hero.cap` reescrito exacto: ES «BMW 220i M Sport 2021 / Volante M Competition de Alcántara», EN «BMW 220i M Sport 2021 / Alcantara M Competition steering wheel». El nombre del proyecto no se renombra.
- **B7 «Foto real»:** eliminados los 3 `<p class="ba-src">` de `proyecto-220i.html` y borradas sus 3 claves de `i18n.js` ES+EN (`p220.after.src`, `p220.cabina.src`, `p220.frontal.src`). `atelier.cap` sin sufijo: «Alcántara del M Competition instalado en el 220i.» (EN equivalente). Cero «Foto real» (insensible a mayúsculas) y cero «IMG_83» en captions en todo el sitio ES+EN. Se quedan: los figcaption de contenido, «IMAGEN DE REFERENCIA» (X5/X6), «PROYECTO DOCUMENTADO» (220i) y el «Foto de referencia…» del antes (stock, honesto).
- **B8 Antes/después 220i:** el «después» ya no es el pre-LCI: nueva derivada `assets/volante-220i-despues-alcantara.webp` 1280×720 WebP desde IMG_8326 (cabina alterna limpia; recorte 16:9 centrado en el aro; leída y verificada visualmente: Alcántara mate, fondo plano, franja roja, M1/M2 rojos, carbono, sin personas en el recorte). `p220.p1` cuenta la secuencia real: fábrica → volante circular pre-LCI con M1 y M2 → M Competition de Alcántara. `alt.ba.despues` describe la imagen nueva. El paso pre-LCI va SOLO en texto (cuenta de Mauricio sobre su propio auto, sin foto acreditada). `volante-220i-despues.webp` BORRADO de `assets/` (no quedaba referenciado en ninguna página; queda en el historial de git y en `v5.0/`). Sin tocar: hero, foto grande (IMG_8309), cabina (IMG_8323), video, póster, macro ATELIER ni el «antes».
- **B9 La Firma:** cero nombres en el copy público — se revocó la decisión v5.1 punto 12 por orden de Mauricio. `firma.founders.h` → «Los fundadores» / «The founders»; `firma.founders.p` → «IMPARE nació en Monterrey. Cada volante se revisa en persona, antes de entregarlo.»; `firma.photo.note` → «Foto pendiente: un retrato de los fundadores revisando una pieza juntos.» (EN equivalentes). El CHANGELOG, registro interno de desarrollo, conserva los nombres.
- **i18n:** 352 claves ES + 352 EN, paridad completa, cero huérfanas (+4 aria, −3 src).
- **Pendiente:** origen del viejo «después» sigue sin identificar (no está en `originales/`); no hay foto acreditada del pre-LCI instalado en el 220i — el paso intermedio es solo texto. Verificación visual real (390/1440 px) pendiente por el padre en el preview.
- **QA:** qa-v5.1.js con §23 nuevo (A1–A5, B6–B9) y checks viejos actualizados con comentario donde chocaban con decisiones nuevas (Edgard en firma, procedencia «Foto real», reveal como no-op → eliminado).

## v5.1 — Revisión móvil, compra y fotografía (2026-12-03)

Revisión de la v5.0 en vivo (main 3a9d0c3, QA 988/988). Trabajo solo en `v5.1/`; `v5.0/` queda como registro, sin tocar. Sin publicar en vivo en esta entrega.

- **P0 (1) Desborde 360–430 px:** `overflow-x: clip` en html/body, `min-width: 0` en los hijos de las rejillas, cabecera compacta en móvil (gap y padding reducidos) y fuera la tabla comparativa ancha de 4 columnas (la sustituye el comparador de 2). Sin elemento que exceda el viewport en ese rango por construcción; la verificación visual real a 390 px la hace el QA.
- **P0 (2) Una sola acción contextual por pantalla:** el botón flotante «Hablar de mi proyecto» ya no es global: está oculto hasta que ningún CTA principal está a la vista y el pie aún no se ve (IntersectionObserver), y `body.has-sticky` reserva 76 px al final de la página y sube el flotante de WhatsApp y el volver arriba para que no cubran nada. En ATELIER no existe (el formulario ya es la acción). Fuera también el fundido de salida de página (`body.leaving`).
- **P0 (3) ES/EN en todo:** español como idioma inicial (antes se detectaba el idioma del navegador; la elección explícita en `localStorage` se sigue respetando). El menú móvil ya traduce: el overlay construido por JS ahora conserva las claves `data-i18n` de cada enlace (antes copiaba el texto y se quedaba en el idioma inicial: de ahí el «Home»/«Projects» en ES) y el botón Menú también traduce.
- **P0 (4) Sin fundidos que vacíen contenido:** se quitó la clase `reveal` de las 15 páginas (título, imagen, precio y CTA aparecen con el contenido inicial). El CSS/JS del reveal queda como no-op. `prefers-reduced-motion` ya se respetaba y sigue.
- **P0 (5) Fichas reordenadas:** escritorio: foto grande + nombre, precio, resumen de qué incluye y CTA en un solo bloque; especificaciones largas después (nueva sección «Especificaciones» con el relato y los datos). Móvil (vía `order` + `display:contents`): nombre, foto frontal, precio de lista, precio de primera compra, «Consultar compatibilidad». Junto al precio, resumen verificable con solo lo confirmado (pieza con sus botones y mandos, verificación por vehículo en persona, instalación documentada). CTA principal ahora «Consultar compatibilidad»; enlace secundario al buscador.
- **P0 (6) Finder:** «APLICA» pasa a «Compatible en principio · requiere revisión» (ES/EN) y los cuatro textos de aplica ya no dicen «sin adaptadores». «No lo sé» se conserva. Desde una ficha llega `?volante=` (m-sport, m-sport-m1-m2, m-performance, m-custom-alcantara): el Finder muestra el volante elegido, lo conserva en la URL y lo transmite al mensaje de WhatsApp junto con modelo, año y pieza. Nueva nota bajo el resultado: los mandos que trae la pieza no son funciones verificadas en el auto.
- **P1 (7) Inicio:** hero con toma real del 220i, aro protagonista: frontal IMG_8309 (la de menos distracciones: sin botella, sin reflejo amarillo, sin exceso de asiento), en monocromo con sombras levantadas (`assets/hero-220i-frontal-mono.webp` 1200×1600) y recorte específico para móvil (`assets/hero-220i-frontal-mono-mobile.webp` 1200×900, 4/3, centrado en el aro). Texto a dos frases. En móvil el texto va primero y la foto después, para que «Ver la Collection» se vea completa en primera pantalla a 390×844. Originales sin tocar.
- **P1 (8) Collection:** fuera las 4 filas alternadas: comparador ANTES del listado (dos selectores + tabla de material, radios, M1/M2, precio y primera compra; en móvil compara 2 modelos dentro del ancho) y cuadrícula 2×2 en escritorio, compacta de 2 columnas en móvil. Tarjetas con caja, nombre, rasgo distintivo y precio; sin repetir WhatsApp ni disponibilidad en cada tarjeta: una sola línea común y un solo acceso a WhatsApp bajo el listado.
- **P1 (9) Fichas:** la galería son la frontal + 3 ampliaciones, identificadas como lo que son («Ampliaciones de la foto de estudio: recortes de la misma foto…»). Fuera «Sin retoques» (no se puede acreditar). No hay fotos de tres cuartos, costura, encuentro material-carbono ni reverso/paletas: no se inventaron; las tomas pendientes por producto van en el informe de entrega.
- **P1 (10) Proyectos:** 220i protagonista a todo lo ancho en el listado; X5/X6 en segundo plano como referencia. En la página del 220i, antes/después como imágenes independientes (los ángulos no coinciden), cada una con su procedencia, más la foto completa del resultado de frente (IMG_8309) y la cabina (IMG_8323) con su procedencia. SIN vínculo del 220i al M Custom Alcántara: el CTA ya no lleva a esa ficha (va a la Collection), el mensaje de WhatsApp es genérico y se quitó la frase «Es el volante que hoy lleva el 220i del proyecto» de la ficha del M Custom (meta + texto). El nombre «M Competition de Alcántara» del proyecto no se renombra (pregunta abierta).
- **P2 (11) ATELIER:** se mantiene Obsidiana; el foco pasa de la cabina iluminada al material y a la atención personal. Banda nueva: macro real de la Alcántara instalada en el 220i (`assets/atelier-alcantara-macro.webp`, recorte de IMG_8321, con su procedencia en el pie). Botón «Solicitar una cita privada» junto al título. Formulario reducido: nombre, BMW (modelo + año en un solo campo) y qué quiere cambiar; presupuesto opcional; sin campo de teléfono (el flujo abre WhatsApp). Botón final «Continuar en WhatsApp» y nota de cómo se confirma la cita (por WhatsApp, con día, hora y dirección en San Pedro; confirmada al responder).
- **P2 (12) La Firma:** identifica a Mauricio Zamora y Edgard como fundadores y explica cómo es la cita privada en San Pedro. Sin foto de personas: se señala la toma pendiente («Foto pendiente: un retrato de Mauricio y Edgard revisando una pieza juntos»). La sala sigue «en desarrollo», sin implicar showroom operativo.
- **i18n:** 351 claves ES + 351 EN, paridad completa, cero huérfanas (verificado por script, no por QA formal). Se borraron las claves que dejaron de usarse (teléfono/año/mensaje de ATELIER, `alt.atelier`, `p220.slider.cap`, `v5.row.*`, `v5.compare.c0/p`, `v5.compare2.h`, `alt.hero220i`).
- **Aviso para el QA (qa-v5.1.js):** `qa-v5.js` prohíbe «Edgard» en todas las páginas; la v5.1 lo añade a `firma.html` por decisión explícita de la revisión (punto 12), así que ese chequeo debe excluir `firma.html`. La verificación visual real (390/430/768/1440 px) sigue pendiente por el QA.

## v5.0 — Rediseño integral (2026-12-03)

Brief de ChatGPT (director creativo) en `brief-v5-chatgpt.md`; Pecas ejecuta. Base v4.1.3, rama nueva `redesign/v5.0`, trabajo en `v5.0/` (v1.5 queda intacto en v4.1.3). Sin publicar en vivo en esta entrega.

- **Sistema claro, editorial:** Marfil de fondo, superficies blancas, Obsidiana y Titanio solo donde pesan (foto, pie, acentos). Sin sitio todo negro con dorado. Tipografía editorial, espacios negativos, transiciones discretas. Fuera la intro de 2 s, el titular cinético por letras, la numeración 01/02/03 y los divisores de diamantes.
- **Inicio con el 220i real:** hero editorial con la cabina real del 220i (IMG_8323) + tesis + 3 principios; Collection compacta; proyecto 220i destacado; invitación ATELIER; FAQ; CTA final. Sin buscador de compatibilidad antes de generar interés, sin X5/X6 en Inicio, sin M4 de stock como héroe.
- **Collection editorial:** 4 filas alternadas (foto grande, línea de datos, precio + primera compra, consulta), comparativa de diferencias reales (material, radios, M1/M2, precio) sin ranking, y nota de compatibilidad corregida.
- **Escala visual medida:** las fotos #1/#2 miden 1264 px de ancho y las #3/#4 1151–1155 px; #1/#2 se muestran al 91,2% para igualar la escala (centros verticales ya alineados). Sin tocar las fotos aprobadas.
- **Fichas:** línea de datos primero, foto protagonista, 3 ampliaciones reales de la foto de estudio (12 recortes nuevos en `assets/volantes/detalle-*`), qué incluye, nota de verificación (presencia ≠ función), diferencias con los otros tres, precio + primera compra, consulta.
- **§6 resuelto:** (a) fuera "a un Serie G, van directos" — verificación por vehículo, en persona; (b) disponibilidad alineada: los 4 están en Monterrey y se ven con cita privada en San Pedro; la sala sigue en desarrollo (La Firma y Términos dicen lo mismo); (c) 220i: volumen y crucero "en verificación final" como único punto abierto; (d) X5/X6 con etiqueta REFERENCIA visible en Proyectos y en la página (no solo nota al pie); (e) Aviso de privacidad reescrito: fuera "no vende nada" — la página no guarda datos, las consultas van por WhatsApp; pendiente de revisión legal y de nombrar responsable de datos.
- **Finder:** misma lógica y veredictos v4.0 (Serie 1–4 F/G aplican en principio; 5/6/7, X1–X6, Z4 y otro por confirmar; MINI no aplica; sin generación, por estudiar; el año no decide). Avance automático por pregunta; opciones con `data-i18n` (antes no traducían). ATELIER: sin pasos 01-02-03, mismo formulario por WhatsApp con las opciones traducidas.
- **i18n:** 334 claves ES + 334 EN, paridad completa, cero huérfanas. Mecanismo sin cambios (t, waLink, apply, localStorage).
- **QA:** `qa-v5.js` nuevo (qa-v30.js queda intacto para v4.1.3). **qa-v5.js: 988/988.** Corrección tras la auditoría del preview (3 Dic): el aspect-ratio va en el contenedor, no directo en el `<img>` (el navegador de la vista previa lo ignoraba y el hero se estiraba a su altura natural); quitado el `src=""` del lightbox. Verificación visual real (390/430/768/1440 px) pendiente por el padre en el preview.

## v4.1.3 — Foto de estudio del M Sport M1/M2, a la primera (2026-12-03)

El volante 2 es el mismo que el 1, solo con los botones M1 y M2 en rojo. El prompt para ChatGPT fue justo eso: tomar la foto aprobada del volante 1 y agregarle únicamente el M1 y el M2, sin tocar nada más.

- **M Sport M1/M2 ya tiene su foto LCI:** estudio en fondo blanco 1400×1400 — el mismo volante que el 1 (piel, brazos plateados, raya roja, fondo plano suave, celosía, botones estándar, paletas plateadas, bolsa puesta) más los botones M1 y M2 en rojo. Sin botón MODE, sin carbono, sin costura tricolor. Salió bien al primer intento.
- **La nota de foto provisional desaparece de todo el sitio:** ya ningún volante la usa, así que se quitó la nota de la ficha del M Sport M1/M2 y se borró su clave del diccionario (ES+EN). Los 4 volantes ya tienen foto de estudio.
- **QA:** qa-v30.js a v4.1.3 (nuevo chequeo de foto de estudio del M Sport M1/M2; el chequeo de la nota provisional pasa a verificar que no queda en ningún lado y que la clave ya no existe). **qa-v30.js: 1001/1001.**

## v4.1.2 — Foto de estudio del M Sport LCI, la correcta (2026-12-03)

Los renders de la página para los volantes 1 y 2 eran pre-LCI (2024 y anteriores); los volantes reales de Edgard son LCI 2025+ (fondo plano, radio tipo celosía, raya roja). Mauricio lo detectó y pidió la foto de estudio del volante 1, generada con ChatGPT a partir de la foto real y de referencias de internet.

- **M Sport ya tiene su foto LCI:** estudio en fondo blanco 1400×1400 — piel, brazos plateados, raya roja a las 12, botones estándar (RESUME, CANCEL, SET, LIM), paletas plateadas, bolsa puesta con el logo de BMW, distintivo M. Sin M1/M2. La nota "Foto provisional" desaparece de su ficha; la del M Sport M1/M2 sigue, su foto está pendiente.
- **Tres intentos hasta dar con la forma:** v1 salió con el aro redondo (pre-LCI); v2 con el fondo plano pero demasiado marcado, línea recta con ángulos duros; v3 es el punto medio correcto — achatado suave con esquinas redondeadas, como la foto del M340i de referencia. Mauricio corrigió la v2; Pecas la había aprobado demasiado rápido. Los intentos quedan en `referencias-lci/` (v1, v2 rechazadas, v3 aprobada).
- **QA:** qa-v30.js a v4.1.2 (el chequeo de la nota provisional pasa a cubrir solo el M Sport M1/M2; nuevo chequeo de foto de estudio del M Sport). **qa-v30.js: 1000/1000.**

## v4.1.1 — Foto de estudio del M Performance + corrección del texto alternativo (2026-12-03)

ChatGPT subió dos commits al repositorio (09:41 y 09:53, autor Zamora344) sobre la rama v4.1.0, y los empujó a main y a v4.1.0 — el sitio en vivo ya sirve este contenido. Pecas trajo los cambios a la fuente (`v1.5/`), corrigió un detalle y actualizó el QA.

- **M Performance ya tiene foto:** estudio en fondo blanco 1400×1400 — piel, radios de fibra de carbono, botones M1/M2 en rojo, paletas de cambio, raya roja a las 12. El placeholder "Fotografía en producción" desaparece de las 6 páginas donde estaba (inicio, Collection, las 4 fichas y su propia ficha).
- **Las 4 fotos normalizadas a 1400×1400** (antes la del M Performance venía en 1254×1254). M Sport y M Sport M1/M2 siguen SIN raya roja: la nota "Foto provisional" sigue vigente para esos dos; la raya sigue pendiente.
- **Corrección de Pecas (regla dura):** los textos alternativos que puso ChatGPT decían "bolsa de aire" — eso es copy interno, nunca público. Se quitó de los 6 textos y se pasaron al diccionario (`alt.performance` y `alt.performance.detail`, ES+EN) con `data-i18n-alt`, como las demás fotos. Se borró la clave `wheel.photo.pending`, que ya nadie usaba. Los atributos width/height se corrigieron a 1400.
- **QA:** qa-v30.js a v4.1.1 (el chequeo del placeholder pasa a chequeo de foto real; el conteo de imágenes del catálogo sube de 18 a 24). **qa-v30.js: 999/999.**

## v4.1.0 — Catálogo real de 4 volantes con precios de Edgard (2026-11-30)

Mauricio ordenó (30 Nov ~23:18) que el catálogo sean solo los 4 volantes reales que tiene Edgard, con sus precios públicos. Sustituye la regla v4.0 de no mostrar precios — estos son precios reales, no inventados.

- **Los 4 (precio de lista + primera compra con 10%):** M Sport $38,000 / $34,200; M Sport M1/M2 $45,000 / $40,500; M Performance $50,000 / $45,000; M Custom Alcántara $59,000 / $53,100. Precio visible en cada ficha y en cada tarjeta (inicio, Collection, relacionadas). FAQ, ATELIER y Términos ya dicen que los precios están publicados.
- **Quedan fuera:** M Competition (piel), M LCI flat-bottom y M CS Alcántara como nombres de catálogo — páginas, META, buscador, ATELIER y assets borrados. El render del M Competition se reutiliza como foto provisional del M Sport M1/M2; el render del M LCI se renombra a M Custom Alcántara (es el mismo volante: Alcántara full body, carbono, M1/M2, raya roja).
- **Imágenes:** M Sport usa su render como provisional (le falta la raya roja a las 12); M Sport M1/M2 usa el render del Competition como provisional (también le falta la raya roja); M Performance NO tiene imagen — placeholder "Fotografía en producción" hasta que llegue la foto real. Las 4 fotos reales de Edgard (fondo de caja de herramientas) NO van al catálogo; quedan como referencia de inventario en `inventario-edgard-2026-11-30/`.
- **Proyectos:** el 220i ahora enlaza su CTA al M Custom Alcántara (el volante instalado es ese: Alcántara, carbono, M1/M2, raya roja — verificado contra la foto frontal IMG_8309). La historia sigue llamándolo "M Competition de Alcántara" hasta que Mauricio confirme si es el mismo nombre. El proyecto X5/X6 sigue siendo el M Sport (#1).
- **Interno (nunca en la página):** todos incluyen bolsa de aire; stock 10 por modelo, 40 en total, valor $1,920,000 MXN (tabla en `terminos-investigacion.md` §6). Donante/stage de la bolsa siguen pendientes de Edgard.
- **QA:** qa-v30.js a v4.1.0 (§6 ahora exige precios; §22 nueva: precios exactos, foto provisional/pendiente, nada de bolsa de aire ni stock en público). **qa-v30.js: 992/992.**

## v4.0.3 — El 220i, una sola historia, estilo Brabus/Mansory (2026-11-26)

Mauricio rechazó la v4.0.2 en la vista previa: el video no le reprodujo y la página se le trabó, las fotos no eran las mejores para él, el antes y el antes del antes se veía feo, y nada de palabras raras tipo "tócalo". Pidió rediseñar las secciones como Brabus y Mansory. Estudio hecho en sus páginas reales (BRABUS 1000, MANSORY Venatus Coupé EVO C): cifras primero, titular corto con el nombre, secciones con etiqueta + una frase (Diseño, Potencia, Ruedas, Interior / IDEA, BASE, CONVERSIÓN, RINES, RENDIMIENTO, INTERIOR), vocabulario Masterpiece / bespoke / hecho a mano / One of One / precisión milimétrica.

- **Proyecto 220i, reescrito:** una sola historia, no dos pasos. Línea de datos al inicio (BMW 220i 2021 · M Competition Alcántara · Original BMW) y cuatro secciones: La idea, El volante, El cambio, El resultado. Antes y después son solo dos estados: M Sport original (foto de referencia) y M Competition de Alcántara (nuestro instalado). Fuera "Paso 2", "dos veces" y el Competition de piel como paso intermedio.
- **Video:** el MP4 bajó de 5 MB (1080×1920) a 1.5 MB (720×1280, faststart) y ya no es autoplay: póster primero, se toca para reproducir (`controls`, `preload="none"`). La clase `step2-video` pasa a `project-video`; muere el CSS `.step2-photo` sin uso.
- **Vocabulario:** fuera "Ven a verlos, tócalos y compáralos" y todos los "Ven a verlos" / "Come see them" del sitio. OEM: "Los cinco están aquí. Originales BMW, en San Pedro." Cierre final: "Tu BMW, a tu medida." / "Your BMW, made to measure."
- **Vocabulario (auditoría de la vista previa, 26 Nov):** quedaron "toca uno para verlo de cerca" / "tap one to look closer" en inicio, Collection y buscador, y "lo tocas" / "hold it" en cómo funciona y FAQ. Reescritos sin instrucciones de tocar: solo materiales, origen y disponibilidad. QA §21 ahora cubre esa familia de palabras.
- **Bug del texto duplicado:** 15 líneas en 8 archivos repetían la frase tras el `</strong>` (ej. "Nada de copias.</strong> Nada de copias."). Corregidas las 15; el diccionario ya estaba limpio.
- **Tarjetas del 220i (inicio y proyectos):** una sola historia: llegó con su M Sport de fábrica y ahora lleva el M Competition de Alcántara.
- **Fotos:** las elegidas de la v4.0.2 (IMG_8323 cabina, IMG_8309 frontal) quedan como provisionales. Hojas etiquetadas listas para que Mauricio elija por nombre (`fotos-220i-lci/revision/hoja-*-etiquetada.jpg`): 23 fotos + cuadros de video + antes. En cuanto elija, se cambian y se sincroniza la vista previa.
- **QA:** §12 y §20 actualizados a la historia única, §21 nueva (nada de "tócalo", "Ven a verlos", "dos veces", "Paso 2"; CSS `.spec-line` + `.single-photo`; cuatro etiquetas de sección). **qa-v30.js: 1078/1078.**

## v4.0.2 — El 220i, con el LCI ya instalado (2026-11-25)

Mauricio subió a Drive 11 videos y 23 fotos del 220i con el M LCI de Alcántara ya puesto. Revisión completa (notas en `fotos-220i-lci/revision/notas.md`): elegidas la cabina amplia IMG_8323, el primer plano frontal IMG_8309 y el video IMG_8329 (abrir la puerta y revelar la cabina, 7.2 s).

- **Proyecto 220i, paso 2:** fuera la foto de catálogo con "Foto del instalado, en camino". Ahora: video real del instalado (MP4 1080×1920, 5 MB, autoplay silenciado en loop, con póster), las dos fotos reales, y la lista honesta de qué funciona: paletas y claxon funcionan, M1 y M2 no activan modos M en un 220i, volumen y crucero en verificación final. Sin mencionar módulo/kit/adaptador, como en público.
- **Tarjetas del 220i (inicio y proyectos):** la foto ahora es el M LCI frontal instalado, no el M Competition.
- **QA:** checks del paso 2 actualizados al estado real (nada de "en camino"; el conteo de fotos de catálogo pasa de 31 a 30 porque el paso 2 ya no usa la foto de catálogo). **qa-v30.js: 1072/1072.**

## v4.0.1 — El copy ya no lo escribió un niño de primaria (2026-11-21)

Mauricio revisó la vista previa v4.0 y se rió: "¿Qué es eso, Pecas? Hay muchas cosas que parece que lo escribió un niño de primaria". Tenía razón: el diagnóstico contó "en persona" 63 veces, "Monterrey" 133, "original" 126 y "volante" 486 en el fuente. Reescritura completa del copy visible, en ES y EN, sección por sección, en 4 agentes paralelos (inicio / catálogo-proyectos / 5 fichas / ATELIER-Firma-legal) y aplicación coordinada en el diccionario.

- **Inicio:** reescritura exacta de héroe, buscador, volantes, antes/después, OEM, cómo funciona (ahora "Así de simple.", pasos 01/02/03), qué incluye, taller, FAQ y banda final. **Borradas 2 secciones enteras:** "¿Qué es el volante?" (definir qué es un volante a un dueño de BMW) y "Sin sorpresas" (su idea ya vive en OEM). También se borró `inc.p` (duplicaba `faq.a3`). El scroll del héroe ahora dice "Ver más" (antes "Baja ↓"). Corregido el dato viejo: la tarjeta del 220i ya no dice que "ahora" trae el M Competition — ahora dice que primero llevó el Competition y ahora lleva el M LCI de Alcántara (también el alt de la foto).
- **Catálogo y proyectos:** Collection, finder (veredictos intactos, sin tocar), proyectos y los dos proyectos reescritos; el 220i también corregido ahí ("su primer cambio fue el M Competition", ya no "ahora trae el M Competition"). "Original" quedó en cero en las 5 páginas.
- **Las 5 fichas:** "Qué incluye" unificado, encabezados con idea ("Sigue explorando la Collection." — el anterior "Los otros cuatro." además estaba mal, solo se muestran tres tarjetas), la línea honesta de M1/M2 se conserva. Origen sigue siendo solo "OEM.".
- **ATELIER / La Firma / legal / 404:** reescritura más pesada en ATELIER (formulario intacto en función); La Firma conserva la línea aprobada y el aviso de desarrollo; legal sin cambios de significado; 404 corta y humana.

### Repetición, antes → después (grep -o -i, HTML+JS)
| palabra | antes | después |
|---|---|---|
| en persona | 63 | **12** (guardia QA: ≤ 15) |
| Monterrey | 133 | 70 (piso: insignia "Disponible en Monterrey" + pie "Monterrey · México") |
| original | 126 | 14 |
| volante | 486 | 259 (piso: URLs, rutas de assets, nombres de modelo y usos deliberados) |

"En persona" queda 12 veces: 6 claves, cada una su único hogar en su página (FAQ venta, fit de Collection, fine print del finder, compatibilidad de los dos proyectos, FAQ de ATELIER). Para llegar a ≤ 15 hubo que cortar 3 más en coordinación: `wheel.inc.i2` pasó a "La revisión de tu auto" (igual que `inc.i2` del inicio — antes se repetía en las 5 fichas), `finder.v.estudio.text` y `terminos.pc` perdieron el "en persona".

### Decisiones del coordinador (conflictos entre agentes)
- **Insignia `avail`:** se queda "Disponible en Monterrey" (es información real — el volante está aquí — y el remedio Brabus de v4.0); se revirtieron los 5 badges de Inicio que un agente había dejado en "Disponible".
- **Mensajes de WhatsApp:** se restauró el prefijo "IMPARE — " (el WhatsApp de Mauricio es el mismo de Zamcarlist; el prefijo es lo que distingue el origen del lead). Se conserva el "Hola," que añadió el agente.
- **`alt.proj.220i`:** un agente lo puso como el Alcántara y otro como el Competition de noche. Se vio la foto (`assets/volante-220i-despues.webp`): es el Competition de piel, de noche. Vale la versión del Competition.
- **`wheel.line.cs.long`:** vale la versión de las fichas ("…el de los M3 CS y M4 CSL"), no la corta del catálogo.

### Bug encontrado al aplicar (no era copy, era real)
`i18n.js` aplica las `META[page].title/desc` al `document.title` y a las 3 meta descriptions en cada cambio de idioma — así que las meta descriptions que los agentes reescribieron en el HTML estaban muertas en runtime: el diccionario las habría sobrescrito con los textos viejos ("Originales, de agencia", "volante por volante", "en persona" en ATELIER). Se sincronizaron las 12 descripciones META (y el título META de proyecto-x5-x6, que también difería del HTML) con los textos nuevos del HTML, con sus EN correspondientes. La QA ahora tiene un check que compara META contra HTML para que no vuelva a pasar.

### QA (por script)
- **qa-v30.js: 1069/1069** (1058 de v4.0 + 11 checks nuevos de v4.0.1: fuera "¿Qué es el volante?" y "Sin sorpresas", claves borradas del diccionario, fuera "Baja ↓" y "Tres pasos.", la tarjeta del 220i menciona Alcántara, guardia "en persona" ≤ 15, prefijo "IMPARE — " en los 5 mensajes, insignia con Monterrey, META = HTML). `node --check` pasa en `app.js` e `i18n.js`. Dos checks viejos se actualizaron al copy nuevo sin aflojarlos: el CTA del X5/X6 ahora dice "Ver el M Sport" (sigue yendo al M Sport) y la historia del 220i ahora dice "Llegó con el M Sport de fábrica" / "su primer cambio fue el M Competition".

### Pendiente / para decidir (no se tocó)
- **VIN:** la línea del buscador "¿No estás seguro? Manda tu VIN por WhatsApp" choca con la regla de nunca pedir VIN. Quedó como estaba (es texto de fitment del v4.0, no copy) — decide Mauricio si se quita o se deja.
- Lo demás igual que v4.0: foto real del 220i con Alcántara D, número de WhatsApp de IMPARE, horarios/dirección de ATELIER, video del héroe, foto G20, instalados propios de X5/X6. Nada publicado.

## v4.0 — Rediseño: sin precios, sin chat, WhatsApp + ES/EN (2026-11-21)

Mauricio: "vayamos preparando ya la página para ya lanzarla". Reacomodo completo con las best practices de Mansory, Brabus, Techart, Shelby y ABT (investigación 2026-11-21), adaptadas a lo que los fundadores sí decidieron. Solo en la carpeta fuente (`v1.5/`): nada publicado, nada en GitHub, nada en la vista previa.

- **Sin precios en ningún lado (orden de Mauricio):** los 30 montos `$` del HTML, los 5 `.price-row` de las fichas, la nota del pie en las 16 páginas y la sección "Precios de referencia" de Términos (ahora "Precios y cotización": no se publican precios, se cotiza por WhatsApp). En su lugar, remedio Brabus: insignia "Disponible en Monterrey" en los 5 volantes, qué incluye y cotización rápida por WhatsApp. Nunca un "contáctanos" pelón.
- **Chat de la página: SE QUITA.** Un chat sin quien lo atienda es peor que no tenerlo; WhatsApp ES el chat. Borrados: `chat.js` (385 líneas, con su tabla de precios y sus respuestas), el bloque fab+panel de las 16 páginas, el CSS del chat (`styles.css`, ex l.861-875) y `qa-chat-v30.js` entero. El botón de sonido del héroe también se fue (lo cableaba `chat.js`); el `<video>` queda como slot pendiente, con su foto como póster, sin `<source>`.
- **WhatsApp en todas partes:** un solo número constante, `WA_NUMBER = '528123884279'` en `i18n.js` — el de Mauricio (812 388 4279, el de Zamcarlist); el número de IMPARE sigue por confirmar y se cambia en una línea. Botón flotante verde (#25D366, abajo a la derecha, a 78 px despejando el sticky CTA), icono en el header, enlace en el footer, en el menú móvil y en el overlay, botón por volante (mensaje prellenado "IMPARE — me interesa el volante X, tengo un BMW [modelo/año]") y en el resultado del buscador (con serie/generación/año). Todos los mensajes prellenados empiezan con "IMPARE" y van en el idioma de la página.
- **ES/EN con diccionario (`i18n.js`, nuevo):** ~230 claves ES/EN para todo el texto visible (nav, héroe, secciones, tarjetas, botones, formulario, pie, FAQ, veredictos del buscador, mensajes de WhatsApp, alt, placeholders, aria-labels, `<title>` y meta descripción). Toggle "ES | EN" arriba a la derecha, en el pie y en el menú móvil (también en el overlay que construye `app.js`). Auto-detección por idioma del navegador en la primera visita (es → ES, si no → EN); la elección se recuerda en `localStorage` ("impare-lang") y el toggle nunca vuelve a detectar. Cambio en la misma página, sin recargar ni cambiar la URL. `<html lang>` cambia a es-MX/en. Sin partir URLs por idioma (el sitio es noindex; eso queda para cuando importe el SEO). Nombres de volantes, códigos de chasis (F30/G20…), "IMPARE" y "ATELIER" no se traducen.
- **Inicio, 13 secciones:** header (logo, nav, WhatsApp, ES|EN) → héroe (foto, titular "El volante lo cambia todo." intacto, fix de legibilidad v3.1.2 intacto; CTAs "Encontrar mi volante" → buscador compacto y WhatsApp) → buscador compacto (Serie → generación → año, salta a `finder.html?serie=&gen=&ano=`, más "¿No estás seguro? Manda tu VIN por WhatsApp") → grid de los 5 volantes (sin precios, con disponibilidad y WhatsApp por tarjeta) → antes/después (X5/X6 y 220i) → por qué original (la prueba es verlo en persona, sin números de parte) → cómo funciona en 3 pasos → qué incluye (volante OEM + revisión en persona + instalación en Monterrey) → "Sin sorpresas" (en lugar de una sección de garantía inventada) → taller (Monterrey, San Pedro, sin dirección ni horarios) → FAQ (5, sin preguntas de airbag/calefacción/coding: eso va a WhatsApp) → banda final "Ven a ver los volantes" (San Pedro + WhatsApp + ATELIER) → pie.
- **Buscador, veredictos corregidos:** antes daba "Aplica en principio" a TODAS las series. Ahora: Serie 1/2/3/4 en F o G → "Aplica en principio"; X5/X6, Serie 5, Serie 6 (y Serie 7, X1–X4, Z4, Otro BMW) → "Por confirmar — se revisa caso por caso, mándanos tu VIN por WhatsApp" (el proyecto X5/X6 muestra UN instalado, no un veredicto general); MINI → "No aplica por ahora"; sin generación → "Por estudiar". El año solo se recoge para el resumen y el mensaje; nunca decide el veredicto. Sin checklists de funciones (los botones/paletas/calefacción del 220i no están verificados: nunca en público). El resultado termina en WhatsApp (prellenado) + ATELIER prefill; el enlace compartible (`history.replaceState`) y el deep-link `?serie=&gen=&ano=` se conservan. Si cambia el idioma con el resultado a la vista, el resultado se vuelve a redactar.
- **Collection y fichas:** 5 volantes sin precios; insignia de disponibilidad; "Qué incluye"; botón WhatsApp por volante; "Me interesa" (Titanio, → ATELIER `?pieza=`) y "Revisar mi modelo" se conservan; línea de compatibilidad estándar ("Serie 1, 2, 3, 4, M3, M4 — generación G20 en adelante — y Serie F. X5, X6, Serie 5 y Serie 6: se revisa caso por caso."). Origen: "OEM." solo, como antes. Se quitaron: "los M más bravos" (×3), "El tope" (×~8, también de los meta), "desde que lo agarras", "el detalle que se nota sin gritar" → "el detalle que se nota", "Es el más escaso de los cinco", las líneas de calefacción/Driving Assistant y la de "la bolsa, los botones y las tapas se reutilizan" (proceso, nunca en público). La línea honesta de M1/M2 se conserva.
- **Proyecto 220i, historia en dos pasos:** Paso 1 se queda (M Competition, foto nocturna real del instalado). Paso 2, nuevo: ahora el 220i lleva el M LCI de Alcántara, base plana — con la foto de CATÁLOGO del volante (`assets/volantes/volante-m-lci-flatbottom.webp`), claramente presentada como el volante mismo y con la línea honesta "Foto del instalado, en camino". Nunca se presenta una foto de catálogo como foto instalada. Proyecto X5/X6 se queda como está (M Sport, fotos de referencia + nota honesta).
- **ATELIER, ahora chequeo físico por WhatsApp:** campos nombre (requerido), WhatsApp/teléfono (requerido), tu BMW modelo + año (requerido), volante de interés (select: los 5 + "Aún no lo sé"), mensaje (opcional). Sin campo de correo (no hay correo). Al enviar se abre WhatsApp con el mensaje ya armado; no hay estado falso de "enviado" — abrir WhatsApp ES la entrega. Nada se guarda en la página. Contratos de prefill intactos: `?pieza=` (5 valores exactos) y `?modelo=&gen=&ano=` (→ campo BMW). FAQ de precio reescrita (sin precio fijo: cotización por WhatsApp). San Pedro, sin dirección ni horarios.
- **La Firma:** reescrita en palabras naturales — un negocio de Monterrey para retrofits y volantes. Sin nombres de fundadores, sin claims. Se conserva la línea aprobada "La idea es la misma: que cada auto se sienta hecho a tu medida." El aviso "Proyecto empresarial en desarrollo" se conserva.
- **404 / Aviso / Términos:** sin chat, con toggle + WhatsApp en header/pie, sin precios. Términos §Precios reescrita (ver arriba). Aviso: el contacto ahora es WhatsApp o ATELIER.
- **Pie nuevo en las 16 páginas:** "La compatibilidad se verifica por vehículo. Las fotos de los proyectos X5/X6 son de referencia y se cambiarán por fotos de nuestros propios instalados."
- **CSS (`styles.css`, sección v4.0 al final, sin reescribir):** toggle de idioma, icono WhatsApp del header, flotante verde, insignias de disponibilidad, botón WhatsApp por tarjeta, envoltura de tarjeta (`.wheel-card-wrap`, el carrusel móvil ahora la usa), formulario compacto del buscador, "Qué incluye" del dossier, foto del Paso 2 del 220i, acciones del menú móvil. Borrados: CSS del chat y las reglas `.wheel-price` / `.price-row` (muertas). Se conserva: override del héroe v3.1.2, carrusel móvil (scroll-snap ≤700px), dossier con foto sticky, intro 2 s, hover solo dentro de `@media (hover:hover)`. `media.css` no se tocó.
- **JS (`app.js`):** veredictos del buscador v4.0, buscador compacto de Inicio, ATELIER → compositor de WhatsApp, toggle + WhatsApp en el overlay del menú móvil, re-redactado del resultado al cambiar de idioma. Nada de router (siguen los `<a href="*.html">` normales). Código muerto del audit (§10) se dejó como estaba, salvo el comentario del handler de compartir ("precio de referencia").
- **Conflictos con la investigación, resueltos (no se re-litigan):** sin checklist de funciones por volante (no verificado); sin "Desde $X" (Mauricio: sin precios); sin sección de garantía con duración (no inventada — "Sin sorpresas" en su lugar); sin URLs /es/ /en/ (diccionario ahora, URLs cuando importe el SEO); sin números de parte (no verificados); sin conteos de instalaciones ni "desde" (no verificados).

### QA (por script)
- **qa-v30.js: 1058/1058** (reescrita como QA v4.0: mueren los checks de precios y de chat; nuevos checks de sin-precios, sin-chat, toggle ×3 por página, WhatsApp ≥4 enlaces por página + flotante, i18n completo cargado en `vm` — cada clave `data-i18n*` existe en ES y EN, cada clave del diccionario se usa, ~230 claves —, veredictos v4.0, ATELIER por WhatsApp, 31 imgs de volantes 1400×1400). **qa-chat-v30.js: ELIMINADA** (63 casos, 100% obsoleta). `node --check` pasa en `app.js` e `i18n.js`. Sin navegador aquí: no hay prueba de consola en vivo; el smoke test es estático (node).
- **Corrección en verificación (coordinador, 2026-11-21):** el build dejó 4 de los 5 Origen como "OEM, original de agencia/BMW" (ES y EN, diccionario + HTML), contra el estado aprobado v3.1.1, donde los 5 dicen solo "OEM.". Corregido a "OEM." en los 5 (10 valores del diccionario + 4 líneas HTML) y con 2 checks nuevos en la QA (HTML + diccionario). QA final: **1058/1058**.

### Pendiente (no se puede hacer sin los fundadores o sin fotos)
- Foto real del 220i con el M LCI Alcántara D instalado (la más importante; hoy solo la foto de catálogo, presentada como tal).
- Número de WhatsApp de IMPARE — por mientras se usa el de Mauricio, 812 388 4279 (constante única `WA_NUMBER` en `i18n.js`).
- Horarios y dirección de ATELIER/oficina San Pedro; video real del héroe (10 s); foto real G20 para el héroe; instalados propios de X5/X6 para sustituir las fotos de referencia.
- Lanzamiento en vivo: sigue necesitando la palabra expresa de Mauricio. Esto es solo fuente.

## v3.1.2 — El héroe se lee (2026-11-17)

Mauricio: en la portada las letras no se alcanzaban a ver por la imagen, "alomejor un blur o transparencia". Causa: el M4 rojo a plena luz — el eyebrow Titanio se perdía sobre el cofre claro y el texto cruzaba zonas claras de la foto.
- **Lo hecho (sin caja de cristal):** la sombra oscura del héroe, que ya existía, se hizo más profunda justo donde cae el texto (de .18/.08/.72 a .30/.20/.52/.86); el eyebrow pasó a Marfil (casi blanco, contrasta con el rojo); titular y párrafo llevan una sombra suave que los despega de la foto. No se puso un panel con blur porque taparía el auto y rompería el héroe estilo BMW — si Mauricio lo prefiere, se añade encima.
- Titular, párrafo, botones, foto y video pendiente: sin cambios.

### QA (por script)
- **qa-v30.js: 762/762** (757 de v3.1.1 + 5 checks nuevos de v3.1.2: sombra profunda, eyebrow Marfil, sombra de texto en titular y párrafo, sin caja de cristal, titular sin cambios). **qa-chat-v30.js: 63/63.**

## v3.1.1 — Fuera "las bolsas" + título que no se veía (2026-11-17)

Mauricio revisó la vista previa v3.1 y marcó 2 cosas en la ficha del M Competition: (1) el título "M Competition · Piel" se veía cortado a la mitad, no se leía; (2) "Hasta las bolsas son OEM" — fuera: en Origen solo va OEM y ya.
- **Origen:** la ficha del M Competition ahora dice solo `<li><strong>Origen:</strong> OEM.</li>`. Era la única página con la frase de las bolsas (las demás ya decían solo OEM).
- **Título cortado:** causa encontrada — al abrir una ficha desde la tira de volantes, la vista previa conservaba la posición de scroll de la página anterior, así que la ficha abría ya bajada y el título quedaba cortado arriba. La corrección es que al cambiar de sección la vista siempre vuelva arriba del todo. En el sitio real esto no pasa (cada página carga desde arriba), es solo de la vista previa.

### QA (por script)
- **qa-v30.js: 757/757** (755 de v3.1 + 2 checks nuevos de v3.1.1: sin "bolsas" en ninguna página, origen del Competition es solo OEM). **qa-chat-v30.js: 63/63.**

## v3.1 — Pulido de diseño (2026-11-17)

Mauricio: "viendo las páginas, nuestro enfoque y los grandes negocios, ¿qué podríamos añadir que nos agregue valor?" — Pecas propuso 5 de negocio (WhatsApp real, garantía por escrito, agenda real, "desde $X", certificado OEM) y 5 de diseño; Mauricio pidió más de diseño y luego: "DALE CON lo que puedas". Lo que se pudo hacer sin decisiones de los fundadores:

- **Ficha dossier por volante:** en las 5 fichas, "Me interesa este volante" ahora es el botón principal (Titanio sólido) y "Revisar mi modelo" pasa a enlace discreto. El precio de referencia tiene su propio renglón en Didone con números tabulares, en Titanio. En escritorio la columna de la foto queda fija al bajar mientras se leen los datos.
- **Precios con voz propia en las tarjetas:** el precio de cada volante en Inicio, Collection y relacionados ahora va en Didone, con números tabulares, en Titanio oscuro (legible sobre Marfil).
- **Carrusel en celular:** la tira de los 5 volantes en móvil ya no se apila: es un carrusel horizontal con arrastre (scroll-snap), estilo Apple. En computadora sigue la cuadrícula.
- **Proyectos contados como historias:** cada proyecto suma un párrafo corto con hechos verificados. 220i: "Llegó con su volante M Sport original, el de todos los días. Salió con el M Competition de generación G ya montado: piel, brazos plateados, M1 y M2 rojos." X5/X6: "Es el primer antes y después que mostramos: la misma cabina, primero con su volante original y luego con un volante M Sport de generación G." Sin mencionar módulo, kit ni proceso.
- **Auditoría honesta — lo que ya estaba y NO se tocó:** la medida de lectura ya es 65ch en todo el sitio; los separadores M ya van solo entre bloques grandes; el botón principal ya era Titanio sólido; la etiqueta "Aplica" del buscador ya era Titanio; el ritmo claro/oscuro ya existe (banda Marfil de ATELIER entre héroe y pie oscuros). La intro de 2 s se queda como la dejaron los fundadores.
- **Pendiente de los fundadores (no se puede hacer sin ellos):** WhatsApp real de IMPARE (falta el número), garantía y reversibilidad por escrito (falta el texto aprobado), agenda real de ATELIER (falta quién recibe y qué días/horarios), precios finales (Edgard), foto real de los G20 para el héroe y video con sonido.

### QA (por script)
- **qa-v30.js: 755/755** (733 de v3.0.1 + 22 checks nuevos de v3.1: price-row en las 5 fichas, CTA "Me interesa" como botón principal, precio en Didone con tabular-nums, foto fija en escritorio, carrusel scroll-snap en móvil, historias con hechos verificados, intro intacta en 2 s). **qa-chat-v30.js: 63/63.**

## v3.0.1 — Los 7 puntos de Mauricio + chat blindado (2026-11-16)

Mauricio revisó la vista previa v3.0 y marcó 7 puntos; dijo "anótalo, no hagas nada" y después, a las 22:54, dio la palabra: "haz los cambios y ajustes", lista para compartirla con Edgard, con QA y UX. Los 7, aplicados:

- **(1) Los 5 volantes, del mismo tamaño:** las fotos tenían distinto lienzo (M Sport vertical, M Competition horizontal, las demás cuadradas) y se veían a escalas distintas. Normalizadas con `normalizar-volantes.py` (detección del volante por umbral, escala a 1250 px en lienzo blanco 1400×1400, sin redibujar nada): las 5 quedan del mismo tamaño visual. Los 30 `width`/`height` de las imágenes en el HTML ahora son 1400×1400. Originales guardados en `fotos-volantes-g/webp-originales/`.
- **(2) Fuera "El que trae Edgard":** la frase estaba en 3 lugares (tira de Inicio, detalle del M LCI y descripción del chat) — en los 3 ahora dice solo del volante ("Alcántara, M1 y M2. Detalles en carbono."). Nada de ellos/nosotros en lo público.
- **(3) Fuera la línea del Competition como "el" volante de retrofits:** el detalle del M Competition ya no dice que es el que va en el X6 y en el 220i. Habla solo del volante: "El del M3 y M4. Piel, brazos plateados, M1 y M2 rojos. Redondo, con el tacto clásico de M." Los 5 valen por igual.
- **(5) X5/X6: el volante es el M Sport, no el Competition:** verificado en la foto del después (brazos plateados, sin M1/M2 — solo crucero y teléfono). El proyecto X5/X6 ahora dice "M Sport, piel, brazos plateados, sin M1/M2" y su botón "Ver el volante" lleva al M Sport. Solo el 220i usó el Competition (M1/M2 rojos en la foto nocturna). Esto corrige lo que Mauricio mismo había dicho el 13 nov (que el Competition coincidía con la foto del después del X6).
- **(4) Proyectos ya no se ven apachurradas:** las tarjetas de Proyectos usaban la clase `.project-photo` sin ninguna regla CSS, así que la imagen no tenía marco fijo. Ahora `.project-photo` es un marco 16/9 con `object-fit:cover`: las dos fotos (X5/X6 y 220i, ambas ~16:9) llenan el marco sin deformarse y con el mismo tamaño.
- **(6) Chat blindado (Edgard se va a fijar en esto):** sigue siendo reglas en la página, no una IA — pero ahora entiende mucho más. Normaliza el texto (minúsculas, sin acentos), recuerda el modelo y el volante de la conversación, y responde en contexto. Entiende modelos sueltos ("es un 220i 2020" → Serie 2, F), años (2019+ G según la serie), códigos de chasis (f22, g20…), precios por volante y "el más barato/caro", comparaciones ("cuál me recomiendas" → la escalera, sin inventar un favorito), instalación, garantía y reversibilidad (sin texto aprobado: se revisa en persona, nunca se promete), airbag (se presentan completos, nunca se dice que se compran), envíos y pago (no se vende en línea), contacto (sin número inventado: todo por ATELIER), horarios y lugar, MINI y otras marcas (hoy solo BMW), M1/M2, calefacción y Driving Assistant por volante, carbono, paletas, saludos, inglés básico y faltas comunes ("bolante"). El fallback ya no repite el saludo en bucle: rota entre 3 respuestas guiadas y nunca devuelve dos respuestas idénticas seguidas. **Batería de pruebas `qa-chat-v30.js`: 63/63 preguntas**, incluyendo el fallo original de Mauricio y dos pasos con memoria.
- **(7) La Firma ya no suena mamona:** fuera "Esto no es un mercado para cualquier auto" y "autos que se viven en serio". Ahora: "La idea es la misma: que cada auto se sienta hecho a tu medida." Premium sin menospreciar otras marcas.

### QA (por script)
- **qa-v30.js: 733/733** (712 de v3.0 + 21 checks nuevos de v3.0.1: sin "Edgard" en páginas ni chat, sin la línea del Competition, X5/X6 = M Sport, 30 imgs 1400×1400, marco `.project-photo` 16/9, La Firma sin menosprecio, chat con `IMPARE_CHAT`, patrones de modelo, rotación anti-bucle, sin módulo/kit/adaptador en las respuestas). **qa-chat-v30.js: 63/63.** **node --check** pasa en app.js y chat.js. 5/5 WebP verificados 1400×1400 en disco.

### Publicado en vivo (2026-11-16 ~23:34)
- Mauricio dio la palabra a las 23:18 ("hay que subirlo a github, porque desde ahi lo ve"). Textos: commit 483d8b7d (23 archivos). Imágenes por web UI: f3ad70e (carpeta volantes), f519337 (5 volantes), 9430d55 (2 del 220i). Las 15 páginas viejas borradas por web UI (último commit ce5739f). Verificado en vivo: index/collection/proyecto-x5-x6/firma 200, imágenes 200, carrito.html y volante.html 404, cero "Edgard" en las páginas en vivo. El sitio en vivo es v3.0.1.
- **Lección para la próxima:** este despliegue tomó ~20 min en tres flujos (conector + web UI para fotos + borrados uno por uno). La forma rápida es git + token: repo clonado en `impare/repo/`; falta que Mauricio guarde un PAT fino (solo IMPARE-automotive, Contents read+write) en la bóveda para armar el script de un solo empujón.

## v3.0 — Giro 360: la página es de volantes (2026-11-16)

Mauricio dio el visto bueno al rediseño completo, centrado en los volantes, con los puntos de Edgard: noble y sencillo, sonido y apertura de Serie F y G, M3 y M4, antes y después en video (después, no ahora), sin precios en la página final, chat con IA, separadores M custom. La página es sencilla, friendly, rápida, intuitiva, sin tecnicismo, premium como "Desbloqueo Premium". Los cinco volantes son los que tiene Edgard (Drive + fotos); ellos van sumando más por su lado. Precios: se quitan de la página final, pero en este borrador van de referencia para que Edgard los ajuste.

- **Inicio:** héroe tipo BMW — banner a toda pantalla que se quita al bajar (foto del M4 rojo; el video queda listo para cuando haya un clip real de M3/M4 con sonido). "El volante lo cambia todo." Sección "¿Qué es el volante?" (piel, Alcántara, carbono), los cinco volantes, "¿Le queda a mi BMW?", ATELIER.
- **Collection:** solo los cinco volantes, cada uno con descripción y precio de referencia. Fuera Exterior/Interior, consola, umbral, carrito y checkout.
- **Precios de referencia (por confirmar, para que Edgard los ajuste):** M Sport $13,500 · M Performance Alcántara $21,500 · M Competition $23,500 · M LCI $25,500 · M CS $31,500 MXN.
- **Buscador "¿Le queda a mi BMW?":** ahora evalúa los cinco volantes (F y G aplican en principio, MINI no aplica, sin generación por estudiar). M1/M2: en carros no M son diseño, no activan modos M.
- **Proyectos:** dos, solo volantes. X5/X6 (las fotos son de referencia del kit, se cambiarán por instalados propios) y 220i (antes: foto de referencia de un 220i con M Sport original; después: foto real de Edgard, de noche, ya montado).
- **ATELIER:** noble y sencillo, para lo más personalizado e individual. La Firma: negocio que surgió en Monterrey, retrofits y volantes, premium, listo para marcas premium (al rato cofres de carbono de Porsche y más).
- **Chat:** asistente en la página que responde de los cinco volantes, tu modelo y ATELIER. No vende ni promete compatibilidad. **Separadores M custom:** franja tricolor M entre secciones. **Sonido:** botón de sonido en el héroe, activo cuando haya video con audio.
- **Auditoría propia (lo que corregí yo, no solo lo que pidió Mauricio):** el video del héroe que se encontró era un M3 E92 sin audio — no se usa; queda la foto del M4 G82. El botón de chat tapaba el botón fijo de ATELIER — se subió. El prellenado de ATELIER desde los volantes no funcionaba (mapa viejo) — se actualizó a los cinco. Las fotos de volante en tarjeta ya no se recortan (contain, fondo blanco).

### QA (por script)
- **qa-v30.js: 712/712** — páginas, enlaces, imágenes, prohibidos (herramientas, kit, módulo, adaptador, coding, carrito), precios, chat, separadores M, buscador de 5 filas, línea honesta M1/M2, notas de fotos de referencia, noindex, navegación de 5 secciones. **node --check** pasa en app.js, chat.js y liquid-glass.js.
- **Hallazgo del porte a vista previa, corregido en la fuente:** el buscador llamaba a `setRow()` sin definirla — en la página real el buscador se habría roto al usarse. Ya está definida en `app.js` (etiqueta + texto por fila, con sus clases). La vista previa ya la traía definida por el porte, así que no necesita re-sincronizarse por esto. La QA ahora lo verifica (712/712).

## v2.4.1 — Los subtítulos: IMPARE / Personalización Premium, ATELIER / A tu medida (2026-11-16)

Mauricio aprobó "Personalización Premium" como subtítulo chiquito abajito de IMPARE, y preguntó por ATELIER: "Individual", "Privado" o algo de personalización. Edgard había dicho que el idioma tiene que entenderse para todos, no solo para los que saben de autos. Pecas opinó: "Individual" es el nombre del programa oficial de BMW (BMW Individual) y puede hacer pensar que hay convenio con BMW; "Privado" ya está dicho en la página ("Citas privadas · San Pedro"); "A tu medida" lo entiende cualquiera al instante y dice exactamente lo que ATELIER hace. Quedó "A tu medida" (si Mauricio prefiere "Privado", es un cambio de una palabra).

- **Intro (solo Inicio):** el subtítulo bajo IMPARE pasa de "Automotive · Monterrey" a **"Personalización Premium"** (Monterrey se conserva en el hero).
- **Hero de Inicio:** el eyebrow pasa de "IMPARE Automotive · Monterrey" a **"Personalización Premium · Monterrey"**.
- **ATELIER:** bajo el título, en chiquito y con el mismo estilo de letras separadas, **"A tu medida"** (nueva clase `.atelier-sub`, color bronce oscuro #534b43 como los demás eyebrows de la página).

### QA (por script)
- **qa-v24.js: 65/66** — el único fallo es el intencional y conocido del video pendiente (`assets/video-volante.mp4` no existe; lo graban los fundadores).

## v2.4 — Las dos fotos nuevas + tercera pieza: el umbral (2026-11-13)

Mauricio subió 4 fotos nuevas del volante G a Drive (carpeta 01) y eligió 2: la de los guantes poniendo la bolsa (la principal, se ve profesional, como de preparación) y la de la bolsa con el umbral de carbono. Las otras dos (el volante solo de frente y el acercamiento de la tapa) las descartó él mismo y no se usan en ningún lado. Aprobó el plan: las 2 fotos en el caso del X6 y en la galería del volante, y el umbral como tercera pieza en Collection.

### Las fotos
- **Volante de piel M Competition, de M3/M4 (G80/G82):** Mauricio confirmó que es el volante G que se usa para los F **y** para los G, porque es el del M Competition y trae M1 y M2. Cree que les queda a todo (no verificado modelo por modelo). Los M1 y M2 obvio no jalan en carros que no son M — y no importa, **lo que se vende es la estética**. La página lo dice así, sin esconderlo: "En carros que no son M, los botones M1 y M2 son parte del diseño: no activan modos M."
- **Foto 1 — la preparación** (`assets/volante-preparacion.webp`, 1141×959, con variantes 192/384/640/900): primera foto de la galería del volante y foto grande del acto de preparación en el caso del X6, con el texto exacto "La preparación: guantes, bolsa nueva, todo listo antes de instalar."
- **Foto 2 — las piezas** (`assets/umbral-m-performance.webp`, 848×542, con variantes 192/384/640): foto de "las piezas" en el caso del X6 y foto principal del umbral. El pie nombra las dos cosas que salen: la tapa del airbag con el logo BMW y el umbral M Performance de carbono. Ninguna foto se muestra más ancha que su resolución nativa (las del caso llevan `.case-photo`, tope 720 px; el lightbox ya limita por `naturalWidth` desde v2.0).

### El volante, con lo confirmado
- La ficha del volante ahora dice que es el **M Competition de M3/M4 (G80/G82), de piel**, que le queda a **F y a G**. El Alcántara LCI sigue siendo la pieza listada con su precio de referencia de $21,500 MXN; **no se inventó un segundo precio para el volante de piel**: es la misma familia Volante M, en las fotos de la ficha y del caso.
- El buscador ahora dice que el volante **aplica en principio para F y para G** (antes F era "por estudiar"). La descripción del configurador y la lista de accesorios de las páginas G20 dicen lo mismo.

### Tercera pieza: Umbral M Performance Carbono
- Nueva ficha `umbral.html` (misma estructura que volante/consola): umbral de puerta M Performance, fibra de carbono con el logo, original BMW, sustituye el umbral del paquete M Sport. **$3,500 MXN cada uno, precio de referencia por confirmar; se ocupan dos, uno por lado.** Número de parte y modelo exacto quedan **"Por confirmar"** — los números que se encontraron en internet son por modelo y los fundadores no han dicho para qué modelo es este. En el carrito llega hasta 2, en la comparativa tiene su columna, en el buscador sale como "Por estudiar" (salvo MINI, "No aplica"), en el configurador tiene su zona en la lista, y en el estado vacío del carrito se listan las tres piezas.
- Collection pasa de 2 a 3 tarjetas y la comparativa de 2 a 3 columnas (`.compare-grid` ahora `repeat(3, ...)`). La FAQ de M1/M2 usa la línea honesta. Las páginas G20 llevan el botón de zona del umbral en la lista ("Interior · No se ve en esta vista", sin punto en la foto, como asientos y escapes).

### QA (por script)
- **qa-v24.js: 66/66** (nueva suite: fotos, tercera pieza, volante F y G, buscador, carrito, configurador, guardas). **qa-v232.js, qa-v231.js, qa-v23-a/b/c, qa-v21.js, qa-v211.js, qa-v20.js, qa-v19.js, qa-cart-test.js, qa-cart-memory-test.js: pasan**, solo con el fallo intencional del video pendiente (`assets/video-volante.mp4` no existe; lo graban los fundadores). Aserciones viejas actualizadas a v2.4 y documentadas en cada suite: comparativa 2→3 piezas (12 `data-label`), lista "No se ve" 3→4 en rojo y 2→3 en blanco (el umbral se suma), Datos del caso ahora con el volante de piel, baseline Part-A 105438→108838 B (+2400 B por la tercera pieza: fila del buscador, mapas de nombres, CSS de `.case-photo`), páginas 20→21.
- Cero strings prohibidos, `noindex` intacto en las 21 páginas, `robots.txt` intacto, sin analítica, sin peticiones externas. Enrutado en memoria, doble toque y hover acotado intactos, botón de volver arriba intacto, aro de `.step-no` sigue acotado al checkout.

### Pendiente (de Mauricio/Edgard, con el cel)
- **Subir las dos fotos nuevas al repo por la interfaz web de GitHub** (el conector solo acepta texto): `assets/volante-preparacion.webp`, `assets/umbral-m-performance.webp` y sus variantes en `assets/responsive/`. Hasta que no estén en el repo, la página en vivo las referencia y no las muestra.
- Probar en su iPhone: la galería del volante con la foto de preparación primera, el caso del X6 con las dos fotos, la tercera tarjeta en Collection, el carrito con el umbral hasta 2, y el buscador con Serie 3 F y G.
- Todavía falta de los fundadores: el video real de 10 segundos, el número de parte y el modelo exacto del umbral, y su precio final.

## v2.3.2 — El aro de verdad + el botón vuelve + auditoría (2026-11-12)

Mauricio mandó captura (ATELIER, en su cel): detrás de "PASO UNO" se veía un aro fino y vacío, y lo mismo en "PASO DOS" y "PASO TRES". Aclaró dos cosas: (1) el círculo NO era el botón de volver arriba — ese botón le gustaba y la v2.3.1 lo quitó por error; (2) revisáramos TODO el sitio buscando más errores parecidos.

### El culpable de verdad
La regla genérica `.step-no` en `styles.css` (caja de 26×26 px, `border-radius: 999px`, borde fino) se escribió para las insignias numeradas del checkout (1, 2, 3 — ahí el dígito sí cabe dentro del círculo), pero por ser genérica también se aplicaba a las etiquetas de texto "Paso uno/dos/tres" de ATELIER y a los numerales grandes (2,4 rem, serif) de "Cómo trabajamos". El texto no cabe en la caja de 26 px, así que solo se veía el aro vacío detrás de las palabras. Eso es exactamente lo de la captura.

### Qué cambió
- **1. El aro fuera, de verdad:** el círculo ahora solo existe en `.steps li .step-no` (las insignias del checkout, donde el dígito cabe). Las etiquetas de ATELIER y los numerales de "Cómo trabajamos" llevan un reset explícito (`width/height auto, border 0, border-radius 0, display inline`): "PASO UNO/DOS/TRES" y "1/2/3/4" quedan limpios, sin caja ni borde. Los textos no cambiaron.
- **2. El botón redondo "Volver arriba" RESTAURADO tal como estaba en v2.1/v2.3:** botón fijo de 48 px (↑), aparece tras 600 px de scroll, en móvil a 88 px del fondo (por encima del CTA fijo, sin taparlo), con su hover (solo escritorio), su `:active`, su transición desactivada con movimiento reducido y su creación en `app.js`. El enlace tranquilo "Volver arriba" del pie de las 20 páginas se queda también. La v2.3.1 se equivocó de culpable y lo había quitado; queda corregido aquí.
- **3. Auditoría de todo el sitio (20 páginas, 390 px y 1440 px):** se revisaron todos los `::before/::after` con contenido vacío, todos los `border-radius: 999px`, todos los elementos vacíos y todas las líneas/adornos. Hallazgos:
  - Solo existen 3 pseudo-elementos de contenido vacío, los tres con función: el degradado del hero (para que el texto se lea sobre la foto), el brillo radial de la intro y el marcador de la lista de verificación de la confirmación de pedido. Ninguno se toca.
  - Todos los círculos `999px` restantes tienen contenido y función: el botón de volver arriba (↑), el pomo del slider antes/después, los botones del lightbox (×, ‹, ›), el cierre del menú, el contador del carrito y la píldora del CTA fijo. Ninguno está vacío.
  - Elementos vacíos en HTML: solo los funcionales (retroalimentación de "Compartir" y etiquetas de resultado del buscador, que llena JS; la celda en blanco `aria-hidden` de la comparativa; la barra de progreso de la intro). Ninguno se ve como mancha.
  - **Dudoso, dejado anotado y NO quitado:** en la confirmación de pedido, cada ítem de la lista de verificación lleva un cuadrito vacío de 16 px (`.order-confirm .checklist li:before`, borde titanio, sin relleno ni palomita). Es un marcador de lista intencional (casilla sin marcar), no un aro, pero si a Mauricio le parece mancha, se cambia por una palomita o se quita en la siguiente ronda.

### QA (por script)
- **qa-v232.js: 29/29** (nueva suite: aro fuera, botón restaurado exacto, auditoría). **qa-v231.js, qa-v211.js, qa-v20.js: pasan** (sus aserciones de "sin botón" se actualizaron a la restauración; el conteo de hover vuelve a 34 con `.to-top:hover`). Solo queda el fallo intencional del video pendiente (`assets/video-volante.mp4` no existe; se graba con los fundadores).
- El código del botón se verificó byte a byte contra la v2.3 (commit `ff1d9909`): mismo JS de creación/toggle/clic, mismo CSS base/hover/active, mismas reglas de `media.css`.
- Cero strings prohibidos, `noindex` intacto en las 20 páginas, `robots.txt` intacto, sin analítica, sin peticiones externas. Enrutado en memoria, doble toque y hover acotado intactos.

### Pendiente (de Mauricio, con el cel)
- Probar en su iPhone: que en ATELIER ya no haya aro detrás de "PASO UNO/DOS/TRES", que en "Cómo trabajamos" los números 1–4 se vean limpios, y que el botón redondo de volver arriba aparezca al bajar y funcione al primer toque. En compu el aro se veía igual (misma regla CSS), así que el arreglo vale para los dos.

## v2.3.1 — Arreglos de la prueba en el cel de Mauricio (2026-11-12)

Mauricio probó la v2.3 en vivo en su iPhone: lo demás bien, pero tres cosas.

### Qué cambió
- **1. La película iba al revés — ahora Antes → Después:** el scroll movía el control de 10 a 90 %, así que al entrar se veía el Después y al bajar aparecía el Antes. Ahora va de 90 a 10 %: arriba de la sección fijada se ve el Antes y al bajar aparece el cambio (el Después). El arrastre y el teclado siguen igual (derecha = más Antes, izquierda = más Después) y el scroll sigue cediendo el control en cuanto el visitante arrastra o usa las flechas.
- **2. Configurador con vistas Exterior / Interior:** dos botones grandes arriba de la foto — Exterior e Interior. Exterior muestra las fotos reales del G20 (frontal en el rojo; frontal y trasera en el blanco) con sus puntos. Interior muestra la foto real de la cabina (`wheel-cabin.webp`, la misma de Cómo trabajamos) con sus propios puntos: volante (53 %, 50 %) y consola (82 %, 84 %). Al tocar una zona de la lista se cambia primero a su vista y luego se abre el panel; si el panel ya estaba abierto para esa zona, el toque lo cierra y devuelve el foco. Las zonas sin pieza verificada siguen diciendo "Próximamente — por estudiar" (spoiler en el rojo, asientos, escapes). Botones de 52 px, foco visible, hover solo en `@media (hover:hover)`.
- **3. El círculo flotante ya no estorba:** el botón redondo "Volver arriba" (↑) flotaba fijo abajo a la izquierda y se veía como un círculo debajo de los pasos (1, 2, 3 de checkout, pasos de Cómo trabajamos y de ATELIER). Se quitó el círculo flotante en móvil y en escritorio; el regreso arriba ahora es un enlace tranquilo "Volver arriba" en el pie de las 20 páginas (`[data-to-top]`, scroll suave, respeta movimiento reducido). Los números de los pasos no se tocaron: siguen igual.

### QA (por script)
- **qa-v231.js: 37/37** (los tres arreglos + nada roto). **qa-v23-a.js: 71/71, qa-v23-b.js: 152/152, qa-v23-c.js: 104/104** (suite v2.3 actualizada: hotspots del interior, conteo de lightbox 2+3+1). **qa-v211.js, qa-v21.js, qa-v20.js, qa-v19.js: solo queda el fallo intencional del video pendiente** (`assets/video-volante.mp4` no existe; se graba con los fundadores).
- La suite v2.3-b (mini-DOM) atrapó un error real de la primera versión del arreglo: al tocar dos veces el mismo punto sin vista, el panel ya no se cerraba. Arreglado: el cierre con devolución de foco vuelve a funcionar en puntos y en botones de lista.
- Cero strings prohibidos, `noindex` intacto en las 20 páginas, `robots.txt` intacto, sin analítica, sin peticiones externas. Enrutado en memoria, doble toque y hover acotado intactos.

### Pendiente (de Mauricio, con el cel)
- Probar en su iPhone: que el scroll de la película empiece en Antes y termine en Después; cambiar a Interior y tocar volante y consola; y que ya no aparezca ningún círculo sobre los pasos.

## v2.3 — Ronda "clase mundial" (2026-11-12)

Mauricio: que al mandársela a Edgard diga que está increíble, como página de empresa a nivel mundial — eficiente, rápida, intuitiva. Aprobó los cinco ítems del top 5 de `revision-v23.md`. También dijo que en La Firma después sí pueden salir ellos, pero NO en esta ronda: sin fotos de personas ahora.

### Qué cambió
- **1. Inicio como película (scrollytelling):** el hero gana entrada cinética por letras (el texto no cambia, se divide por JS en spans; sin JS o con movimiento reducido se ve normal, sin animación). La sección del antes/después del X6 ahora es una sección fijada al scroll (175svh escritorio / 150svh móvil, `position: sticky`): al hacer scroll el control de comparación se mueve de 10 a 90 %, y en cuanto el visitante arrastra o usa el teclado, el scroll le cede el control. Nunca atrapa el scroll: es sticky, no fixed, sin secuestro; sin JS o con movimiento reducido la sección es normal y el slider queda en 50 % como siempre. ATELIER y Notas ganan aire (padding 96–180 px, min-height 72svh). La intro de 2 s se queda.
- **2. Configurador visual honesto del G20** (`configurador.js` + `configurador.css`, nuevos, solo en las dos páginas G20): puntos táctiles por zona sobre la foto real del auto, cada uno un `<button>` real con aria-label/expanded, foco visible y 44 px de zona táctil. Al tocarlo abre un panel bajo la foto (nunca la tapa) con la pieza de esa zona: solo datos ya publicados (volante $21,500 MXN referencia OEM genuino; consola $9,900 MXN referencia OEM Take-Off; el resto "Próximamente — por estudiar", sin precio inventado). Las zonas que no se ven en la foto (interior, escapes) van en lista bajo la foto, con nota honesta. Cierre con Escape, botón de cierre o tocando otro punto; el foco vuelve al punto. Coordenadas medidas sobre la imagen, no a ojo.
- **3. El retrofit X6 como caso de estudio completo:** `proyecto-retrofit-x6.html` reestructurado en cuatro actos (El auto / El problema / El adaptador / La comprobación), una frase por acto, sin numeración decorativa, con franja de Datos y franja de Por confirmar. Solo hechos verificados de la nota: X6 F con volante original y cuadro analógico; el problema era el conector, no la pieza; adaptador comprado en Europa; instalación con el auto presente probando cada función; reversible cuando el auto lo permite; M1/M2 no se prometen por defecto. Sin cifras inventadas (no existe ninguna verificada). Nota explícita: es el retrofit de demostración de los fundadores, no un trabajo para un cliente.
- **4. Slot de video real de 10 segundos** (un solo lugar: `volante.html`, después de la ficha): reproductor listo con `<video controls muted loop playsinline preload="none" poster="assets/wheel-cabin.webp">` y fuente `assets/video-volante.mp4`. El archivo NO existe todavía: la sección está en estado pendiente honesto ("Video real pendiente — lo grabamos nosotros", con resumen de filmación en la misma página). Al subir el mp4 con ese nombre exacto a `assets/`, funciona sin tocar el HTML. Instrucciones completas de filmación en `~/workspace/impare/video-volante-instrucciones.md` (teléfono horizontal, 10 s, cabina de noche, sin caras ni placas, en silencio, ≤ 2 MB, subida por interfaz web de GitHub). Nada de video de IA, nada de stock, nada del viejo video de Porsche.
- **5. Velocidad como lujo:** informe completo en `~/workspace/impare/informe-velocidad-v23.md`. CSS/JS muerto eliminado con prueba grep (4,7 KB brutos; código nuevo de la película 5,6 KB; neto +953 B en los 4 archivos de la parte — la primera carga queda prácticamente igual). Hero verificado: ya servía el tamaño correcto por viewport (móvil 900 w / 100 KB, escritorio 1280 w / 205 KB; los 447 KB solo en pantallas grandes DPR ≥ 2). Recorte aplicado en integración: `loading="lazy"` a las miniaturas de galería de volante/consola, a las miniaturas de accesorios de los G20, a la segunda tarjeta de Proyectos, a la foto de Notas y de la nota del retrofit, y `decoding="async"` a la foto de ATELIER (~50–240 KB menos de primera carga por página, según la página). 28/28 imágenes con width/height nativos (cero CLS por imágenes), cero activos huérfanos, cero peticiones externas.

### QA (por script)
- **qa-v23-a.js: 71/71** (película + velocidad). **qa-v23-b.js: 141/141** (configurador, con mini-DOM que ejecuta `configurador.js` de verdad). **qa-v23-c.js: 104/104** (caso X6 + slot de video).
- **qa-v211.js: 72/73 y qa-v21.js: 103/104 — el único fallo en ambas es el mismo y es intencional:** `assets/video-volante.mp4` no existe porque el video está pendiente de grabarse por los fundadores. No es un error: es el estado pendiente documentado del ítem 4. No se creó un mp4 falso para taparlo.
- Cero strings prohibidos en todo `v1.5`, `noindex` intacto en las 20 páginas, `robots.txt` intacto, sin `sitemap.xml`, sin analítica, sin peticiones externas nuevas. Intro de 2 s, hover solo en `@media (hover:hover)`, enrutado en memoria y doble toque intactos.

### Pendiente de los fundadores (no se toca sin ellos)
- **Grabar el video de 10 s** (su hueco ya existe en `volante.html`).
- **Caso X6 — por confirmar:** qué funciones se verificaron exactamente; si los M1/M2 quedaron funcionales en ese X6; adaptación a otros modelos F (por estudiar, caso por caso).
- **Configurador — mapa zona→pieza:** qué fascia, rines, spoiler, asientos y escapes exactos, con precios/origen cuando existan; y fotos reales de sus G20 (incluida vista del interior y trasera del rojo).
- **Intro de 2 s** (quedarse o acortar) y **hero de stock** por foto real de sus G20.
- **Medir LCP/CLS/INP reales en el iPhone de Mauricio** — sin navegador headless aquí no se pudieron medir; el informe dice cómo.
- **Probar con dedos y ojos en el iPhone:** que el sticky no atrape en móvil, que el control siga al scroll y ceda al arrastre, que la entrada cinética se vea tras la intro, y los puntos del configurador sobre la foto real.

# IMPARE Automotive — v1.5 Changelog

**Base:** v1.4 (ChatGPT Sites ZIP, unmodified source in `~/workspace/impare/v1.4/`).
**Build:** complete redesign on top of v1.4, not from scratch. Taste owner: taste-skill;
support: frontend-design, impeccable-design, web-design-guidelines, web-quality,
liquid-glass. **Not pushed to GitHub, not published, nothing bought.**

## v2.1.1 — Doble toque en iOS Safari (2026-11-12)

Mauricio probó el sitio en vivo en su iPhone: funciona super bien en general, PERO a veces un toque no hace nada y hay que tocar otra vez — enlaces y botones pedían doble toque en lugar de uno, de forma intermitente, en todo el sitio.

### Causa raíz (confirmada en el código)
- **Las 31 reglas `:hover` sin proteger de `styles.css`.** En iOS Safari el primer toque aplica el estado hover y solo el segundo dispara el clic: es el comportamiento clásico del navegador cuando un elemento tiene hover. Las reglas estaban en todo el sitio (navegación, botones, tarjetas de producto/proyecto/relacionadas, buscador, slider, lightbox, CTA fijo, menú, compartir, carrito), así que el doble toque aparecía en cualquier parte, según qué elemento se tocara. `media.css` (máx. 900 px) solo neutralizaba las transformaciones del hover, no los cambios de color y borde, así que el estado hover se quedaba pegado en táctil.
- **Descartado, verificado:** el fundido de salida de v2.0 en `app.js` (clic en enlace interno → `preventDefault` → `body.leaving` → navegar a los 180 ms) retrasa la navegación pero no se traga el toque; se queda, con un resguardo nuevo (abajo). El reveal al hacer scroll (`.reveal`, opacidad 0 hasta `.in`) no desactiva eventos de puntero, así que tampoco bloquea toques. El enrutado en memoria solo corre en la vista previa (origen `null`), no en el sitio en vivo.

### Qué cambió
- **Todas las reglas hover, dentro de `@media (hover: hover) and (pointer: fine)`** — un solo bloque al final de `styles.css` con las 31 reglas, en el mismo orden y con las mismas declaraciones. En dispositivos táctiles (sin hover real) esas reglas ya no existen: el primer toque es el clic. En escritorio el hover sigue exactamente igual (elevaciones, zoom de foto, cambios de color y borde). Las tres reglas que compartían selector con algo que no es hover se partieron y lo otro se quedó fuera del bloque: `a[aria-current="page"]` en navegación y Collection, y `.ba-handle:focus-visible .ba-handle-knob`.
- **Respuesta al toque con `:active`** (botones, tarjetas, buscador, compartir, CTA fijo, volver arriba, menú, galería, carrito): el toque se siente vivo aunque ya no haya hover en el teléfono. El `:active` del botón principal ahora es `translateY(0) scale(.985)` (antes solo `translateY(0)`).
- **`touch-action: manipulation` en `a` y `button`**: quita cualquier resto de retardo por doble toque para zoom.
- **Resguardo en el fundido de `app.js`**: si el cuerpo ya está saliendo (`body.leaving`), un segundo toque rápido no reinicia el temporizador de 180 ms; la navegación del primer toque sigue su curso.
- **Neutralizaciones de hover en `media.css`: se quedan.** Las 8 líneas (10 ocurrencias) viven todas dentro de `prefers-reduced-motion`, donde siguen haciendo falta para usuarios de escritorio con movimiento reducido. No se tocó nada más de `media.css`.
- **Cerrados que no tapan nada (verificado):** el menú móvil se crea con `hidden` y `[hidden]{display:none!important}`; el lightbox igual; el botón de volver arriba es `visibility:hidden` hasta `.show`; el progreso de lectura tiene `pointer-events:none`. El CTA fijo no tapa el pie en móvil (el pie ya dejaba 116 px abajo).
- **Sin tocar:** animaciones que le gustan a Mauricio (reveal al hacer scroll, fundido de página, elevaciones en escritorio), `robots.txt`, `noindex`, OG/404/favicon, carrito demo, precios y textos. Cero fotos nuevas.

### QA (por script, `qa-v211.js`)
- **73/73 checks**: corre toda la suite de v2.1 y luego 30+ de v2.1.1: cero `:hover` fuera del bloque de hover (34 ocurrencias dentro, 31 reglas), las 31 reglas presentes con sus efectos de escritorio intactos, `aria-current` y `:focus-visible` intactos fuera del bloque, `:active` y `touch-action` presentes, resguardo de `leaving` en `app.js`, `media.css` sin hover fuera de `prefers-reduced-motion`, overlays cerrados sin bloquear toques, animaciones intactas, `node --check` en `app.js`.
- **Sin verificar con toques reales en este entorno**: no hay navegador en vivo aquí, así que la comprobación de "cada enlace/botón actúa al primer toque a 390 px" no se pudo hacer con toques reales. La verificación es estática (el estado hover ya no existe en táctil por construcción del CSS) más el QA por script. **Mauricio debe re-probar en su iPhone**: Inicio, Collection, una ficha, un proyecto, el buscador, el slider antes/después, el menú y el carrito — un solo toque por elemento.

## v2.1 — Otra ronda (2026-11-12)

Mauricio: "Haz otra implementación de mejoras, te lo dejo a tu criterio... con QA y UX y que funcione tanto como en celular como en computadora". Cinco mejoras nuevas (nada repetido de v2.0): compartir, también te puede interesar, menú móvil a pantalla completa, pase de accesibilidad y teclado, y carrito/checkout más claro. **El ítem 5 (indexación + sitemap + analítica) NO se tocó**, como siempre: `robots.txt` sigue en `Disallow: /`, todas las páginas siguen en `noindex,nofollow`, no hay `sitemap.xml` ni scripts de medición.

### Qué cambió
- **1. Compartir**: botón "Compartir" en las dos fichas, los tres proyectos y la nota. Usa la API nativa de compartir del teléfono o del navegador y, si no está disponible, copia el enlace y avisa "Enlace copiado." El texto es honesto: nombre, origen y precio de referencia, sin afirmaciones inventadas. En el buscador, el resultado ahora se puede copiar como enlace (`finder.html?serie=&gen=&ano=`): al abrir ese enlace, el buscador muestra el resultado directamente, y al ver un resultado la URL se actualiza sola para poder compartirla.
- **2. También te puede interesar**: al final de cada ficha, proyecto, nota y del buscador, tres tarjetas con un paso siguiente claro (volante ↔ consola ↔ retrofit X6 ↔ G20 ↔ nota ↔ finder ↔ ATELIER). Nada de catálogo infinito: tres opciones, una idea por tarjeta.
- **3. Menú móvil a pantalla completa**: el menú chico de antes ahora abre una pantalla completa en Obsidiana, con los enlaces grandes en Didone y una línea tranquila ("Citas privadas · San Pedro"). Se construye por JS desde los enlaces del menú original, que queda como respaldo si no hay JS. Al abrirse, el foco va al primer enlace; Escape o tocar un enlace lo cierra y devuelve el foco al botón. El enrutado en memoria de la vista previa no se toca (los enlaces son `<a>` normales).
- **4. Accesibilidad y teclado**: el enlace "Saltar al contenido" ahora mueve el foco de verdad (todas las páginas llevan `tabindex="-1"` en `<main>`); el lightbox tiene trampa de foco (Tab no se escapa de él mientras está abierto); el foco visible también se ve sobre las secciones en Marfil (antes el Titanio se perdía en el fondo claro); la miniatura activa de la galería se anuncia con `aria-current`.
- **5. Carrito y checkout**: al cambiar una cantidad con el teclado, el foco ya no se pierde (antes el botón se destruía al redibujar la línea); el botón "+" se deshabilita al llegar al máximo de 2 por pieza, con su aviso; el estado vacío ya no dice solo "vacío": muestra las dos piezas con sus precios de referencia y el enlace a cada una; en el paso 3 del checkout hay un recordatorio de demostración junto al botón de confirmar; en escritorio, el resumen del carrito queda fijo al hacer scroll.

### QA (por script, `qa-v21.js`)
- **104/104 checks**: primero corre toda la suite de v2.0 (que incluye v1.9) y luego 40+ de v2.1: `node --check` en los 3 JS; skip-link + `tabindex` en las 20 páginas; todas las imágenes con `width` y `height`; botones de compartir con sus datos honestos; deep-link del buscador; 3 tarjetas relacionadas por página; menú overlay (construcción, Escape, foco, respaldo sin JS); trampa de foco del lightbox; foco en cantidades; vacío útil; demo en paso 3; resumen fijo; sin peticiones externas nuevas; `noindex` intacto; cero cadenas prohibidas.
- **Sin verificar en navegador real**: no hay navegador headless en este entorno, así que el menú a pantalla completa en un teléfono real, el compartir nativo (Web Share API) y el flujo completo del carrito con teclado quedan para verificación en la vista previa y en el teléfono de Mauricio.

## v2.0 — "A tu imaginación" (2026-11-12)

Mauricio: "mete mas mejoras, te lo dejo a tu imaginacion". Seis mejoras elegidas por valer de verdad, no por decorar: transiciones de página, lightbox, progreso de lectura + volver arriba, comparador de las dos piezas, preguntas frecuentes y formulario ATELIER más claro. **El ítem 5 (indexación + sitemap + analítica) NO se tocó**, como en v1.9: `robots.txt` sigue en `Disallow: /`, todas las páginas siguen en `noindex,nofollow`, no hay `sitemap.xml` ni scripts de medición.

### Qué cambió
- **1. Transiciones de página**: la página entra con un fundido suave (0.5 s) y, al hacer clic en un enlace interno, sale con un fundido corto (0.18 s) antes de navegar. Sin `prefers-reduced-motion` no hay transición. En la vista previa (origen opaco) NO se intercepta la navegación: su enrutado en memoria ya la resuelve, así que el fundido se hace al renderizar la ruta, no al hacer clic — la corrección de enrutado de v1.6.1 no se toca.
- **2. Lightbox**: tocar la foto principal de una ficha (volante, consola) o una foto grande de proyecto/nota la abre en grande, con su pie (el alt de la foto), flechas para pasar a la siguiente, Escape para cerrar y el foco de vuelta a donde estaba. La foto nunca se muestra más ancha que su tamaño nativo (tope en JS con `naturalWidth`, lección de v1.9.1). En las fichas, el set es el de las miniaturas; en proyectos, las fotos grandes de la página. El slider antes/después no abre lightbox (ya es interactivo).
- **3. Progreso de lectura + volver arriba**: una línea fina de Titanio (2 px) bajo la navegación marca cuánto se ha leído de la página, y un botón redondo "↑" abajo a la izquierda aparece después de bajar 600 px. En móvil queda arriba del CTA fijo, sin taparlo. Ambos elementos los crea `app.js`, sin tocar las 20 páginas.
- **4. Comparador en Collection**: "Las dos piezas, lado a lado" — material, origen, para qué auto y precio de referencia, con los datos que ya están en las fichas (volante: Alcántara/carbono, OEM genuino, retrofit G→F por estudiar, $21,500; consola: fibra de carbono, OEM Take-Off, G20/G22 por confirmar, $9,900). Nada inventado; en móvil se apila y cada celda lleva su etiqueta.
- **5. Preguntas frecuentes**: 6 en Collection y 4 en ATELIER, con `<details>` nativo (sin JS, accesible). Respuestas solo con texto ya aprobado en el sitio o en Términos: cómo saber si una pieza es para tu BMW, cuánto cuesta (referencia, por confirmar), cómo se paga (carrito demo, ATELIER sin precio fijo), dónde se revisa (San Pedro, en persona), cuánto tarda (se define en la revisión) y los botones M1/M2 (según vehículo, sin promesa por defecto). No se responde nada sobre garantía o reversibilidad: no hay texto aprobado que lo diga.
- **6. Formulario ATELIER más claro**: (a) nota visible cuando se llega con una pieza o un modelo prellenado ("Tu consulta es sobre: Volante M Alcántara LCI" / "Tu BMW: BMW Serie 3 · generación G · año 2021"); (b) errores en línea bajo cada campo en lugar del globo del navegador, con `aria-invalid` y `aria-describedby`; (c) confirmación más calmada: "Gracias, ya la tenemos." con tres pasos (se lee, se revisa en persona en San Pedro, te respondemos para agendar), el botón cambia a "Idea enviada" y los campos se desactivan. Sigue siendo demo: no se envía ni se guarda nada.

### QA (por script, `qa-v20.js`)
- **247/247 checks**: todo lo de v1.9 (229) más 18 de v2.0: CSS y JS de las seis mejoras, comparador (2 piezas, 4 filas), FAQ (6 + 4), prefill y confirmación, lightbox en fichas y proyectos, reglas de `prefers-reduced-motion` y apilado móvil del comparador, `node --check` en los 3 JS, 0 enlaces rotos, OG/Twitter/favicon intactos, `noindex` intacto, cero cadenas prohibidas.
- **Sin verificar en vivo**: no hay navegador en este entorno, así que el fundido al navegar, el arrastre del lightbox en móvil real, el botón de volver arriba y el envío del formulario quedan para verificación en navegador real (padre).

## v1.9.1 — Foto de "Cómo trabajamos" sin pixelar (2026-11-12)

Mauricio: "en la página se ve muy pixeleada en esa sección de cómo trabajamos". Causa: la figura de `como-trabajamos.html` usaba `wheel-cabin.webp`, una foto real de solo 960 × 617 px, pero se mostraba a lo ancho de todo el `.shell` (hasta ~1320 px CSS en escritorio, 100vw en móvil), y el `sizes` decía `60vw`, así que en un teléfono de alta densidad el navegador servía la variante de 640w y la estiraba. La foto no era mala: se estaba mostrando más grande que su resolución nativa.

### Qué cambió
- **Figura acotada**: `.page-como-trabajamos .atelier-photo` ahora tiene `max-width:720px` y está centrada (`margin:0 auto 64px`). La foto ya nunca se muestra más ancha que su resolución nativa. Regla con alcance solo a esa figura: el resto de las páginas no cambia (la otra `.atelier-photo`, en ATELIER, usa otra foto y no se tocó).
- **`srcset`/`sizes` corregidos en esa imagen**: `sizes="(max-width:900px) 100vw, 720px"` (antes `60vw`) y se quitó la variante de 192w; la mayor sigue siendo el archivo completo de 960w, así que en pantallas de alta densidad el navegador ya sirve el archivo completo.
- **Revisados los demás usos de `wheel-cabin.webp`**: en `volante.html` solo es una miniatura de 140 px y, al abrirla, la foto principal se muestra a ≤ ~560 px CSS con `object-fit:contain` y su `data-sizes` ya hace que el navegador elija el archivo de 960w — no hay pixelado ahí, sin cambios. La referencia de fondo en `styles.css` (`.split-card`) es CSS heredado sin uso en ninguna página: nunca se muestra, sin cambios.
- **Sin atajos**: no se usó la versión mejorada con IA de esa foto (la de 1920 px que se generó para Mauricio), no se inventó ninguna foto nueva, no cambió el texto ni el pie de foto. La regla de cero fotos de IA en el sitio sigue intacta.

### Límite honesto
Esto quita el pixelado por estiramiento, pero el techo nativo de la foto sigue siendo 960 px: a pantalla completa o en un monitor muy grande no se puede mostrar más grande sin perder nitidez. Una versión realmente más grande necesita una foto real nueva de Edgard/Mauricio, o una decisión explícita de los fundadores de usar la versión mejorada con IA (que ya no sería la foto real).

## v1.9 — Mejora continua (2026-11-12)

Mauricio, esperando la llamada con Edgard: "implementa una mejora que tu veas necesaria o que falte" y luego "explora todos los rubros". La lista rankeada está en `revision-v19.md`. Se construyeron los ítems 1–4 y 6–10. **El ítem 5 (indexación + sitemap + analítica) NO se tocó**: `robots.txt` sigue en `Disallow: /`, todas las páginas siguen en `noindex,nofollow`, no hay `sitemap.xml` ni scripts de medición. Quitar el `noindex` expone el nombre IMPARE (marca provisional, sin búsqueda IMPI) a Google: decisión de los fundadores, no técnica.

### Qué cambió
- **1. Slider interactivo antes/después del X6** (Inicio y `proyecto-retrofit-x6.html`): las dos fotos reales de la cabina, con arrastre en móvil y escritorio, teclado accesible (flechas, Inicio, Fin), y un guiño automático la primera vez que se ve (50% → 62% → 50% en 1.5 s) para que se entienda que se mueve. Sin JS, arranca en 50%.
- **2. CTA fijo "Hablar de mi proyecto"**: píldora fija abajo en todas las páginas, lleva a ATELIER (en ATELIER, a #cita). Oculto en carrito y checkout. En móvil ocupa el ancho; el footer deja espacio para que no tape nada.
- **3. Buscador guiado "¿Es para mi BMW?"** (`finder.html`, enlazado desde Collection, las fichas, Consulta e Inicio): 3 preguntas (Serie, generación F/G, año). Resultado por pieza: Aplica en principio / Por estudiar / No aplica, con enlace a ATELIER prellenado con el modelo. Reglas: volante G→F en generación F = por estudiar caso por caso; en G = aplica en principio. Consola = era G20/G22 (Serie 3 G20, Serie 4 G22). MINI = no aplica. Sin generación = por estudiar. Nunca se promete compatibilidad no validada; M1/M2 nunca se prometen.
- **4. Fichas con datos duros**: volante (material, acabado, OEM genuino, números de parte 32307908499 / 32302462910, retrofit G→F) y consola (fibra de carbono, OEM Take-Off, número de parte 51168094583, aplica a G20/G22). Qué incluye la instalación y qué se verifica al final: **Por confirmar** (sin inventar).
- **6. Página "Cómo trabajamos"**: evaluación → búsqueda y verificación → instalación → comprobación final, con la foto real del volante instalado. Solo el proceso real, sin fotos de taller ajeno.
- **7. Proyectos como casos**: cada G20 y el X6 tienen su línea de historia y su bloque fijo (el auto, la idea, las piezas, el estado). Las etiquetas "Estudio conceptual" se mantienen; los G20 no se presentan como trabajo terminado.
- **8. Notas editoriales**: `notas.html` + primera nota real, la historia del retrofit G→F (conector comprado en Europa, instalación, M1/M2 por revisar), con foto real.
- **9. Footer completo** en las 20 páginas: aviso de privacidad y términos propios, y la nota que explica precios de referencia, estudio conceptual y carrito demo. Sin canal de contacto inventado.
- **10. Rendimiento**: el hero ya tenía `fetchpriority="high"`; se añadió `<link rel="preload" as="image">` con el `srcset` correcto en Inicio. No se pudo medir LCP (no hay navegador headless en este entorno) ni re-codificar el hero: el conector de GitHub solo acepta texto, así que no hay versión AVIF/JPEG nueva. El hero sigue siendo el mismo WebP de 447 KB.
- **Animación (pedido de Mauricio: "casi todo animado")**: reveal al hacer scroll en secciones, productos, proyectos, pasos y notas; hover en tarjetas (elevación + zoom suave de foto), botones, enlaces y galería; el slider y el CTA tienen su propia entrada. Todo lento y sutil, solo Titanio/Obsidiana/Marfil. Respetado `prefers-reduced-motion` (todo queda quieto y visible).

### QA (por script, `qa-v19.js`)
- **229/229 checks**: `node --check` OK en los 3 JS; un `<h1>` por página; `alt` en todas las imágenes; 0 enlaces internos rotos; 0 assets faltantes; OG/Twitter/favicon en las 20 páginas; `noindex` intacto; `robots.txt` sin tocar; cero scripts de analítica; cero cadenas prohibidas (Porsche, $250,000, Ambient Lighting, nombres de herramientas, "Edgard", "foto real", WhatsApp). Reglas del buscador probadas en 9 casos (volante/consola × serie/generación).
- **Sin verificar en vivo**: no hay navegador en este entorno, así que el arrastre del slider, el CTA fijo en móvil real, el flujo completo del buscador y el LCP quedan para verificación en navegador real (padre).

### Pendiente — decisión de los fundadores (no se tocó aquí)
- Ítem 5: indexación + sitemap + analítica (ver arriba). Proveedor de pago real, tarifas reales de envío, inventario real, política de devoluciones, guías y rastreo; fotos reales para las piezas retiradas; fotos reales de los G20; método de contacto real; dominio `impareautomotive.com` ($12.08/año); búsqueda oficial IMPI.

## v1.8.2 — Vista previa para compartir + 404 + favicon (2026-11-12)

Mauricio compartió el link en vivo en WhatsApp y salía una URL pelada, sin título, descripción ni foto. El sitio estaba público en GitHub Pages pero sin nada para que WhatsApp lo presentara.

### Qué cambió
- **Open Graph + Twitter Card en las 14 páginas** (13 + la nueva 404): `og:title`, `og:description` (la descripción de cada página, sin afirmaciones inventadas), `og:type` website, `og:locale` es_MX, `og:site_name`, `og:url` propia por página, `og:image` con la foto del BMW M4 rojo, `og:image:width/height` 1920×1280, `og:image:alt`, `twitter:card` summary_large_image con título, descripción e imagen. Verificado por grep: 10 etiquetas `og:` y 4 `twitter:` por página, sin duplicados.
- **Elección de `og:image`:** se usa `assets/hero-bmw.webp` (1920×1280, 3:2), la foto que ya está en el repo y en vivo. WhatsApp recomienda 1200×630 (1.91:1) y recorta al centro, así que la foto se verá con un leve recorte arriba y abajo; el M4 queda centrado y no se corta. No se hizo un recorte 1200×630 aparte porque es un archivo binario nuevo y el conector de GitHub solo acepta texto — quedaría pendiente subirlo por la interfaz web y cambiar `og:image` a esa versión. Tampoco hay versión JPEG de la foto (solo WebP): WhatsApp/Facebook aceptan WebP en `og:image` en la mayoría de los casos, pero si la vista previa no muestra la foto, el primer sospechoso es el formato y habría que subir un JPEG 1200×630.
- **Página 404 (`404.html`):** mismo diseño Obsidiana/Titanio/Marfil, "No encontramos esa página." y un solo botón claro "Volver a Inicio". GitHub Pages la sirve para enlaces rotos.
- **Favicon:** marca IMPARE como SVG en línea (letra "I" Didone en Titanio #B7A187 sobre Obsidiana #101215), sin archivo externo, en las 14 páginas. La pestaña y la vista previa ya no muestran el globo genérico.
- **Caché de WhatsApp:** WhatsApp guarda la vista previa de un enlace y puede tardar horas en refrescarla. El link ya se compartió una vez sin meta, así que aunque el sitio ya tenga todo, Edgard (o cualquiera) puede seguir viendo la vista previa vieja o pelada hasta que WhatsApp la vuelva a leer. No se puede forzar desde el sitio; se puede probar con un parámetro distinto (por ejemplo `?v=2` al final del link) para que WhatsApp lo lea como enlace nuevo.

### Pendiente — decisión de los fundadores (no se tocó aquí)
- **El sitio sigue con `noindex,nofollow` en las 14 páginas**, herencia de la época de "vista privada de prueba". Ahora que está público en GitHub Pages y se comparte en WhatsApp, ese `noindex` impide que Google lo indexe. Quitarlo es una decisión de Mauricio/Edgard, no se hizo en v1.8.2.
- Proveedor de pago real, tarifas reales de envío, inventario real, política de devoluciones, guías y rastreo; fotos reales para las piezas retiradas; fotos reales de los G20; método de contacto real; dominio `impareautomotive.com` ($12.08/año); búsqueda oficial IMPI.

## v1.8.1 — QA + UX final antes de compartir con Edgard (2026-11-10)

Mauricio: "si jalo bien, has un QA y UX y se lo compartimos a edgard, que quede super mamalon, de primer nivel premium". Veredicto: **LISTO PARA COMPARTIR** (la vista previa está sincronizada con la fuente; el link público todavía sirve la versión anterior y necesita un nuevo `artifact.share` del padre para mostrar v1.8.1).

### 1. Deriva fuente ↔ vista previa, encontrada y cerrada
- El icono SVG del carrito y el carrito en memoria vivían solo en la vista previa; en la fuente `cart.js` seguía siendo solo `localStorage` y los 13 enlaces del encabezado seguían diciendo la palabra "Carrito". Las dos cosas se devolvieron a la fuente y se volvieron a sincronizar a la vista previa: **icono SVG de carrito de súper (22 px, canasta, asa, dos ruedas) con el contador como bolita en la esquina, en las 13 páginas**; el menú móvil conserva el enlace de texto "Carrito" (es una lista de texto, ahí la palabra sí ayuda).
- **Carrito en memoria primero** (`cart.js`): la memoria es la fuente de verdad mientras se navega; `localStorage` es solo un respaldo que se intenta. Lo mismo para el CP de envío. Así, agregar en Collection y abrir el carrito siempre muestra la pieza, incluso donde el almacenamiento se descarta.
- **Failsafe de la intro (nuevo):** si `app.js` no carga o falla, la intro se esconde sola por CSS a los ~3 s (`introAutoHide`, 2.6 s + fundido .5 s, `pointer-events:none`) y nunca puede tapar la página para siempre. La intro sigue siendo 2 s, saltable (Entrar/Escape), una vez por sesión.

### 2. QA (fuente, por script — 0 fallos)
- 13 páginas + CSS/JS/robots + 49 archivos de imagen: **68/68 HTTP 200** en local; 0 enlaces internos rotos; 0 enlaces externos; 0 assets faltantes; un `<h1>` por página; `alt` en todas las imágenes; 0 desajustes de dimensiones declaradas (verificadas contra el archivo real); `node --check` OK en `app.js`, `cart.js` y `liquid-glass.js`.
- Cero cadenas prohibidas (Porsche, $250,000, Ambient Lighting, BimmerCode/BimmerLink/Carista, "Edgard", "foto real"/"generada" — la única "generada" es "Guía generada", paso del checklist del plan).
- Precios consistentes en fuente y vista previa: volante $21,500 MXN, consola $9,900 MXN, ambos "Precio de referencia — por confirmar". 2 piezas en Collection, G20 como "Estudio conceptual".
- Lógica del carrito: prueba existente `qa-cart-test.js` **TODO OK** (agregar ×2, límite de 2, quitar, subtotales, envío CP 64000 = $0 / 01000 = $350, pasos del checkout, confirmación `IMP-AAAAMMDD-####`, vaciado del carrito). Prueba nueva `qa-cart-memory-test.js` **11/11**: con `localStorage` roto (getItem siempre null, setItem lanza — como el origen opaco de la vista previa), agregar el volante muestra badge 1, la línea en el carrito, subtotal $21,500, envío $0/$350 y totales correctos.
- Contraste medido de nuevo: todos los pares de texto pasan AA — Marfil/Obsidiana 16.23:1, Titanio/Obsidiana 7.56:1, atenuado/Obsidiana 7.11:1, tenue/Obsidiana 5.51:1, bronce #534b43/Marfil 7.4:1, gris oscuro/Marfil 5.36:1, texto de botón Obsidiana/Titanio 7.56:1, texto de input sobre fondo oscuro 13–15:1. `--titanio-dim` (4.45:1) se usa solo en bordes, nunca en texto.

### 3. Vista previa sincronizada (builder, 2026-11-10)
- `impare-v1-5-preview` renombrada "IMPARE v1.8.1 Preview": 13 vistas, assets idénticos a la fuente (`diff -rq` sin diferencias), 0 assets referenciados faltantes, SVG del carrito byte a byte igual a la fuente, un solo `@keyframes introAutoHide` (.5 s/2.6 s), formulario ATELIER con exactamente 5 campos, checklist de confirmación de 7 pasos, sin campos de tarjeta/CVV, cero cadenas prohibidas, enrutado en memoria intacto.

### 4. Honesto — lo que NO se pudo verificar en vivo en esta pasada
- **No hay navegador headless en este entorno:** el recorrido de clics en vivo de esta edición quedó cubierto por la auditoría automática del build, no por un recorrido nuevo con clics reales a 390 px y 1440 px. El QA en vivo previo (v1.8, inspector) ya confirmó agregar → carrito con badge, cantidades y checkout, y esta edición no tocó esa lógica salvo el guard idéntico a la fuente en `saveCP`. Mauricio debe probar el carrito en su teléfono antes de tratarlo como confirmado al 100%, como hizo las veces anteriores.
- Render real a 320/390/768/1024/1440 y métricas LCP/INP/CLS siguen sin medirse en este entorno.
- CSS muerto heredado (`.split`, `.collection-areas`, `.filters`, `.detail details`, `.atelier-hero` en media.css) sin uso en ninguna página: no afecta nada visible, se deja para una limpieza futura, no para antes de compartir.
- **Pendiente (no en v1.8.1):** proveedor de pago real, tarifas reales de envío, inventario real, política de devoluciones, contacto real durante la compra, guías y rastreo; subir la base v1.4 a GitHub; dominio y búsqueda IMPI.

## v1.8 — carrito + checkout demo, con precios de referencia (2026-11-10)

Mauricio: "haz el carrito, ponle precio a los productos aunque no sea real todavía, solo para ver cómo funciona y el razonamiento — precio de mercado, piezas originales OEM, nada de AliExpress. Después el carrito del cliente y casi el botón de pagar; al picarle, que salgan los artículos y todo". Investigación, precios y decisiones: `~/workspace/impare/revision-v18.md`. Plan seguido: `~/workspace/impare/plan-pagos-envios.md` (pasos 1–2 de su orden de construcción).

### 1. Investigación (resumen; detalle en revision-v18.md)
- Shopify, Interact Studio, LogRocket, Luis Elias (análisis del checkout de Apple): el carrito registra la intención, el checkout la convierte; los costos inesperados son la razón #1 de abandono (~70% según Baymard), así que el envío y el total se muestran desde el carrito, no al final; checkout en pasos con ruta visible (Contacto > Envío > Pago > Confirmación); Apple quita la navegación durante el pago, explica por qué pide cada dato y deja comprar como invitado; varios métodos de pago, claros desde arriba.

### 2. Precios de referencia — mercado, OEM original, por confirmar
- Tipo de cambio: **$18.60 MXN/USD** (FIX Banxico $18.5983, DOF 10 Nov 2026).
- **Volante M Alcántara LCI — $21,500 MXN.** Rango US de pieza genuina OEM G80/G82/G87: $1,084–$1,160 USD (Turner Motorsport $1,083.99, part. 32307908499; AutoTecknic / IND $1,090.00, part. 32302462910; ECS Tuning $1,135.99, MSRP $1,160) → $20,160–$21,580 MXN. Se eligió el extremo alto, redondeado, por importación/logística a Monterrey y por la verificación de compatibilidad del retrofit G→F.
- **Consola central M Carbon — $9,900 MXN.** Pieza Take-Off (OEM original desmontada, no nueva de agencia). Take-off genuino: $369.99 USD (≈ $6,880 MXN, Pacific Motors, part. 51168094583); pieza suelta nueva OEM: $620–$750 USD (≈ $11,530–$13,950 MXN, go-parts). El kit completo genuino (€1,416 / $1,640 USD, PaddleShifterz / AutoTecknic) trae varias piezas y no es comparable con una sola. $9,900 queda entre take-off y nueva: pieza original verificada, con revisión de compatibilidad.
- Ambos precios aparecen en Collection y en su ficha, siempre con la etiqueta **"Precio de referencia — por confirmar"**. Solo las 2 piezas con fotografía llevan precio; nada sin foto entra a Collection ni al carrito. No son precio final ni promesa de venta.

### 3. Carrito (`cart.js` nuevo + `carrito.html` nueva)
- Icono "Carrito" con contador en la navegación de las 13 páginas (escritorio y menú móvil); el contador se actualiza al agregar y persiste entre páginas con `localStorage` (`impare-cart-v1`).
- "Agregar al carrito" en las tarjetas de Collection y en las fichas (volante, consola), con confirmación breve en el propio botón ("Agregado al carrito").
- Vista del carrito: foto, nombre, precio unitario, cantidad +/− (máx. 2 por pieza, son piezas únicas / take-off), quitar, subtotal, envío y total. Estado vacío con camino de vuelta a Collection.
- Envío por CP (demo): Monterrey / área metropolitana (CP 64000–67999) = entrega personal a acordar, $0; resto de México = $350 MXN estimado, paquetería por confirmar. Se calcula en el carrito y se recuerda para el checkout (`impare-ship-cp`).

### 4. Checkout demo (`checkout.html` nueva — casi el botón de pagar)
- Misma página, 3 pasos con ruta visible: **1 Tus artículos · 2 Tus datos y envío · 3 Pago**. Resumen (artículos, subtotal, envío, total) visible en los 3 pasos.
- Paso 2: nombre, teléfono, correo, ciudad, CP, calle y número (+ colonia opcional); el envío se recalcula al escribir el CP, con validación antes de avanzar.
- Paso 3: tarjeta o transferencia. **No se pide ni se guarda ningún dato de tarjeta** (no hay campos de tarjeta en la demo); cada método explica qué pasaría en la versión final. Aviso visible en todo el checkout: "Vista de demostración — no se cobra nada, no se envía ningún pago".
- Confirmar genera un número de pedido de demo (`IMP-AAAAMMDD-####`), muestra el checklist de `plan-pagos-envios.md` (pago confirmado → pieza verificada → empaque → guía → en camino → entregado) y vacía el carrito. Nada se cobra, nada se envía, ningún dato se guarda.

### 5. Qué se mantiene (reglas duras, sin regresiones)
- Paleta Obsidiana / Titanio / Marfil, tipografía Didone v1.7.1, intro de 2 s, enrutado en memoria v1.6.1 sin tocar (el carrito y el checkout son páginas propias del mismo sitio; `app.js` no se modificó).
- Sin Porsche, sin precio fijo de ATELIER, sin Ambient Lighting, sin 01/02/03/04 decorativos (los pasos 1/2/3 del checkout son funcionales, con nombre), sin flechas diagonales, sin "foto real", sin "Edgard", 2 piezas en Collection, G20 como "Estudio conceptual".

### QA v1.8 (2026-11-10, por script)
- 13 páginas + CSS/JS/robots.txt HTTP 200 en local; 0 enlaces internos rotos; 0 enlaces externos; 0 assets faltantes; un `<h1>` por página; `alt` en todas las imágenes; `node --check` OK en `app.js`, `liquid-glass.js` y `cart.js`.
- Cero cadenas prohibidas (Porsche, $250,000, Ambient Lighting, BimmerCode/BimmerLink/Carista, "Edgard", "foto real"/"generada").
- Lógica del carrito probada en Node con `localStorage` simulado: agregar ×2, límite de 2 por pieza, quitar uno, quitar línea, subtotal $21,500 + $9,900 = $31,400, envío CP 64000 = $0 y CP 01000 = $350, totales correctos, número de pedido con formato `IMP-20261110-####`.
- **Pendiente:** la vista previa `impare-v1-5-preview` no se pudo actualizar desde esta sesión (la herramienta `artifact.edit` no está disponible para este subagente; solo `restore`/`share`/`unshare`). El código fuente v1.8 está completo en `~/workspace/impare/v1.5/` y listo para aplicar a la vista previa con `artifact.edit`. Los clics en vivo en la vista previa (móvil y escritorio: agregar ambas piezas, cambiar cantidades, quitar una, checkout, formulario demo, pagar, confirmación + checklist, contador del carrito) quedan pendientes de esa aplicación. El render real a 320/390/768/1024/1440 y las métricas LCP/INP/CLS siguen sin poder medirse en este entorno.
- **Sigue pendiente (no en v1.8):** proveedor de pago real (Stripe / Mercado Pago / Conekta), tarifas reales de envío por peso/ciudad, inventario real por pieza, política de devoluciones escrita, contacto real durante la compra, guías y rastreo para el cliente.

## v1.7.1 — tipografía con voz propia, contraste de ATELIER medido, animación de vuelta (2026-11-10)

Mauricio: "el formato de las letras, hay algunas que no me gusta como se ve, muy genericas, y atelier tiene un fondo que hace que casi no se vea las letras, y ya no esta la animacion :(".

### 1. Tipografía — de genérica a editorial (sin fuentes externas)
- **Causa:** la pila era Iowan Old Style / Palatino / Georgia. En iOS cae a Palatino/Georgia y en Windows/Android directo a Georgia/Times: se ve como cualquier plantilla.
- **Arreglo:** pila de display Didone — Didot, Bodoni MT, Playfair Display, Iowan Old Style, Palatino, Georgia — sin descargas, sin Google Fonts, el sitio sigue autocontenido y rápido. En Apple se ve Didot (trazos gruesos/finos de alto contraste, inconfundible); en Windows, Bodoni MT. El cuerpo sigue siendo la sans del sistema, con tracking ajustado.
- **Oficio tipográfico, no solo otra fuente:** tracking de titulares -0.05em y línea 0.96, escala de display documentada, etiquetas eyebrow a 0.32em de tracking y peso 700, acento en itálica (el titular del hero ahora dice "El *carácter* se elige." con carácter en itálica Didone), wordmark IMPARE en Didot con 0.34em de tracking.
- **Escala de tipo (v1.7.1):** display h1 clamp(3.4rem, 8vw, 7.5rem)/0.96; h2 clamp(2.2rem, 4.4vw, 4.6rem)/1.02; h3 clamp(1.5rem, 2vw, 2.2rem)/1.12; cuerpo 16px/1.75, tracking -0.01em; eyebrow 0.68rem, 0.32em, 700; botones 0.72rem, 0.09em, 650. La misma escala en las 11 páginas.

### 2. Contraste de ATELIER — causa encontrada y medida (no adivinada)
- **Causa 1:** la etiqueta "Citas privadas · San Pedro" era Titanio 80% sobre Marfil = **3.12:1** (falla AA para texto pequeño). Era literalmente el texto que casi no se veía.
- **Causa 2:** el texto fino del formulario (".fine", "Prototipo: este formulario no envía…") usaba el gris claro de las secciones oscuras sobre Marfil = **2.95:1**, casi invisible. Además ".privacy-note" y ".form-response" no tenían ninguna regla CSS: el aviso de privacidad heredaba sin estilo y la respuesta de demostración nunca se mostraba aunque el JS añadiera ".show".
- **Arreglo:** etiquetas sobre Marfil ahora en bronce oscuro #534b43 = **7.4:1**; texto fino sobre Marfil en gris oscuro = **5.36:1**; ".privacy-note" y ".form-response" con estilo propio y ".form-response.show" visible. El enlace tranquilo de la banda Marfil de Inicio también pasaba de gris claro a Obsidiana.
- **Contraste medido (todos AA, 2026-11-10):** Marfil/Obsidiana 16.23:1; texto atenuado/Obsidiana 7.11:1; tenue/Obsidiana 5.51:1; Titanio/Obsidiana 7.56:1; Obsidiana/Marfil 16.23:1; bronce oscuro/Marfil 7.4:1; gris oscuro/Marfil 5.36:1; texto de botón Obsidiana/Titanio 7.56:1. El hero de ATELIER sigue siendo Marfil claro con texto Obsidiana: ninguna foto pelea con el texto.

### 3. Animación de ATELIER — de vuelta, sin atrapar a nadie
- **Causa:** la v1.7 eliminó la entrada fija de ATELIER y con ella toda la animación; quedó una página estática.
- **Arreglo:** entrada por etapas solo con CSS, sin overlay fijo y sin tocar pointer-events: el texto entra en cascada (0.05–0.44 s) y la foto se asienta con un leve zoom (1.03 → 1) en 1.1 s. La página es usable desde el primer cuadro; no hay nada que saltar ni nada que bloquee clics. Con prefers-reduced-motion la animación no existe. La intro del sitio de 2 s se mantiene intacta.

### QA v1.7.1 (2026-11-10, por script)
- 11 páginas + CSS/JS/robots.txt HTTP 200 en local; 0 enlaces internos rotos; 0 enlaces externos; 0 assets faltantes; un `<h1>` por página; `alt` en todas las imágenes; `node --check` OK en `app.js` y `liquid-glass.js`; cero cadenas prohibidas (Porsche, $250,000, Ambient Lighting, BimmerCode/BimmerLink/Carista, "Edgard", "foto real"/"generada").
- **Pendiente de la vista previa:** clics en vivo en móvil y escritorio confirmando que la animación de ATELIER se ve, no bloquea clics, y que la nueva tipografía (Didot/Bodoni) se renderiza en todas las páginas; el render real a 320/390/768/1024/1440 y las métricas LCP/INP/CLS siguen sin poder medirse en este entorno.

## v1.7 — rediseño centrado en la persona: "una casa, no un catálogo" (2026-11-10)

Mauricio, viendo la captura de ATELIER: "mmm solo esto, como que mmm? medio xd, parece que lo hizo un borracho jajaja". Su encargo: ver la página completa, investigar en internet qué quieren ver los clientes y los apasionados del automovilismo, entender a las personas, y hacer que abrir la página se sienta como estar en casa — intuitivo, rápido, sin perderse entre botones, fácil de entender — y sobre todo, una experiencia, no algo normal.

Investigación y auditoría completa: `~/workspace/impare/revision-v17.md` (fuentes: PledgeMC Automotive Growth Blueprint, Make Ready Auto, Fyresite, WDA Automotive, ThinkDMG, Cars.com Playbook cap. 4, CarThrottle, Vearah/BraBus).

### Lo que encontró la investigación
- El visitante llega preguntando: qué me dan, por qué cuesta lo que cuesta y qué pasa después. Si no se responde pronto, se va escéptico.
- El antes/después es el activo que más convierte, y debe ir al frente.
- Una visita, una tarea: encontrar el auto o el servicio y reservar el siguiente paso. Cada elemento debe apoyar esa meta, no competir con ella.
- Regla de 3 segundos: al entrar debe saber quién eres, qué ofreces y qué hacer ahora.
- Cada campo extra de un formulario reduce la conversión ~11%; los que convierten piden 3–4 campos.
- CTAs específicos ("qué recibo"), no genéricos ("Contáctanos").
- 60%+ del tráfico es móvil; 53% abandona si tarda más de 3 s.

### Auditoría brutal v1.6.2 (lo que estaba mal)
1. **ATELIER (P0):** DOS heroes seguidos con la misma foto y el título "ATELIER" dos veces; el texto peleaba con una foto ocupada (volante, luces, botones rojos); entrada fija de 4 s tapando todo, después de la intro del sitio de 2 s. Dos intros antes de leer una frase.
2. **Inicio:** 6 acciones compitiendo en una pantalla (2 botones de hero + 2 tarjetas split + 2 botones de retrofit). Las tarjetas split usaban fotos de producto fuera de Collection.
3. **Collection:** tres sistemas de navegación (selector de 4 pestañas + 3 enlaces por área + 3 selects de filtro) para mostrar 2 piezas.
4. **G20:** los accesorios escondidos tras 3 pestañas; 5 de 7 ítems decían "Fotografía pendiente".
5. **Fichas:** la misma incertidumbre repetida 4 veces ("Por confirmar" / "Por estudiar" / "Disponibilidad no confirmada") + 3 acordeones con lo mismo.
6. **Consulta:** una página que decía "Esta vista todavía no recibe consultas" con un hueco vacío de 36vh.
7. **General:** navegación repetida 3 veces por página; footer con lenguaje interno ("Studio v1.6.2 · Vista privada de prueba"); ningún camino claro.

### Qué cambió en v1.7
- **ATELIER reconstruido:** fuera la entrada fija y fuera la foto de fondo peleando con el texto. Hero claro en Marfil: texto a un lado, foto de cabina enmarcada al otro, con aire. Un solo CTA principal por pantalla ("Empezar la conversación"). Formulario de 7 campos → 5 (nombre, teléfono, tu BMW, correo opcional, idea; el presupuesto va dentro de la idea, si quieren). Aviso de privacidad corto, envío demo.
- **Inicio, un camino:** hero con un solo CTA principal ("Ver los autos") y un enlace tranquilo ("Ver las piezas"). Fuera las tarjetas split. La banda de retrofit ahora MUESTRA el antes/después con las dos fotos, no solo texto. Banda ATELIER en Marfil con un solo CTA. Camino: Inicio → Proyectos → Collection → ATELIER.
- **Collection simplificada:** fuera selector de zonas, fuera enlaces por área, fuera filtros. Dos piezas, una línea honesta, un CTA a ATELIER.
- **G20, todo visible:** fuera las pestañas; lista única por zonas (Exterior / Interior / Escapes), todo de un vistazo. Lo pendiente se dice una sola vez al final, en voz baja.
- **Fichas:** fuera los 3 acordeones y la línea duplicada de "por confirmar"; un solo CTA principal a ATELIER (con la pieza ya puesta en la idea vía `?pieza=`), y enlace tranquilo de vuelta.
- **Consulta:** deja de ser un callejón: nombra la pieza, dice qué sigue en 3 líneas y lleva a ATELIER con la pieza prellenada en el campo de la idea.
- **Footer:** fuera el "Studio v1.6.2 · Vista privada de prueba"; ahora "Citas privadas · San Pedro".
- **Limpieza:** eliminado todo el CSS/JS muerto de la entrada de ATELIER y del selector de zonas.
- **Se mantiene:** paleta Obsidiana/Titanio/Marfil, hero M4 rojo, antes/después X6, intro de 2 s, sistema de imagen, enrutado en memoria v1.6.1 (no se tocó), todas las reglas duras (sin IA, sin Porsche, sin $250,000, sin Ambient Lighting, sin 01/02/03/04, sin flechas diagonales, sin "foto real", sin "Edgard", 2 piezas en Collection, G20 como "Estudio conceptual", presupuesto libre, demo).

### QA v1.7 (2026-11-10, por script)
- 11 páginas HTTP 200 en local; 0 enlaces internos rotos; 0 enlaces externos; 0 assets faltantes; un `<h1>` por página; `alt` en todas las imágenes; `node --check` OK en `app.js` y `liquid-glass.js`.
- Cero cadenas prohibidas: Porsche, $250,000, Ambient Lighting, BimmerCode/BimmerLink/Carista, "Edgard", "foto real"/"generada", "Fotografía pendiente", "Studio v1", "atelier-entry", "zone-tab".
- Botones principales por página: Inicio 3 (uno por pantalla: hero, antes/después, ATELIER), ATELIER 2 (CTA + enviar), Collection 2, fichas 1, G20 1, consulta 1, Proyectos 0 (las tarjetas son el camino). Tamaño total 3.8 MB.
- **Pendiente de la vista previa:** clics en vivo en móvil y escritorio (las 5 secciones, ambas G20 y sus listas, ATELIER y su formulario de 5 campos con prellenado `?pieza=`, galería del volante, consulta) y confirmación visual de que el nuevo hero de ATELIER se lee limpio y no tapa nada. El render real a 320/390/768/1024/1440 y las métricas LCP/INP/CLS siguen sin poder medirse en este entorno.

## v1.6.2 — fotos de producto en su lugar, G20 rojo y blanco, ATELIER 1:1, intro a 2 s (2026-11-10)

Mauricio pidió: las fotos de producto solo en Collection; en Proyectos los dos
BMW 330i G20 (rojo y blanco) con una interfaz para ver todo lo hecho al auto;
la entrada de ATELIER estaba pixelada y debía ser más bonita y coherente, con un
acercamiento 1:1; y la intro de 3.5 s era larga, bajarla a 2 s.

### 1. Fotos de producto solo donde pertenecen
- **Inicio:** se quitó la sección de antes/después con las fotos de cabina del
  X6. Quedó solo una banda de texto («El volante G, en una cabina F.») con
  botones a la página del retrofit y a Proyectos. El hero sigue siendo el BMW
  M4 completo, no un producto.
- **La Firma:** se quitó la foto del volante en cabina; la página ahora es solo
  texto (principios con evidencia), sin fotografía de producto.
- **Proyectos (vista general):** ya no hay foto de cabina/volante. Las tarjetas
  muestran los dos G20 completos; el retrofit X6 quedó como tarjeta
  tipográfica («Antes · Después / Volante G en cabina F»).
- **ATELIER:** fuera la foto del volante de la entrada y del fondo del hero.
- Las fotos de producto quedan solo en Collection, en las fichas de volante y
  consola, en la página del retrofit X6 y en consulta (donde nombran la pieza),
  más dos miniaturas en las páginas G20 que enlazan a esas fichas.

### 2. Proyectos: dos BMW 330i G20, rojo y blanco
- Fotos de referencia, de licencia libre, descargadas de Pexels y verificadas
  visualmente, una por una:
  - **Rojo:** BMW M340i G20 rojo (Shivam Maurya, Pexels 7051333, 5920×4000).
    La placa delantera visible se difuminó (tratamiento estándar de
    privacidad); no queda ningún carácter legible. No se encontró ningún G20
    rojo de licencia libre sin placa visible; se documenta aquí en lugar de
    esconderlo.
  - **Blanco:** BMW Serie 3 G20 LCI blanco (Kostiantyn Zavhorodnii, Pexels
    34453317, 6240×4160), sin placa delantera visible. Segunda vista trasera
    del mismo auto (Pexels 34453321), con la placa trasera difuminada.
  - Rechazadas: E30 rojo clásico con placa (Pexels 790176, generación
    equivocada), BMW blanco F30 (Pexels 19892485, generación anterior, no G20)
    y BMW Serie 4 Gran Coupé blanco (Pexels 28284077, no es Serie 3).
  - Archivos: `assets/g20-rojo.webp`, `g20-blanco.webp`,
    `g20-blanco-trasera.webp` (1920 px + variantes 640/900/1280).
- Páginas nuevas `proyecto-g20-rojo.html` y `proyecto-g20-blanco.html`, con
  interfaz de accesorios por zonas (Exterior / Interior / Escapes, pestañas
  con teclado, mismo mecanismo que el selector de Collection): fascia estilo
  M2 Competition, rines, spoiler, volante M Competition de carbono (enlace a
  su ficha), consola M3 (enlace a su ficha), asientos M3 y escapes. Donde no
  hay fotografía de la pieza, se dice «Fotografía pendiente»; nunca se rellenó
  con IA ni con foto inventada.
- **Etiqueta honesta en ambas páginas y en la vista general: «Estudio
  conceptual».** Los dos G20 son los autos de demostración de los fundadores;
  lo que se muestra es la dirección del proyecto, no un trabajo terminado para
  un cliente. Las fotos de los autos son de referencia y se sustituyen por las
  del auto en cuanto estén disponibles.

### 3. ATELIER: entrada nítida y acercamiento 1:1
- **Causa del pixelado:** la entrada usaba `wheel-angle.webp` (764×1280,
  vertical) estirada a pantalla completa con `object-fit: cover`.
- **Arreglo:** nueva foto de cabina de BMW Serie 3 G20 con tablero digital
  (Kostiantyn Zavhorodnii, Pexels 34453314, 6240×4160), servida en 1920 px con
  variantes responsivas 640/900/1280 y `srcset` correcto. La misma foto
  sustituye el fondo del hero de ATELIER (antes `wheel-cabin.webp`).
- **Copy 1:1:** la entrada dice «Una conversación privada»; el hero invita a
  tomarse el tiempo y contar la idea «como se la contarías a alguien que
  entiende de autos», sin prisa, sin compromiso, sin precio fijo. Los pasos
  recalcan que la idea se lee con calma y se revisa en persona en San Pedro.
  Presupuesto en texto libre, aviso de privacidad y envío de demostración se
  mantienen.

### 4. Intro: 2 segundos
- Temporizador en `app.js` 3500 → 2000 ms y barra de progreso en CSS
  3.5 s → 2 s (la animación de letras, hasta 1.85 s, cabe dentro de los 2 s).
  Sigue siendo saltable (Entrar / Escape), una vez por sesión, y no aparece
  con `prefers-reduced-motion`.

### Estructura v1.6.2 (11 páginas HTML)
`index.html`, `collection.html`, `volante.html`, `consola.html`, `consulta.html`,
`proyectos.html`, `proyecto-retrofit-x6.html`, `proyecto-g20-rojo.html`,
`proyecto-g20-blanco.html`, `atelier.html`, `firma.html` + `styles.css`,
`media.css`, `app.js`, `liquid-glass.js`, `assets/` (12 fotos + 33 variantes
responsivas), `robots.txt`.

### QA v1.6.2 (2026-11-10, por script)
- 11 páginas HTTP 200 en local, más styles.css, media.css, app.js,
  liquid-glass.js y robots.txt; los 49 archivos de imagen sirven 200; 0
  enlaces internos rotos; 0 enlaces externos; un `<h1>` por página; todas las
  imágenes con `alt`; 0 desajustes de dimensiones declaradas (se corrigieron
  dos miniaturas en las páginas G20: 384×643 y 384×484); `node --check` OK en
  `app.js` y `liquid-glass.js`; 0 archivos huérfanos, 0 faltantes.
- Cero cadenas prohibidas en HTML/CSS/JS: Porsche, `$250,000`, Ambient
  Lighting, BimmerCode/BimmerLink/Carista, «Edgard», «foto real» / «generada».
- Intro: 2000 ms en JS y 2 s en CSS (coherentes).
- Fotos de producto verificadas por grep: solo en Collection, volante,
  consola, retrofit X6, consulta y miniaturas de las páginas G20.
- **Pendiente de la vista previa (probe del builder):** clics en vivo en
  móvil y escritorio — las 5 secciones, las dos páginas G20 y sus pestañas de
  accesorios, la entrada de ATELIER y su formulario, el selector de
  Collection, la galería y consulta; nitidez de la entrada de ATELIER a ancho
  de escritorio; intro de 2 s; y que el enrutado en memoria de la v1.6.1 no
  haya regresado (ningún botón debe llevar a Inicio salvo Inicio).
- **Discrepancia heredada de v1.6.1, sin resolver:** el hero de la vista
  previa es un M4 negro al atardecer; el del código fuente, un M4 rojo en
  carretera mojada. Hay que alinear uno con el otro antes de publicar.

## v1.6.1 — correcciones de Mauricio con capturas (2026-11-10)

Mauricio vio la vista previa v1.6 y reportó 3 problemas. Los 3 se corrigieron en
el código fuente (`~/workspace/impare/v1.5/`) y en la vista previa
`impare-v1-5-preview`.

### 1. Fuera toda la defensa de "foto real"
- Se eliminó por completo la sección de Inicio "CÓMO SE HIZO ESTA PÁGINA /
  Todo lo que ves es real. Cada fotografía de este sitio es una fotografía
  real…". En su lugar quedó solo el antes/después, con el título "El volante
  G, en una cabina F." y sin ninguna frase sobre autenticidad.
- Se eliminaron TODAS las etiquetas "Fotografía real" / "foto real" del sitio:
  hero, tarjetas de Collection, galerías, pie de fotos, meta descriptions y
  textos. Verificado con grep: cero ocurrencias de "real", "realidad" o
  "generada" en ningún `.html`, `.css` ni `.js` del sitio. Una página
  profesional no dice que sus fotos son reales: simplemente las muestra.

### 2. Hero nuevo: un BMW, no el volante
- El hero de Inicio ya no es el volante M. Ahora es un BMW M4 rojo, vista
  frontal completa, en carretera mojada — foto de Erik Mclean en Pexels
  (foto 9846158, 5136×3424, licencia libre), descargada y verificada
  visualmente: nítida, auto completo, sin placa delantera visible.
- Se descartó la otra candidata, un M4 blanco trasero (Pexels 16555016),
  porque su placa trasera dice "ZENTURNI".
- Archivos nuevos: `assets/hero-bmw.webp` (1920×1280) + variantes
  responsivas 640/900/1280. El titular "El carácter se elige." y la paleta
  Obsidiana / Titanio / Marfil no cambian. Las fotos del volante quedan solo
  en la ficha de Collection y en el proyecto del retrofit X6, donde pertenecen.

### 3. Botones que no funcionaban en la vista previa
- Diagnóstico: se lanzó `artifact.inspect` con reparación autorizada sobre
  `impare-v1-5-preview` (el reporte del inspector llega por separado). La
  hipótesis principal: la intro fija a pantalla completa (`z-index: 90`) o un
  error de JS en la conversión multipágina → rutas hash dejaba la intro
  cubriendo toda la vista y bloqueando todos los clics, o las rutas hash no
  resolvían. En el código fuente no hay error: `node --check` pasa en
  `app.js` y `liquid-glass.js`, y la intro se retira a los 3.5 s o con
  "Entrar"/Escape. La corrección definitiva en la vista previa es la del
  inspector; después se aplica el resto de la v1.6.1 con `artifact.edit`.
- Resultado de la inspección (2026-11-10, verificado en vivo por el probe
  del inspector): causa raíz doble — (1) la intro interceptaba todos los
  clics mientras estaba presente (solo se quitaba con temporizador JS) y
  (2) la navegación dependía solo del evento `hashchange`, que en el webview
  incrustado puede no dispararse; además el panel del menú móvil colapsaba
  a 17 px de ancho y quedaba tapado. Arreglos: intro con
  `pointer-events: none` (solo el botón Entrar recibe clics) y ocultado
  automático por CSS a los 3.7 s aunque falle el JS; clic delegado que
  intercepta enlaces internos, hace `pushState` y llama al render
  directamente; menú móvil en `position: fixed` a ancho completo.
- QA de botones (fuente, por script): 9 páginas HTTP 200, 0 enlaces internos
  rotos, 1 `<h1>` por página, `alt` en todas las imágenes, 0 cadenas
  prohibidas. La prueba de clic en vivo en la vista previa (escritorio y
  móvil) queda pendiente del resultado de la inspección.
- QA en vivo de la vista previa (probe del inspector, 2026-11-10): clic en
  Explorar Collection → Collection; Proyectos → tarjeta X6 → proyecto →
  volante; miniatura 2 de la galería cambió la foto; Ver consulta de pieza
  → consulta; Conocer Atelier → entrada ATELIER; formulario llenado y
  enviado mostró la respuesta de demostración; pestaña Rines mostró su
  panel; filtro Generación = BMW G actualizó el conteo (2 piezas); menú
  móvil abierto con enlaces de 290 px sin oclusión y La Firma navegó y
  cerró el menú. Auditoría automática: pass, sin errores de consola, sin
  imágenes rotas, sin desborde móvil. Solo quedan las etiquetas aria
  "Mostrar fotografía N" de la galería (no son texto visible).
- ⚠️ Discrepancia por resolver: el hero de la vista previa NO es el mismo
  que el del código fuente. El inspector puso un BMW M4 negro de frente, al
  atardecer, sin placa (Pexels, 1200 px, verificado en captura de
  escritorio). El código fuente tiene el M4 rojo frontal de Erik Mclean
  (Pexels 9846158, 5136×3424). Ambos son BMW reales sin placa visible, pero
  hay que alinear uno con el otro antes de publicar: o se copia el M4 negro
  a la fuente, o se cambia la vista previa al M4 rojo.

## v1.6 — lo que pidió Mauricio después de ver la v1.5 (2026-11-10)

Mauricio quedó impresionado con la v1.5 (calidad, multipágina, fotos, showroom) y
pidió llevarla al siguiente nivel. Esto es lo que cambió en v1.6, sobre la misma
base, sin tocar la v1.4 ni el repo.

### 1. Intro rediseñada: letras, no foto
- La intro ya no muestra el volante ni ningún auto como elemento principal.
  Fondo solo en la paleta aprobada (Obsidiana, con un halo tenue de Titanio) y
  **«IMPARE» animado letra por letra**, con «Automotive · Monterrey» entrando
  después y la barra de progreso de Titanio. Tranqui, no estridente.
- Sigue siendo de 3.5 s, una vez por sesión, con botón «Entrar» y Escape para
  saltarla, y no aparece con `prefers-reduced-motion`.

### 2. Collection recortada a lo que tiene foto real
- **Eliminadas, por ahora: rines, lip, difusor, asiento y multirradio**, con sus
  páginas de detalle (`rines.html`, `lip.html`, `difusor.html`, `asiento.html`,
  `multirradio.html`) y sus fotos de referencia. Vuelven cuando Edgard tenga
  fotografía real de cada pieza; no se rellenaron con IA ni con stock.
- Collection ahora tiene **2 piezas: Volante M Alcántara LCI y Consola central
  M Carbon**. Contador, filtros y enlaces actualizados (el filtro de área ya
  solo ofrece Interior; el de Retrofit sigue aplicando al volante).
- `consulta.html` solo nombra volante y consola.

### 3. Sin atribuciones a Edgard en la página
- Eliminados todos los «fotografía de Edgard», «foto de Edgard», «fotografiado
  por Edgard» y créditos similares de alt, pies de foto, descripciones y
  metadatos. La página es profesional: las fotos son simplemente el trabajo,
  sin decir quién las tomó. (Los fundadores solo aparecen donde el contexto
  aprobado lo requiere; La Firma no llevaba créditos de foto y no se le añadió
  ninguno.)

### 4. ATELIER: entrada de showroom
- La entrada de ATELIER ahora tiene animación de llegada: la foto real del
  volante BMW se asienta despacio, el velo se disuelve y el título entra por
  partes. Sigue siendo foto real de BMW (nunca Porsche), de 4 s y saltable.
- Se mantienen los 3 pasos de la experiencia y el formulario de presupuesto en
  texto libre, con aviso de privacidad y envío de demostración.

### 5. Selector de piezas (configurador, alcance honesto)
- Nuevo **selector por zonas en Collection: Interior, Rines, Fascia y
  Cajuela**, con pestañas accesibles (teclado, flechas, Home/End).
- Interior muestra las dos piezas reales (Volante, Consola) con enlace a su
  ficha. Rines, Fascia y Cajuela muestran «Próximamente — fotografía real
  pendiente» y **no llevan a ninguna pieza inventada**.
- **No hay modelo 3D real disponible, así que no se finge uno.** El selector
  es una guía visual 2D sobre fotografías reales, y la página lo dice
  explícitamente. Un verdadero modelo 3D necesita archivos 3D reales de
  Edgard, en una versión futura.

### Estructura v1.6 (9 páginas HTML)
`index.html`, `collection.html`, `volante.html`, `consola.html`, `consulta.html`,
`proyectos.html`, `proyecto-retrofit-x6.html`, `atelier.html`, `firma.html` +
`styles.css`, `media.css`, `app.js`, `liquid-glass.js`, `assets/` (8 fotos
reales + 21 variantes responsivas), `robots.txt`. Tamaño total: 1.8 MB.

### QA v1.6 (2026-11-10, por script)
- 9 páginas, todas HTTP 200 en local; 0 enlaces internos rotos (incluidas las
  URLs con `?pieza=` y `?area=`); 0 enlaces externos; un `<h1>` por página;
  todas las imágenes con `alt`; 0 desajustes de dimensiones declaradas.
- Cero cadenas prohibidas en HTML/CSS/JS: Porsche, `$250,000`, Ambient
  Lighting, BimmerCode/BimmerLink/Carista, «Edgard» en cualquier crédito de
  foto, y referencias a las páginas/fotos eliminadas (rines, lip, difusor,
  asiento, multirradio).
- CSS: solo los 3 hex aprobados (`#101215`, `#B7A187`, `#F2EEE8`).
  `node --check` OK en `app.js` y `liquid-glass.js`.
- Los 29 archivos de imagen en disco están referenciados; no quedan huérfanos.
- **NO verificado en vivo (sin navegador headless en este entorno):** render
  real a 320/390/768/1024/1440, desbordamiento cero, aspecto visual de la
  intro de letras y de la entrada de ATELIER, y métricas LCP/INP/CLS. Hace
  falta una revisión visual en navegador real antes de publicar.

### Pendiente (actualizado para v1.6)
1. Fotos reales de rines, fascia, cajuela, lip, difusor, asiento y multirradio
   para devolver esas piezas a Collection.
2. Foto real de los G20 rojo y blanco, o dejar Proyectos solo con estudios reales.
3. Método de contacto real y qué hace el formulario de ATELIER cuando deje de
   ser demo.
4. Dominio `impareautomotive.com` ($12.08/año, libre) y búsqueda oficial IMPI.
5. Terminar la subida de la base v1.4 a GitHub (assets binarios por web UI);
   después, cuando los fundadores aprueben v1.6, subir esta versión.
6. Revisión visual en navegador real antes de cualquier publicación.
7. Modelo 3D real del automóvil (archivos 3D de Edgard) para un configurador
   3D de verdad, en una versión futura.


## ⚠️ Orden de subida (instrucción del fundador)

La base v1.4 va a GitHub PRIMERO. Estado de v1.4 en el repo `Zamora344/IMPARE-automotive`:
archivos de texto ya publicados (commit `0d000807`); los assets binarios (fotos WebP +
video) aún necesitan la subida por la interfaz web de GitHub. **v1.5 no sustituye a
v1.4 hasta que esa base esté completa.** Esta carpeta local es el trabajo sobre esa
base, pendiente de revisión de los fundadores.

## Qué cambió vs v1.4

### Identidad y acabado (el "nuevo look")
- Paleta única y consolidada: Obsidiana `#101215`, Titanio cálido `#B7A187`,
  Marfil `#F2EEE8`. Todo lo demás es `color-mix()` de esos tres tokens.
  Los ~90 valores hex sueltos de v1.4 y las clases muertas de v1.3 están fuera.
- CSS reescrito en un solo sistema coherente: `styles.css` (19.8 KB) + `media.css`
  (3.7 KB). Se acabaron las 3 capas en conflicto.
- La página ya no es toda negra: la banda dividida (Collection / ATELIER) y la
  sección de reserva son de Marfil con tinta Obsidiana.
- Tipografía editorial con pila de sistema (Iowan Old Style / Palatino / Georgia),
  sin fuentes externas, sin librerías externas.
- Liquid Glass solo en la navegación flotante (`liquid-glass.js`, MIT), con
  fallback de blur y sin glass cuando hay `prefers-reduced-transparency`.

### Fotos reales — cero imágenes generadas
- **Eliminadas todas las fotos sospechosas de ser generadas o renders:**
  `g20-white`, `g20-red-concept` (parilla deformada), `front`, `rim-dark`,
  `seat`, `wheel-parts`, `wheel-concept`, `hero`, `rear`, `atelier-poster` y el
  vídeo `atelier-intro.mp4` (Porsche). También se eliminó el duplicado
  `diffuser.webp` / `exhaust.webp` (byte-idénticos) y con él el producto
  **Escape estilo M Performance** — Collection pasa de 8 a 7 piezas.
- **Solo fotos reales en v1.5 (10 archivos, 2.4 MB con variantes):**
  - De Edgard (Drive + v1.4): volante M Alcántara (ángulo, frontal, lateral,
    en cabina), consola M Carbon (2 fotos), par antes/después del retrofit
    G→F en X6.
  - De licencia libre (Pexels, verificadas por descarga directa): rin BMW
    oscuro (`rines.webp`, foto 9624578) y asiento BMW M2 (`asiento.webp`,
    foto 9182354). Se usan como **foto real de referencia** y así se dice en
    la página — no son la pieza concreta.
- Donde no hay foto real (lip frontal, difusor, rines multirradio) hay un
  marco limpio que dice **«Fotografía real pendiente»** — no se rellenó con
  nada generado. Esos tres huecos están listados abajo como pendientes.
- Proyectos: los dos G20 (rojo y blanco) eran imágenes generadas y se
  retiraron, junto con `proyecto-rojo.html` y `proyecto-blanco.html`. El único
  proyecto ahora es real: **Volante G en cabina F · X6** (`proyecto-retrofit-x6.html`),
  con el par antes/después de Edgard.

### P0 de la revisión v1.4 — todos cerrados
1. **Duplicado difusor/escape:** escape eliminado; difusor queda como referencia
   con foto pendiente.
2. **Porsche en ATELIER:** fuera todo el material Porsche (póster, fondo, vídeo).
   La entrada es ahora una foto real del volante M de Edgard.
3. **6 tarjetas sin destino:** las 5 piezas restantes tienen su propia página de
   detalle (`rines.html`, `lip.html`, `difusor.html`, `asiento.html`,
   `multirradio.html`) y `consulta.html` ahora lee `?pieza=` y nombra la pieza.
4. **G20 rojo borroso:** eliminado; Proyectos solo muestra trabajo real.
5. **Antes/después G→F:** implementado en Inicio y en su propia página de proyecto.
6. **CSS consolidado:** un solo sistema de tokens (ver arriba).

### Intro de 3–4 segundos (nuevo, pedido del fundador)
- Al abrir el sitio aparece una intro IMPARE a pantalla completa con foto real
  del volante, de **3.5 s**, con barra de progreso y botón **Entrar**.
  Se muestra **una sola vez por sesión** (`sessionStorage`); Escape también la
  cierra. Con `prefers-reduced-motion` no aparece.
- La entrada de ATELIER se mantiene como intro fotográfica de **4 s**
  (antes vídeo de 5 s), también saltable.

### ATELIER como experiencia (nuevo, pedido del fundador)
- Entrada a pantalla completa con fotografía real BMW + título ATELIER.
- Hero a pantalla completa con foto real de cabina BMW.
- Nueva sección **La experiencia** en tres pasos: comparte tu idea →
  revisión en persona en la oficina de San Pedro → un proyecto a tu medida.
- Formulario: presupuesto ahora es **texto libre** («tú dices desde dónde
  partes») — se eliminaron los rangos `$20k–$250k+` como precios. Sin precio
  fijo de $250,000 en ningún sitio. Sin backend; envío de demostración.
- **Aviso de privacidad añadido** al formulario (los datos solo se usarían
  para responder la solicitud; en esta vista no se envía ni guarda nada).

### Otras correcciones
- Todas las páginas dicen «Studio v1.5 · Vista privada de prueba».
- Footer con las 5 secciones en todas las páginas.
- La Firma ahora muestra los principios con evidencia (Originalidad, Precisión,
  Individualidad) en lugar de solo enunciarlos.
- Nueva sección en Inicio: «Todo lo que ves es real» — explica la política de
  fotografía y enlaza al antes/después.
- Sin numeraciones decorativas, sin flechas diagonales, sin «Ambient Lighting»,
  sin frases vacías («redefinimos el lujo», «sin límites»).

## Qué se mantuvo de v1.4
- Arquitectura: exactamente 5 secciones (INICIO, COLLECTION, PROYECTOS, ATELIER,
  LA FIRMA), multipage, navegación por página propia.
- Sistema de imagen que funcionaba: fotos de producto en `object-fit: contain`
  dentro de marcos fijos, `cover` solo para fotografía editorial, `srcset`
  responsivo, sin estirar ni recortar.
- Galería del volante (4 fotos reales, navegación con flechas/teclado),
  filtros de Collection (área / generación / tipo, con URL), menú móvil,
  `robots.txt` con `Disallow: /` (vista privada, `noindex`).
- Copy honesto: compatibilidad caso por caso, sin prometer botones M1/M2 por
  defecto, sin inventario, sin testimonios, sin precios definitivos, sin
  enlaces a proveedores ni detalles internos de implementación.
- `noindex,nofollow` en todas las páginas.

## Estructura entregada (14 páginas HTML)
`index.html`, `collection.html`, `volante.html`, `consola.html`, `rines.html`,
`lip.html`, `difusor.html`, `asiento.html`, `multirradio.html`, `consulta.html`,
`proyectos.html`, `proyecto-retrofit-x6.html`, `atelier.html`, `firma.html` +
`styles.css`, `media.css`, `app.js`, `liquid-glass.js`, `assets/` (10 fotos
reales + 26 variantes responsivas), `robots.txt`. Tamaño total: 2.5 MB.

## QA — auditoría completa (2026-11-10, antes de entregar)

**Verificado por script (0 fallos):**
- Las 14 páginas sirven HTTP 200; los 10 archivos de imagen y las 26 variantes
  responsivas sirven 200; ningún enlace interno roto; ningún enlace externo.
- Un solo `<h1>` por página; todas las imágenes tienen `alt`; ningún `<img>`
  con dimensiones declaradas distintas a las reales (21 imágenes, 0 desajustes —
  nada deformado).
- Cero cadenas prohibidas en HTML/CSS/JS: Porsche, BimmerCode/BimmerLink/Carista,
  `$250,000`, rangos de precio, «Ambient Lighting», frases vacías, referencias a
  los archivos eliminados (g20, hero, rear, front, rim-dark, seat, wheel-parts,
  wheel-concept, diffuser, exhaust, atelier-poster, atelier-intro).
- CSS: solo los 3 hex aprobados (`#101215`, `#B7A187`, `#F2EEE8`); sin
  `@import`, sin URLs externas, sin fuentes externas. `node --check` OK en
  `app.js` y `liquid-glass.js`.
- Contraste WCAG AA: Marfil/Obsidiana 16.23:1, Titanio/Obsidiana 7.56:1,
  texto tenue/Obsidiana 5.51:1 (se subió de 4.49 a 5.51 durante la auditoría),
  Obsidiana/Marfil 16.23:1, texto del botón sólido Obsidiana/Titanio 7.56:1.
- Objetivos táctiles: navegación 44 px, botones 48–50 px, campos 48–49 px,
  miniaturas de galería 64–85 px, enlaces de pie 44 px.
- Intro: 3.5 s en JS y barra CSS de 3.5 s (coherentes); entrada ATELIER 4 s.
  Formulario ATELIER probado (demo submit muestra el aviso); filtros de
  Collection y galería de fotos revisados en código; `consulta.html?pieza=`
  nombra la pieza en 7 valores.
- Peso: Inicio ≈ 190 KB en primera carga (HTML 5.7 KB + CSS 23.5 KB + JS
  16 KB + fotos responsivas ~146 KB). Sin vídeo pesado (el de 317 KB salió).

**NO se pudo verificar (sin navegador en este entorno — no se oculta):**
- Render real a 320 / 390 / 768 / 1024 / 1440 px, desbordamiento horizontal
  cero y aspecto visual: comprobado solo a nivel estático (rejillas con
  `minmax(0,1fr)`, `shell` con `calc(100% - clamp(...))`, sin anchos `100vw`
  ni fijos mayores que la ventana). **Hace falta una revisión visual en
  navegador real antes de publicar.**
- Métricas reales LCP / INP / CLS: no medibles sin navegador. Por peso y por
  no tener fuentes externas ni JS pesado, LCP < 2.5 s es plausible pero no
  medido.
- El efecto de refracción Liquid Glass solo existe en Chromium; en Safari y
  Firefox se ve el fallback de blur (diseñado para ello).

## Pendiente — decisiones de los fundadores
1. **Fotos reales que faltan (3 huecos con marco «pendiente»):** lip frontal,
   difusor trasero y rines multirradio. En cuanto Edgard tenga foto real de
   cada pieza, sustituye el marco.
2. **Foto real de los G20 rojo y blanco** para devolverlos a Proyectos, o
   dejar Proyectos solo con estudios reales.
3. **Método de contacto real** (WhatsApp / teléfono / correo) y qué hace el
   formulario de ATELIER cuando deje de ser demo.
4. **Dominio:** comprar `impareautomotive.com` ($12.08/año, libre) y publicar
   ahí, o seguir en Sites privado. Comprar el dominio no registra la marca.
5. **Marca IMPARE:** sigue pendiente la búsqueda oficial en IMPI (MARCia) para
   IMPARE y Zamcarlist; el nombre es provisional.
6. **Subida a GitHub:** primero terminar la base v1.4 (assets binarios por web
   UI); después, cuando los fundadores aprueben v1.5, subir esta versión.
7. **Revisión visual en navegador real** (ver «NO se pudo verificar» arriba)
   antes de cualquier publicación.
