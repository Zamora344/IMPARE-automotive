/* IMPARE v5.0 — app.js. Rediseño integral: sin intro obligatoria, sin
   titular cinético, sin buscador compacto en Inicio.
   Se conservan, sin cambios de lógica: veredictos del Finder v4.0,
   slider antes/después, lightbox, transiciones, menú móvil, liquid glass.
   Sin librerías externas. */
(function () {
  const t = k => (window.IMPARE_I18N ? window.IMPARE_I18N.t(k) : k);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* V5.1.2 D6: la cabecera ya no lleva liquid glass. El cristal
     (backdrop-filter en línea, blur 8px o escarchado 14px) + fondo
     semitransparente dejaba ver el contenido al bajar. La cabecera es
     ahora Marfil sólido en styles.css; liquid-glass.js se conserva
     como utilidad, sin uso en la cabecera. */

  /* ---- Menú móvil: Escape cierra el <details> ---- */
  const menu = document.querySelector('.menu');
  if (menu) menu.addEventListener('keydown', e => { if (e.key === 'Escape') { menu.open = false; menu.querySelector('summary').focus(); } });

  /* ---- v5.1: CTA flotante contextual. v5.1.2 D3: la píldora NO debe
     cubrir nunca texto. Origen real, verificado por grep:
     - En las 4 fichas NO hay píldora en el HTML de v5.1 (grep: solo
       404, aviso-privacidad, finder, firma, index, proyecto-x5-x6 y
       términos la tienen) y app.js nunca crea una (solo crea
       .scroll-progress, .to-top y el overlay del menú). En v5.0 las
       fichas SÍ la tenían: lo que vio el teléfono en ficha solo puede
       ser una página en caché anterior a A1, o la píldora del Finder.
     - En el Finder SÍ hay píldora en el markup, y el observador no
       vigilaba las tarjetas de resultado (.result-row / .result-tag)
       ni los pasos del buscador: al bajar, la píldora aparecía sobre
       el distintivo «REQUIERE REVISIÓN» y sobre el texto del resumen.
     Fix en 3 capas: (1) en móvil la píldora se elimina del DOM en
     fichas y Finder (como ya se hacía en ATELIER); (2) media.css
     ≤768px la oculta con display:none en esas páginas por si llega
     JS en caché; (3) en el resto de páginas el observador vigila
     además distintivos, tarjetas de
     resultado del Finder, pasos del buscador y notas, así que la
     píldora se esconde mientras cualquiera de esos textos se ve. ---- */
  const stickyCta = document.querySelector('.sticky-cta');
  if (stickyCta) {
    const pageId = document.documentElement.getAttribute('data-page') || '';
    const noPillOnMobile = pageId === 'finder' || pageId.indexOf('volante-') === 0;
    if (document.documentElement.getAttribute('data-page') === 'atelier' ||
        (noPillOnMobile && window.matchMedia('(max-width: 768px)').matches)) {
      stickyCta.remove();
    } else {
      /* Contenido que la píldora no debe cubrir nunca: CTAs, tarjetas,
         precios (las clases .wheel-price-* no se llaman .price), figuras,
         galerías antes/después, campos de formulario, el resumen
         «Qué incluye» de las fichas y las tarjetas y distintivos del
         resultado del Finder. */
      const mainCtas = [...document.querySelectorAll('main .button, main .wheel-card, main .project-card, main figure, main .price, main .wheel-price-card, main .wheel-price-first, main .wheel-price-now, main .wheel-price-block, main .ba-pair, main .field, main .result-row, main .result-tag, main .finder-step, main .finder-opt, main #finder-result, main .fine-print, main .verify-note, main .avail, main .wheel-data')];
      const footerEl = document.querySelector('.footer');
      const visibleCtas = new Set();
      let footerVisible = false, pastTop = false;
      const updateSticky = () => {
        const show = pastTop && visibleCtas.size === 0 && !footerVisible;
        stickyCta.classList.toggle('show', show);
        document.body.classList.toggle('has-sticky', show);
      };
      const onScrollSticky = () => { pastTop = window.scrollY > 400; updateSticky(); };
      window.addEventListener('scroll', onScrollSticky, { passive: true });
      onScrollSticky();
      if ('IntersectionObserver' in window) {
        if (mainCtas.length) {
          const ctaIo = new IntersectionObserver(entries => {
            entries.forEach(en => {
              if (en.isIntersecting) visibleCtas.add(en.target);
              else visibleCtas.delete(en.target);
            });
            updateSticky();
          }, { threshold: 0 });
          mainCtas.forEach(el => ctaIo.observe(el));
        }
        if (footerEl) {
          const footIo = new IntersectionObserver(entries => {
            footerVisible = entries.some(en => en.isIntersecting);
            updateSticky();
          }, { threshold: 0 });
          footIo.observe(footerEl);
        }
      }
    }
  }

  /* ---- Slider antes/después (arrastre + teclado + guiño inicial) ----
     Con movimiento reducido o sin JS, el slider queda en 50% y
     funciona como siempre. ---- */
  document.querySelectorAll('[data-ba-slider]').forEach(slider => {
    const handle = slider.querySelector('[data-ba-handle]');
    if (!handle) return;
    let pos = 50, dragging = false, nudged = false;
    const set = p => {
      pos = Math.max(4, Math.min(96, p));
      slider.style.setProperty('--ba-pos', pos + '%');
      handle.setAttribute('aria-valuenow', String(Math.round(pos)));
    };
    const fromEvent = e => {
      const r = slider.getBoundingClientRect();
      const x = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
      set((x - r.left) / r.width * 100);
    };
    slider.addEventListener('pointerdown', e => {
      dragging = true;
      try { slider.setPointerCapture(e.pointerId); } catch (err) { /* sin captura: sigue el arrastre */ }
      fromEvent(e);
    });
    slider.addEventListener('pointermove', e => { if (dragging) fromEvent(e); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => slider.addEventListener(ev, () => { dragging = false; }));
    handle.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { set(pos - 6); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { set(pos + 6); e.preventDefault(); }
      else if (e.key === 'Home') { set(4); e.preventDefault(); }
      else if (e.key === 'End') { set(96); e.preventDefault(); }
    });
    if (!reducedMotion && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting || nudged) return;
          nudged = true; io.disconnect();
          const start = performance.now();
          const tick = now => {
            const tt = Math.min(1, (now - start) / 300);
            set(50 + 8 * Math.sin(tt * Math.PI));
            if (tt < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      }, { threshold: 0.4 });
      io.observe(slider);
    }
    set(50);
  });

  /* ---- Buscador guiado "¿Le queda a mi BMW?" (veredictos v4.0, sin cambios) ----
     Reglas honestas, definidas por los fundadores:
     - Serie 1, 2, 3 y 4, en generación F y G: aplican en principio.
     - Serie 5, Serie 6, Serie 7, X1–X6 y Z4: por confirmar, se revisa caso
       por caso. Otro BMW: también por confirmar.
     - MINI: no aplica. Sin generación: por estudiar.
     - El año solo se recoge para el resumen y el mensaje; nunca decide
       el veredicto. Nunca se promete compatibilidad ni se habla de
       funciones del volante: eso se confirma por WhatsApp, con el VIN.
       M1/M2 en carros no M son parte del diseño. ---- */
  const finder = document.getElementById('finder-form');
  if (finder) {
    finder.addEventListener('submit', e => e.preventDefault());
    const steps = [...finder.querySelectorAll('.finder-step')];
    const result = document.getElementById('finder-result');
    const seriesNames = {
      serie1: 'Serie 1', serie2: 'Serie 2', serie3: 'Serie 3', serie4: 'Serie 4',
      serie5: 'Serie 5', serie6: 'Serie 6', serie7: 'Serie 7',
      x1: 'X1', x2: 'X2', x3: 'X3', x4: 'X4', x5: 'X5', x6: 'X6', z4: 'Z4',
      mini: 'MINI', otro: 'Otro BMW'
    };
    const showStep = n => {
      steps.forEach(s => { s.hidden = Number(s.dataset.step) !== n; });
      const current = steps.find(s => Number(s.dataset.step) === n);
      if (current) { const first = current.querySelector('input'); if (first) first.focus(); }
    };
    const valueOf = name => { const el = finder.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : null; };
    const labelOf = name => {
      const el = finder.querySelector('input[name="' + name + '"]:checked');
      if (!el) return '';
      const label = el.closest('label');
      return label ? label.textContent.trim() : el.value;
    };
    const markSelected = () => {
      finder.querySelectorAll('.finder-opt').forEach(label => {
        const input = label.querySelector('input');
        label.classList.toggle('selected', !!(input && input.checked));
      });
    };
    const setRow = (row, state, tag, text) => {
      if (!row) return;
      const tagEl = row.querySelector('[data-result-tag]');
      const textEl = row.querySelector('[data-result-note]');
      if (tagEl) {
        tagEl.textContent = tag;
        tagEl.classList.remove('result-tag--aplica', 'result-tag--no');
        if (state === 'aplica') tagEl.classList.add('result-tag--aplica');
        if (state === 'no') tagEl.classList.add('result-tag--no');
      }
      if (textEl) textEl.textContent = text;
    };
    /* V5.3 §2.4: las listas del Finder salen de data/catalog.generated.json
       (inyectado por el build como window.IMPARE_CATALOG antes de app.js).
       Sin catálogo (caché vieja), se usan los valores de v5.2 como respaldo;
       el comportamiento visible no cambia: solo volantes BMW, con
       verificación en persona, sin prometer compatibilidad ni funciones. */
    const CAT = window.IMPARE_CATALOG || null;
    const APPLIES = (CAT && CAT.finder_rules && CAT.finder_rules.volantes && CAT.finder_rules.volantes.applies_series) || ['serie1', 'serie2', 'serie3', 'serie4'];
    const WHEELS = (CAT && CAT.finder_eligible) || ['msport', 'msportm1m2', 'performance', 'custom'];
    /* v5.1: si se llega desde una ficha (?volante=m-performance), se conserva
       el volante elegido y se transmite al mensaje de WhatsApp. */
    const VOLANTE_PARAM = (CAT && CAT.finder_param_map) || { 'm-sport': 'msport', 'm-sport-m1-m2': 'msportm1m2', 'm-performance': 'performance', 'm-custom-alcantara': 'custom' };
    const volanteParam = new URLSearchParams(location.search).get('volante');
    const chosenWheel = VOLANTE_PARAM[volanteParam] || null;
    const chosenLine = document.getElementById('finder-chosen');
    const chosenName = document.getElementById('finder-chosen-name');
    if (chosenWheel && chosenLine && chosenName) {
      chosenName.textContent = t('wheel.' + chosenWheel + '.name');
      chosenLine.hidden = false;
    }
    const runFinder = () => {
      const serie = valueOf('serie'), gen = valueOf('gen'), ano = valueOf('ano');
      if (!serie || !gen || !ano) return;
      WHEELS.forEach(key => {
        const row = result.querySelector('[data-wheel="' + key + '"]');
        if (!row) return;
        if (serie === 'mini') {
          setRow(row, 'no', t('finder.v.no'), t('finder.v.no.text'));
        } else if (gen === 'nose') {
          setRow(row, 'estudio', t('finder.v.estudio'), t('finder.v.estudio.text'));
        } else if (APPLIES.indexOf(serie) !== -1) {
          setRow(row, 'aplica', t('finder.v.aplica'), t('finder.v.' + key + '.aplica'));
        } else {
          setRow(row, 'estudio', t('finder.v.confirmar'), t('finder.v.confirmar.text'));
        }
      });
      const summary = document.getElementById('finder-summary');
      if (summary) summary.textContent = t('finder.summary') + (seriesNames[serie] || serie) +
        ' · ' + t('finder.summary.gen') + (gen === 'nose' ? t('finder.summary.gen.nose') : gen.toUpperCase()) +
        t('finder.summary.ano') + labelOf('ano') + '.';
      const waBtn = result.querySelector('[data-wa="finder"]');
      if (waBtn && window.IMPARE_I18N) {
        waBtn.href = window.IMPARE_I18N.waLink(
          t('finder.wa.msg').replace('{serie}', seriesNames[serie] || serie)
            .replace('{gen}', gen === 'nose' ? t('finder.summary.gen.nose') : gen.toUpperCase())
            .replace('{ano}', labelOf('ano'))
            .replace('{volante}', chosenWheel ? t('wheel.' + chosenWheel + '.name') : t('finder.wa.novolante')));
      }
      steps.forEach(s => { s.hidden = true; });
      result.hidden = false;
      result.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      result.focus({ preventScroll: true });
      try {
        history.replaceState(null, '', 'finder.html?serie=' + encodeURIComponent(serie) + '&gen=' + encodeURIComponent(gen) + '&ano=' + encodeURIComponent(ano) + (chosenWheel ? '&volante=' + encodeURIComponent(volanteParam) : ''));
      } catch (e) { /* origen opaco */ }
    };
    finder.addEventListener('change', e => {
      markSelected();
      const input = e.target;
      if (!input || input.type !== 'radio') return;
      if (input.name === 'serie') showStep(2);
      else if (input.name === 'gen') showStep(3);
      else if (input.name === 'ano') runFinder();
    });
    markSelected();
    finder.querySelectorAll('[data-finder-back]').forEach(btn => {
      btn.addEventListener('click', () => {
        const step = Number(btn.closest('.finder-step').dataset.step);
        showStep(step - 1);
      });
    });
    const resetBtn = document.querySelector('[data-finder-reset]');
    if (resetBtn) resetBtn.addEventListener('click', () => {
      finder.querySelectorAll('input[type="radio"]').forEach(i => { i.checked = false; });
      markSelected();
      result.hidden = true;
      showStep(1);
    });
    /* Abrir un resultado desde el enlace (?serie=&gen=&ano=). */
    const finderParams = new URLSearchParams(location.search);
    const pSerie = finderParams.get('serie'), pGen = finderParams.get('gen'), pAno = finderParams.get('ano');
    const hasOpt = (name, v) => !!finder.querySelector('input[name="' + name + '"][value="' + CSS.escape(v || '') + '"]');
    if (pSerie && pGen && pAno && hasOpt('serie', pSerie) && hasOpt('gen', pGen) && hasOpt('ano', pAno)) {
      finder.querySelector('input[name="serie"][value="' + CSS.escape(pSerie) + '"]').checked = true;
      finder.querySelector('input[name="gen"][value="' + CSS.escape(pGen) + '"]').checked = true;
      finder.querySelector('input[name="ano"][value="' + CSS.escape(pAno) + '"]').checked = true;
      markSelected();
      runFinder();
    }
    /* Si cambia el idioma con el resultado a la vista, el resultado
       se vuelve a redactar en el idioma nuevo. */
    document.addEventListener('impare-lang', () => { if (result && !result.hidden) runFinder(); });
  }

  /* ---- v5.1: comparador de Collection (dos modelos a la vez) ----
     V5.3 §2.4: un bloque [data-compare] por categoría con compare_fields y
     >= 2 publicados; cada bloque lleva sus dos <select> y su tabla. Los
     valores salen del diccionario (v5.compare.* y wheel.*), así que
     traducen con el resto del sitio; al cambiar de idioma se rellenan.
     La lista de productos de cada bloque sale de window.IMPARE_CATALOG
     (respaldo: los 4 volantes de v5.2). */
  document.querySelectorAll('[data-compare]').forEach(function (block) {
    const cat = block.getAttribute('data-compare');
    const cmpA = block.querySelector('[data-cmp-select="a"]');
    const cmpB = block.querySelector('[data-cmp-select="b"]');
    if (!cmpA || !cmpB) return;
    const CAT2 = window.IMPARE_CATALOG || null;
    const CMP_WHEELS = (CAT2 && CAT2.compare && CAT2.compare[cat]) || ['msport', 'msportm1m2', 'performance', 'custom'];
    const cmpField = (key, field) => {
      if (field === 'price') return t('wheel.' + key + '.price');
      if (field === 'first') return t('wheel.' + key + '.first');
      return t('v5.compare.' + key + '.' + field);
    };
    let cmpAKey = CMP_WHEELS[0], cmpBKey = CMP_WHEELS[Math.min(2, CMP_WHEELS.length - 1)];
    const fillCmpSelect = (sel, key) => {
      if (!sel.options.length) {
        CMP_WHEELS.forEach(k => {
          const opt = document.createElement('option');
          opt.value = k; opt.textContent = t('wheel.' + k + '.name');
          sel.appendChild(opt);
        });
      }
      sel.value = key;
    };
    const renderCmp = () => {
      block.querySelectorAll('[data-cmp-name]').forEach(el => {
        const key = el.getAttribute('data-cmp-name') === 'a' ? cmpAKey : cmpBKey;
        el.textContent = t('wheel.' + key + '.name');
      });
      block.querySelectorAll('[data-cmp]').forEach(el => {
        const key = el.getAttribute('data-cmp') === 'a' ? cmpAKey : cmpBKey;
        el.textContent = cmpField(key, el.getAttribute('data-field'));
      });
    };
    cmpA.addEventListener('change', () => { cmpAKey = cmpA.value; renderCmp(); });
    cmpB.addEventListener('change', () => { cmpBKey = cmpB.value; renderCmp(); });
    document.addEventListener('impare-lang', () => { fillCmpSelect(cmpA, cmpAKey); fillCmpSelect(cmpB, cmpBKey); renderCmp(); });
    fillCmpSelect(cmpA, cmpAKey); fillCmpSelect(cmpB, cmpBKey);
    renderCmp();
  });

  /* ---- Progreso de lectura + volver arriba (ya están en el HTML;
     si faltaran, se crean por JS) ---- */
  let progress = document.querySelector('.scroll-progress');
  if (!progress) {
    progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progress);
  }
  let toTop = document.querySelector('.to-top');
  if (!toTop) {
    toTop = document.createElement('button');
    toTop.type = 'button';
    toTop.className = 'to-top';
    toTop.setAttribute('aria-label', t('footer.top'));
    toTop.setAttribute('data-i18n-aria', 'footer.top');
    toTop.textContent = '↑';
    document.body.appendChild(toTop);
  }
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    toTop.classList.toggle('show', window.scrollY > 600);
  };
  let scrollQueued = false;
  window.addEventListener('scroll', () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => { scrollQueued = false; onScroll(); });
  }, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));
  document.querySelectorAll('a[data-to-top]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  });

  /* ---- Lightbox: cada imagen [data-lightbox] abre su set de página.
     La foto nunca se muestra más ancha que su tamaño nativo: el tope
     se pone en JS con naturalWidth. Pie = el alt de la foto. Flechas
     y Escape para moverse y cerrar; el foco vuelve a donde estaba. ---- */
  let lightbox = document.querySelector('.lightbox'), lightboxItems = [], lightboxIndex = 0, lastFocus = null;
  function showLightbox(i) {
    if (!lightboxItems.length || !lightbox) return;
    lightboxIndex = (i + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[lightboxIndex];
    const img = lightbox.querySelector('img');
    img.removeAttribute('style');
    const cap = () => {
      const w = img.naturalWidth || item.width || 0;
      if (w > 0) img.style.maxWidth = Math.min(w, window.innerWidth * 0.94) + 'px';
    };
    img.onload = cap;
    img.srcset = item.srcset || '';
    img.sizes = item.sizes || '';
    img.src = item.src;
    img.alt = item.alt;
    if (img.complete && img.naturalWidth) cap();
    lightbox.querySelector('figcaption').textContent = item.alt;
    lightbox.querySelector('.lightbox-count').textContent = lightboxItems.length > 1 ? (lightboxIndex + 1) + ' / ' + lightboxItems.length : '';
    lightbox.querySelector('.lightbox-prev').hidden = lightboxItems.length < 2;
    lightbox.querySelector('.lightbox-next').hidden = lightboxItems.length < 2;
  }
  function openLightbox(items, start) {
    lightboxItems = items;
    if (!lightbox) return;
    lastFocus = document.activeElement;
    showLightbox(Math.max(0, Math.min(start, items.length - 1)));
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close').focus();
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (lightbox) {
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showLightbox(lightboxIndex - 1));
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => showLightbox(lightboxIndex + 1));
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', e => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showLightbox(lightboxIndex - 1);
      else if (e.key === 'ArrowRight') showLightbox(lightboxIndex + 1);
      else if (e.key === 'Tab') {
        const focusables = [...lightbox.querySelectorAll('button:not([hidden])')];
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  const pagePhotos = [...document.querySelectorAll('img[data-lightbox]')];
  pagePhotos.forEach(img => {
    /* v5.2: la foto se abre también por teclado (Enter/Espacio). */
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('data-i18n-aria', 'lightbox.open.aria');
    img.setAttribute('aria-label', t('lightbox.open.aria'));
    img.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); img.click(); }
    });
    img.addEventListener('click', () => {
      const items = pagePhotos.map(p => ({
        src: p.getAttribute('src'), srcset: p.getAttribute('srcset') || '', sizes: p.getAttribute('sizes') || '',
        alt: p.getAttribute('alt') || '', width: Number(p.getAttribute('width')) || 0, height: Number(p.getAttribute('height')) || 0
      }));
      openLightbox(items, pagePhotos.indexOf(img));
    });
  });

  /* ---- Menú móvil a pantalla completa. Se construye desde los
     enlaces del <details> original (que queda como respaldo sin JS):
     al abrirse, el foco va al primer enlace; Escape o tocar un enlace
     lo cierra y devuelve el foco al botón. ---- */
  const menuDetails = document.querySelector('.menu');
  const topBar = document.querySelector('.top');
  if (menuDetails && topBar) {
    document.documentElement.classList.add('js');
    const menuLinks = [...menuDetails.querySelectorAll('.menu-panel a')].map(a => ({
      href: a.getAttribute('href'), text: a.textContent.trim(),
      key: a.getAttribute('data-i18n'),
      current: a.getAttribute('aria-current') === 'page'
    }));
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'menu-toggle';
    toggle.innerHTML = '<span class="burger-line"></span><span class="burger-line"></span>';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'menu-overlay');
    toggle.setAttribute('aria-label', t('menu.open.aria'));
    topBar.appendChild(toggle);
    const overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    overlay.id = 'menu-overlay';
    overlay.hidden = true;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', t('nav.mobile.aria'));
    overlay.innerHTML = '<button type="button" class="menu-close" aria-label="Cerrar menú">✕</button>' +
      '<nav class="menu-overlay-nav" data-i18n-aria="nav.mobile.aria" aria-label="Menú móvil"></nav>' +
      '<div class="menu-overlay-actions">' +
      '<a class="menu-wa" data-wa="generic" href="https://wa.me/528123884279" target="_blank" rel="noopener">WhatsApp</a>' +
      '<div class="lang-toggle" role="group" data-i18n-aria="lang.aria" aria-label="Idioma">' +
      '<button type="button" data-lang="es" aria-pressed="true">ES</button><span aria-hidden="true">|</span>' +
      '<button type="button" data-lang="en" aria-pressed="false">EN</button></div></div>' +
      '<p class="menu-overlay-note" data-i18n="footer.citas">Citas privadas · San Pedro</p>';
    const overlayNav = overlay.querySelector('.menu-overlay-nav');
    menuLinks.forEach(l => {
      const a = document.createElement('a');
      a.href = l.href; a.textContent = l.text;
      if (l.key) a.setAttribute('data-i18n', l.key);
      if (l.current) a.setAttribute('aria-current', 'page');
      overlayNav.appendChild(a);
    });
    overlay.querySelector('.menu-close').setAttribute('aria-label', t('menu.close.aria'));
    document.body.appendChild(overlay);
    let menuOpen = false, menuLastFocus = null;
    const openMenu = () => {
      menuOpen = true; menuLastFocus = document.activeElement;
      toggle.classList.add('open');
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', t('menu.close.aria'));
      const first = overlayNav.querySelector('a');
      if (first) first.focus();
    };
    const closeMenu = () => {
      if (!menuOpen) return;
      menuOpen = false;
      toggle.classList.remove('open');
      overlay.hidden = true;
      document.body.style.overflow = '';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', t('menu.open.aria'));
      if (menuLastFocus && menuLastFocus.focus) menuLastFocus.focus();
    };
    toggle.addEventListener('click', () => { if (menuOpen) closeMenu(); else openMenu(); });
    overlay.querySelector('.menu-close').addEventListener('click', closeMenu);
    overlayNav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', e => {
      if (!menuOpen) return;
      if (e.key === 'Escape') { closeMenu(); return; }
      if (e.key !== 'Tab') return;
      const focusables = [...overlay.querySelectorAll('button:not([hidden]), a[href]')];
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    if (window.IMPARE_I18N) window.IMPARE_I18N.apply(window.IMPARE_I18N.lang);
  }

  /* ---- v5.2: entrada animada del hero (solo transform/opacity). ---- */
  const hero = document.querySelector('.hero-editorial');
  if (hero) {
    const heroKids = [...hero.children];
    if (reducedMotion || !('IntersectionObserver' in window)) {
      heroKids.forEach(el => el.classList.add('in'));
    } else {
      const heroIo = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          heroIo.unobserve(entry.target);
        });
      }, { threshold: 0.15 });
      heroKids.forEach(el => heroIo.observe(el));
    }
  }

  /* ---- ATELIER v5: errores en línea + envío por WhatsApp.
     El formulario no guarda nada: al enviar se abre WhatsApp con el
     mensaje ya armado (nombre, WhatsApp, BMW, año, presupuesto,
     proyecto). No hay estado falso de "enviado": abrir WhatsApp ES
     la entrega. ---- */
  const bookingForm = document.getElementById('atelier-form');
  if (bookingForm) {
    const params = new URLSearchParams(location.search);
    const modelo = params.get('modelo');
    const modeloField = bookingForm.querySelector('[name="modelo"]');
    if (modelo && modeloField && !modeloField.value) {
      const gen = params.get('gen'), ano = params.get('ano');
      modeloField.value = 'BMW ' + modelo + (gen && gen !== 'nose' ? ' · generación ' + gen : '') + (ano ? ' · año ' + ano : '');
    }
    const showError = (field, msgKey) => {
      const label = field.closest('.field');
      if (!label) return;
      const msg = label.querySelector('.field-error');
      if (msg) { msg.textContent = t(msgKey); msg.hidden = false; }
      if (msg && msg.id) field.setAttribute('aria-describedby', msg.id);
      label.classList.add('field--error');
      field.setAttribute('aria-invalid', 'true');
    };
    const clearError = field => {
      const label = field.closest('.field');
      if (!label) return;
      const msg = label.querySelector('.field-error');
      if (msg) msg.hidden = true;
      label.classList.remove('field--error');
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    };
    const validateField = field => {
      const v = field.value.trim();
      if (field.required && !v) { showError(field, 'atelier.err.required'); return false; }
      clearError(field);
      return true;
    };
    bookingForm.addEventListener('invalid', e => { e.preventDefault(); validateField(e.target); }, true);
    bookingForm.addEventListener('input', e => { if (e.target.matches('input, textarea, select')) clearError(e.target); });
    bookingForm.addEventListener('submit', e => {
      e.preventDefault();
      const fields = [...bookingForm.querySelectorAll('[name]')];
      let ok = true, firstBad = null;
      fields.forEach(f => { if (!validateField(f) && !firstBad) { firstBad = f; ok = false; } });
      if (!ok) { if (firstBad) firstBad.focus(); return; }
      const val = name => { const f = bookingForm.querySelector('[name="' + name + '"]'); return f ? f.value.trim() : ''; };
      const presSel = bookingForm.querySelector('[name="presupuesto"]');
      const presLabel = presSel && presSel.value ? presSel.options[presSel.selectedIndex].textContent.trim() : '—';
      const msg = t('atelier.wa.msg')
        .replace('{nombre}', val('nombre'))
        .replace('{bmw}', val('modelo'))
        .replace('{cambio}', val('cambio'))
        .replace('{pres}', presLabel);
      if (window.IMPARE_I18N) window.open(window.IMPARE_I18N.waLink(msg), '_blank', 'noopener');
    });
  }
})();
