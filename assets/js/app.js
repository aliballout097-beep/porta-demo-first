/* PORTA demo store · app.js · AS Design LB */
(function () {
  'use strict';
  var D = window.PORTA, AR = window.PORTA_AR || {};
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var lang = root.lang === 'ar' ? 'ar' : 'en';
  var L = function (o) { return o ? (o[lang] || o.en) : ''; };
  var U = function (k) { return L(D.ui[k]); };
  var P = function (id) { for (var i = 0; i < D.products.length; i++) if (D.products[i].id === id) return D.products[i]; return null; };
  var pname = function (id) { return lang === 'ar' ? D.namesAr[id] : D.names[id]; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
  var wa = function (text) { return 'https://wa.me/' + D.wa + '?text=' + encodeURIComponent(text); };
  var params = new URLSearchParams(location.search);
  var hasGsap = !!(window.gsap && window.ScrollTrigger);
  var reduce = root.classList.contains('no-motion');
  if (!hasGsap) root.classList.add('no-gsap');
  var renderers = [];
  var onLang = function (fn) { renderers.push(fn); fn(); };

  /* ------------------------------------------------ language */
  function applyLang(next) {
    lang = next;
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('porta-lang', lang); } catch (e) {}
    $$('[data-i18n]').forEach(function (el) {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      var k = el.getAttribute('data-i18n');
      el.innerHTML = lang === 'ar' && AR[k] ? AR[k] : el.dataset.en;
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      if (el.dataset.enPh === undefined) el.dataset.enPh = el.getAttribute('placeholder') || '';
      var k = el.getAttribute('data-i18n-ph');
      el.setAttribute('placeholder', lang === 'ar' && AR[k] ? AR[k] : el.dataset.enPh);
    });
    $$('[data-lang-toggle]').forEach(function (b) {
      $('.lt-ar', b).hidden = lang === 'ar'; $('.lt-en', b).hidden = lang !== 'ar';
      b.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل للعربية');
    });
    renderers.forEach(function (fn) { fn(); });
    if (hasGsap) ScrollTrigger.refresh();
  }
  $$('[data-lang-toggle]').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(lang === 'ar' ? 'en' : 'ar'); });
  });

  /* ------------------------------------------------ whatsapp links */
  onLang(function () {
    $$('[data-wa="hello"]').forEach(function (a) { a.href = wa(U('waContact')); });
    $$('[data-phone-label]').forEach(function (a) { a.textContent = D.phoneLabel; a.dir = 'ltr'; });
  });

  /* ------------------------------------------------ door markup */
  function doorHTML(id, finish, frame, big, flip) {
    var p = P(id), dbl = p.type === 'double';
    var w = dbl ? 1300 : 880, h = 1900;
    if (!big) { w /= 2; h /= 2; }
    return '<div class="door' + (dbl ? ' door--double' : '') + (flip ? ' is-flip' : '') + '" data-frame="' + (frame || 'anthracite') + '"><div class="door__frame">' +
      '<img class="door__leaf" src="' + leafSrc(id, finish, big) + '" width="' + w + '" height="' + h + '" alt="' + esc(pname(id) + ' · ' + L(D.finishes[finish])) + '" loading="lazy" decoding="async"></div><div class="door__sill"></div></div>';
  }
  function leafSrc(id, finish, big) {
    var p = P(id); if (p.finishes.indexOf(finish) < 0) finish = p.finishes[0];
    return 'assets/img/doors/' + id + '-' + finish + (big ? '' : '-sm') + '.webp';
  }

  /* ------------------------------------------------ cards */
  function cardHTML(p, finish) {
    finish = p.finishes.indexOf(finish) >= 0 ? finish : p.finishes[0];
    var sw = p.finishes.map(function (f) {
      return '<button class="sw sw--' + f + (f === finish ? ' on' : '') + '" data-sw="' + f + '" aria-label="' + esc(L(D.finishes[f])) + '"></button>';
    }).join('');
    var badge = p.badge ? '<span class="card__badge">' + esc(L(D.badges[p.badge])) + '</span>' : '';
    return '<article class="card" data-id="' + p.id + '" data-finish="' + finish + '">' +
      '<div class="card__stage">' + badge + '<span class="num card__no">' + p.no + '</span>' + doorHTML(p.id, finish, 'anthracite', false) +
      '<a class="card__hit" data-card-link href="product.html?id=' + p.id + '&finish=' + finish + '" aria-label="' + esc(pname(p.id)) + '"></a>' +
      '<div class="card__quick"><a class="btn btn--dark" data-card-link href="product.html?id=' + p.id + '&finish=' + finish + '">' + esc(U('view')) + '</a>' +
      '<button class="btn" data-card-add>' + esc(U('addQuote')) + '</button></div></div>' +
      '<div class="card__meta"><h3 class="card__name"><a data-card-link href="product.html?id=' + p.id + '&finish=' + finish + '">' + esc(pname(p.id)) + '</a></h3>' +
      '<span class="card__price">' + esc(U('priceOnRequest')) + '</span>' +
      '<span class="card__type">' + esc(L(D.types[p.type])) + ' · ' + esc(L(D.styles[p.style])) + '</span>' +
      '<div class="swatches">' + sw + '</div></div></article>';
  }
  function bindCards(box) {
    box.addEventListener('click', function (e) {
      var lk = e.target.closest('[data-card-link]');
      if (lk) { var cd = lk.closest('.card'); try { sessionStorage.setItem('porta-last', JSON.stringify({id: cd.dataset.id, finish: cd.dataset.finish})); } catch (er) {} }
      var sw = e.target.closest('[data-sw]'), add = e.target.closest('[data-card-add]');
      var card = e.target.closest('.card'); if (!card) return;
      if (sw) {
        e.preventDefault();
        setCardFinish(card, sw.getAttribute('data-sw'));
      } else if (add) {
        e.preventDefault();
        var p = P(card.dataset.id);
        addQuote({id: p.id, finish: card.dataset.finish, frame: 'anthracite', hand: 'left', size: 0, lock: 'standard', qty: 1});
      }
    });
    box.addEventListener('mouseover', function (e) {
      var sw = e.target.closest('[data-sw]'); if (sw) setCardFinish(sw.closest('.card'), sw.getAttribute('data-sw'));
    });
  }
  function setCardFinish(card, f) {
    var p = P(card.dataset.id); if (p.finishes.indexOf(f) < 0) return;
    card.dataset.finish = f;
    $('.door__leaf', card).src = leafSrc(p.id, f, false);
    $$('[data-sw]', card).forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-sw') === f); });
    $$('[data-card-link]', card).forEach(function (a) { a.href = 'product.html?id=' + p.id + '&finish=' + f; });
  }

  // home grid
  var homeBox = $('[data-cards="home"]');
  if (homeBox) {
    bindCards(homeBox);
    onLang(function () {
      homeBox.innerHTML = D.products.map(function (p) { return cardHTML(p, 'walnut'); }).join('');
      if (hasGsap && !reduce) animateIn($$('.card', homeBox));
    });
  }

  // shop
  var shopBox = $('[data-cards="shop"]');
  if (shopBox) {
    var noRes = $('[data-noresult]');
    var F = {type: params.get('type') || 'all', style: params.get('style') || 'all', finish: params.get('finish') || 'all'};
    var sortSel = $('[data-sort]');
    $$('.chip[data-f]').forEach(function (c) {
      c.classList.toggle('on', F[c.dataset.f] === c.dataset.v);
      c.addEventListener('click', function () {
        F[c.dataset.f] = c.dataset.v;
        $$('.chip[data-f="' + c.dataset.f + '"]').forEach(function (o) { o.classList.toggle('on', o === c); });
        drawShop(true);
        var q = new URLSearchParams();
        Object.keys(F).forEach(function (k) { if (F[k] !== 'all') q.set(k, F[k]); });
        history.replaceState(null, '', 'shop.html' + (q.toString() ? '?' + q : ''));
      });
    });
    sortSel.addEventListener('change', function () { drawShop(true); });
    bindCards(shopBox);
    var drawShop = function (anim) {
      var list = D.products.filter(function (p) {
        return (F.type === 'all' || p.type === F.type) && (F.style === 'all' || p.style === F.style) && (F.finish === 'all' || p.finishes.indexOf(F.finish) >= 0);
      });
      var s = sortSel.value;
      if (s === 'az') list.sort(function (a, b) { return pname(a.id).localeCompare(pname(b.id), lang); });
      if (s === 'new') list.sort(function (a, b) { return (b.badge === 'new') - (a.badge === 'new'); });
      $$('.card', shopBox).forEach(function (c) { c.remove(); });
      shopBox.insertAdjacentHTML('afterbegin', list.map(function (p) { return cardHTML(p, F.finish === 'all' ? 'walnut' : F.finish); }).join(''));
      noRes.style.display = list.length ? 'none' : 'block';
      $('[data-count-label]').textContent = list.length + ' ' + (list.length === 1 ? U('result1') : U('results'));
      if (anim && hasGsap && !reduce) gsap.fromTo($$('.card', shopBox), {opacity: 0, y: 26}, {opacity: 1, y: 0, duration: .7, stagger: .06, ease: 'power3.out'});
    };
    onLang(function () { drawShop(false); });
  }

  /* ------------------------------------------------ option chips helper */
  function chipsHTML(items, on) {
    return items.map(function (it) {
      return '<button type="button" class="chip' + (it.v === on ? ' on' : '') + '" data-v="' + it.v + '">' + (it.sw ? '<i class="sw sw--' + it.sw + '"></i>' : '') + esc(it.label) + '</button>';
    }).join('');
  }
  function finishItems(p) { return p.finishes.map(function (f) { return {v: f, label: L(D.finishes[f]), sw: f}; }); }
  function frameItems() { return Object.keys(D.frames).map(function (f) { return {v: f, label: L(D.frames[f]), sw: f}; }); }
  function handItems() { return [{v: 'left', label: U('left')}, {v: 'right', label: U('right')}]; }
  function sizeList(p) { return p.type === 'double' ? ['120 × 210 cm', '140 × 210 cm'] : ['90 × 205 cm', '100 × 210 cm']; }
  function sizeLabel(p, i) { return i === 2 || i === '2' ? U('custom') : sizeList(p)[i]; }

  /* ------------------------------------------------ home configurator */
  var cfg = $('[data-config]');
  if (cfg) {
    var C = {id: 'linea', finish: 'walnut', frame: 'anthracite', hand: 'left'};
    var stage = $('[data-config-stage]');
    var drawCfg = function () {
      var p = P(C.id); if (p.finishes.indexOf(C.finish) < 0) C.finish = p.finishes[0];
      $('[data-cfg-doors]').innerHTML = chipsHTML(D.products.map(function (x) { return {v: x.id, label: pname(x.id)}; }), C.id);
      $('[data-cfg-finish]').innerHTML = chipsHTML(finishItems(p), C.finish);
      $('[data-cfg-frame]').innerHTML = chipsHTML(frameItems(), C.frame);
      $('[data-cfg-hand]').innerHTML = chipsHTML(handItems(), C.hand);
      $('[data-cfg-val="door"]').textContent = pname(C.id);
      $('[data-cfg-val="finish"]').textContent = L(D.finishes[C.finish]);
      $('[data-cfg-val="frame"]').textContent = L(D.frames[C.frame]);
      $('[data-cfg-val="hand"]').textContent = U(C.hand);
      $('[data-cfg-go]').href = 'product.html?id=' + C.id + '&finish=' + C.finish + '&frame=' + C.frame + '&hand=' + C.hand;
    };
    var drawStage = function (swap) {
      var html = doorHTML(C.id, C.finish, C.frame, true, C.hand === 'right');
      if (swap && hasGsap && !reduce) {
        var old = $('.door', stage);
        gsap.to(old, {opacity: 0, y: 14, duration: .25, ease: 'power2.in', onComplete: function () {
          stage.innerHTML = html; var n = $('.door', stage); $('.door__leaf', n).loading = 'eager';
          gsap.fromTo(n, {opacity: 0, y: 14}, {opacity: 1, y: 0, duration: .5, ease: 'power3.out'});
        }});
      } else { stage.innerHTML = html; }
    };
    var setCfg = function (k, v) {
      var whole = k === 'id';
      C[k] = v; drawCfg();
      if (whole) drawStage(true);
      else {
        var d = $('.door', stage); if (!d) return drawStage(false);
        if (k === 'finish') { var img = $('.door__leaf', d); img.style.opacity = 0; setTimeout(function () { img.src = leafSrc(C.id, C.finish, true); img.onload = function () { img.style.opacity = 1; }; }, 180); }
        if (k === 'frame') d.setAttribute('data-frame', v);
        if (k === 'hand') d.classList.toggle('is-flip', v === 'right');
      }
    };
    [['doors', 'id'], ['finish', 'finish'], ['frame', 'frame'], ['hand', 'hand']].forEach(function (pair) {
      $('[data-cfg-' + pair[0] + ']').addEventListener('click', function (e) {
        var c = e.target.closest('.chip'); if (c) setCfg(pair[1], c.dataset.v);
      });
    });
    onLang(drawCfg);
  }

  /* ------------------------------------------------ product page */
  var pStage = $('[data-p-stage]');
  if (pStage) {
    var last = {}; try { last = JSON.parse(sessionStorage.getItem('porta-last') || '{}'); } catch (e) {}
    var hashId = (location.hash.match(/^#([a-z]+)$/) || [])[1];
    var prod = P(params.get('id')) || P(hashId) || P(last.id) || D.products[0];
    if (!params.get('id') && last.id === prod.id && last.finish) params.set('finish', last.finish);
    var S = {
      id: prod.id,
      finish: prod.finishes.indexOf(params.get('finish')) >= 0 ? params.get('finish') : prod.finishes[0],
      frame: D.frames[params.get('frame')] ? params.get('frame') : 'anthracite',
      hand: params.get('hand') === 'right' ? 'right' : 'left',
      size: 0, lock: 'standard', qty: 1, view: 'door'
    };
    var Z = { // detail focus points, fraction of leaf width/height
      handle: {linea: [.27, .5], stratos: [.23, .5], vertex: [.25, .5], grande: [.41, .5], diagonal: [.26, .5], fluted: [.23, .5]},
      lockd: {linea: [.09, .58], stratos: [.07, .57], vertex: [.07, .57], grande: [.6, .57], diagonal: [.07, .57], fluted: [.07, .57]},
      texture: {linea: [.7, .28], stratos: [.75, .2], vertex: [.2, .3], grande: [.8, .3], diagonal: [.7, .3], fluted: [.8, .4]}
    };
    var pDoor = $('[data-p-door]'), pLeaf = $('[data-p-leaf]'), pZoom = $('[data-p-zoom]');
    if (prod.type === 'double') { pDoor.classList.add('door--double'); pLeaf.width = 1300; }
    var zoomCSS = function (kind, scale, mirror) {
      var pt = Z[kind][S.id];
      return 'background-image:url(' + leafSrc(S.id, S.finish, true) + ');background-size:' + scale + '% auto;background-position:' + (pt[0] * 100).toFixed(1) + '% ' + (pt[1] * 100).toFixed(1) + '%;' + (mirror ? 'transform:scaleX(-1);' : '');
    };
    var drawThumbs = function () {
      var kinds = ['door', 'handle', 'lockd', 'texture'];
      $('[data-p-thumbs]').innerHTML = kinds.map(function (k) {
        if (k === 'door') return '<button class="thumb thumb--door' + (S.view === k ? ' on' : '') + '" data-view="door">' + doorHTML(S.id, S.finish, S.frame, false, S.hand === 'right') + '<span>' + esc(U('front')) + '</span></button>';
        return '<button class="thumb' + (S.view === k ? ' on' : '') + '" data-view="' + k + '" style="' + zoomCSS(k, 420, false) + '"><span>' + esc(U(k)) + '</span></button>';
      }).join('');
    };
    var drawView = function () {
      if (S.view === 'door') { pZoom.classList.remove('on'); }
      else { pZoom.setAttribute('style', zoomCSS(S.view, prod.type === 'double' ? 300 : 360, S.hand === 'right')); pZoom.classList.add('on'); }
    };
    var msgFor = function (item) {
      var p = P(item.id);
      return pname(p.id) + ' · ' + L(D.types[p.type]) + '\n' +
        U('finish') + ': ' + L(D.finishes[item.finish]) + '\n' +
        U('frame') + ': ' + L(D.frames[item.frame]) + '\n' +
        U('opening') + ': ' + U(item.hand) + '\n' +
        U('size') + ': ' + sizeLabel(p, item.size) + '\n' +
        U('lock') + ': ' + L(D.locks[item.lock]) + '\n' +
        U('qty') + ': ' + item.qty;
    };
    var drawP = function () {
      $$('[data-p="name"]').forEach(function (el) { el.textContent = pname(prod.id); });
      $('[data-p="no"]').textContent = prod.no + ' / 0' + D.products.length;
      $('[data-p="type"]').textContent = L(D.types[prod.type]) + ' · ' + L(D.styles[prod.style]);
      $('[data-p="desc"]').textContent = L(prod.desc);
      $('[data-p="price"]').textContent = U('priceOnRequest');
      doc.title = pname(prod.id) + ' · Porta';
      pLeaf.alt = pname(prod.id) + ' · ' + L(D.finishes[S.finish]);
      $('[data-o="finish"]').innerHTML = chipsHTML(finishItems(prod), S.finish);
      $('[data-o="frame"]').innerHTML = chipsHTML(frameItems(), S.frame);
      $('[data-o="hand"]').innerHTML = chipsHTML(handItems(), S.hand);
      $('[data-o="size"]').innerHTML = chipsHTML([0, 1, 2].map(function (i) { return {v: String(i), label: sizeLabel(prod, i)}; }), String(S.size));
      $('[data-o="lock"]').innerHTML = chipsHTML(Object.keys(D.locks).map(function (k) { return {v: k, label: L(D.locks[k])}; }), S.lock);
      $('[data-v="finish"]').textContent = L(D.finishes[S.finish]);
      $('[data-v="frame"]').textContent = L(D.frames[S.frame]);
      $('[data-v="hand"]').textContent = U(S.hand);
      $('[data-v="size"]').textContent = sizeLabel(prod, S.size);
      $('[data-v="lock"]').textContent = L(D.locks[S.lock]);
      $('[data-p-spec]').innerHTML = '<tbody>' + D.specs.map(function (r) { return '<tr><th>' + esc(L(r[1])) + '</th><td>' + esc(L(r[2])) + '</td></tr>'; }).join('') +
        '<tr><th>' + esc(U('size')) + '</th><td>' + esc(L(prod.size)) + ' · ' + esc(U('custom')) + '</td></tr></tbody>';
      $('[data-p-wa]').href = wa(U('waProduct') + '\n\n' + msgFor(S) + '\n\n' + location.href.split('#')[0]);
      $('[data-p-measure]').href = 'measure.html?door=' + prod.id;
      pDoor.setAttribute('data-frame', S.frame);
      pDoor.classList.toggle('is-flip', S.hand === 'right');
      var src = leafSrc(S.id, S.finish, true);
      if (pLeaf.getAttribute('src') !== src) { pLeaf.style.opacity = 0; pLeaf.onload = function () { pLeaf.style.opacity = 1; }; pLeaf.src = src; }
      drawThumbs(); drawView();
    };
    ['finish', 'frame', 'hand', 'size', 'lock'].forEach(function (k) {
      $('[data-o="' + k + '"]').addEventListener('click', function (e) {
        var c = e.target.closest('.chip'); if (!c) return;
        S[k] = k === 'size' ? +c.dataset.v : c.dataset.v; drawP();
      });
    });
    $('[data-p-thumbs]').addEventListener('click', function (e) {
      var t = e.target.closest('[data-view]'); if (!t) return; S.view = t.dataset.view; drawThumbs(); drawView();
    });
    $$('[data-qty]').forEach(function (b) {
      b.addEventListener('click', function () { S.qty = Math.max(1, Math.min(20, S.qty + +b.dataset.qty)); $('[data-qty-val]').textContent = S.qty; drawP(); });
    });
    $('[data-p-add]').addEventListener('click', function () {
      addQuote({id: S.id, finish: S.finish, frame: S.frame, hand: S.hand, size: S.size, lock: S.lock, qty: S.qty});
    });
    onLang(drawP);
    var rel = $('[data-cards="related"]');
    bindCards(rel);
    onLang(function () {
      rel.innerHTML = D.products.filter(function (p) { return p.id !== prod.id; }).slice(0, 3).map(function (p) { return cardHTML(p, S.finish); }).join('');
    });
  }

  /* ------------------------------------------------ quote list */
  var Q = store.get('porta-quote', []);
  var drawer = $('#drawer'), scrim = $('[data-scrim]'), qBox = $('[data-qlist]');
  function saveQ() { store.set('porta-quote', Q); drawQ(); }
  function sameItem(a, b) { return ['id', 'finish', 'frame', 'hand', 'size', 'lock'].every(function (k) { return String(a[k]) === String(b[k]); }); }
  function addQuote(item) {
    var found = null; Q.forEach(function (q) { if (sameItem(q, item)) found = q; });
    if (found) found.qty += item.qty; else Q.push(item);
    saveQ(); toast(U('added') + ': ' + pname(item.id), U('open'));
    var cnt = $('[data-count]'); if (cnt && hasGsap) gsap.fromTo(cnt, {scale: 1.6}, {scale: 1, duration: .5, ease: 'back.out(3)'});
  }
  function drawQ() {
    var n = Q.reduce(function (s, q) { return s + q.qty; }, 0);
    $$('[data-count]').forEach(function (c) { c.textContent = n; c.classList.toggle('on', n > 0); });
    if (!qBox) return;
    if (!Q.length) {
      qBox.innerHTML = '<div class="empty"><svg viewBox="0 0 24 24"><path d="M6 21V3.5h12V21M4 21h16" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M14.5 11.5v2" stroke="currentColor" stroke-width="1.4"/></svg><span>' + esc(U('empty')) + '</span><a class="link" href="shop.html">' + esc(L({en: 'Browse the doors', ar: 'تصفّح الأبواب'})) + '</a></div>';
    } else {
      qBox.innerHTML = Q.map(function (q, i) {
        var p = P(q.id); if (!p) return '';
        return '<div class="qi">' + doorHTML(q.id, q.finish, q.frame, false, q.hand === 'right') +
          '<div><b>' + esc(pname(q.id)) + '</b><small>' + esc(L(D.finishes[q.finish])) + ' · ' + esc(L(D.frames[q.frame])) + ' · ' + esc(U(q.hand)) + '<br>' + esc(sizeLabel(p, q.size)) + ' · ' + esc(L(D.locks[q.lock])) + '</small>' +
          '<div class="qi__qty"><button data-qq="' + i + '" data-d="-1" aria-label="Less">−</button><span>' + q.qty + '</span><button data-qq="' + i + '" data-d="1" aria-label="More">+</button></div></div>' +
          '<button class="qi__x" data-qx="' + i + '">' + esc(U('remove')) + '</button></div>';
      }).join('');
    }
    var lines = Q.map(function (q, i) {
      var p = P(q.id);
      return (i + 1) + ') ' + pname(q.id) + ' · ' + L(D.finishes[q.finish]) + ' · ' + L(D.frames[q.frame]) + ' · ' + U(q.hand) + ' · ' + sizeLabel(p, q.size) + ' · ' + L(D.locks[q.lock]) + ' · x' + q.qty;
    });
    $$('[data-wa-list]').forEach(function (a) {
      a.href = wa(U('waList') + '\n\n' + (lines.join('\n') || '-'));
      a.classList.toggle('is-disabled', !Q.length);
    });
  }
  if (qBox) qBox.addEventListener('click', function (e) {
    var x = e.target.closest('[data-qx]'), d = e.target.closest('[data-qq]');
    if (x) { Q.splice(+x.dataset.qx, 1); saveQ(); }
    if (d) { var q = Q[+d.dataset.qq]; q.qty = Math.max(1, q.qty + +d.dataset.d); saveQ(); }
  });
  function openDrawer(on) {
    drawer.classList.toggle('on', on); scrim.classList.toggle('on', on);
    drawer.setAttribute('aria-hidden', on ? 'false' : 'true');
    root.classList.toggle('lock', on);
    if (on) { $('.toast').classList.remove('on'); setTimeout(function () { $('[data-drawer-close]').focus(); }, 300); }
  }
  doc.addEventListener('click', function (e) {
    if (e.target.closest('[data-drawer-open]')) { e.preventDefault(); openDrawer(true); }
    if (e.target.closest('[data-drawer-close]') || e.target.closest('[data-scrim]')) openDrawer(false);
  });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') { openDrawer(false); menu(false); } });
  onLang(drawQ);
  window.addEventListener('storage', function (e) { if (e.key === 'porta-quote') { Q = store.get('porta-quote', []); drawQ(); } });

  var toastT;
  function toast(msg, btn) {
    var t = $('.toast'); if (!t) return;
    $('[data-toast-msg]', t).textContent = msg; $('[data-toast-btn]', t).textContent = btn || '';
    t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 3600);
  }

  /* ------------------------------------------------ header + menu */
  var hdr = $('#hdr'), lastY = 0, mnav = $('#mnav'), burger = $('[data-burger]');
  function menu(on) {
    if (!mnav) return;
    mnav.classList.toggle('open', on); root.classList.toggle('lock', on);
    burger.setAttribute('aria-expanded', on ? 'true' : 'false');
    var i = $$('i', burger);
    i[0].style.transform = on ? 'translateY(4.5px) rotate(45deg)' : '';
    i[1].style.transform = on ? 'translateY(-4.5px) rotate(-45deg)' : '';
  }
  if (burger) burger.addEventListener('click', function () { menu(!mnav.classList.contains('open')); });
  if (mnav) $$('a', mnav).forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
  function onScroll() {
    var y = window.scrollY || 0;
    hdr.classList.toggle('is-solid', y > 40);
    hdr.classList.toggle('is-hidden', y > lastY && y > 500 && !root.classList.contains('lock'));
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, {passive: true}); onScroll();

  /* ------------------------------------------------ forms */
  $$('[data-seg]').forEach(function (seg) {
    seg.addEventListener('click', function (e) {
      var c = e.target.closest('.chip'); if (!c) return;
      $$('.chip', seg).forEach(function (o) { o.classList.toggle('on', o === c); });
    });
  });
  var interest = $('[data-interest]');
  if (interest) {
    var want = params.get('door'), firstFill = true;
    onLang(function () {
      var cur = firstFill ? (want || '') : interest.value; firstFill = false;
      $$('option[data-door]', interest).forEach(function (o) { o.remove(); });
      D.products.forEach(function (p) {
        var o = doc.createElement('option'); o.value = p.id; o.dataset.door = '1'; o.textContent = pname(p.id) + ' · ' + L(D.types[p.type]);
        interest.appendChild(o);
      });
      if (cur && P(cur)) interest.value = cur;
    });
  }
  $$('[data-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      $$('[required]', f).forEach(function (inp) {
        var bad = !inp.value.trim() || (inp.type === 'tel' && inp.value.replace(/\D/g, '').length < 6);
        inp.closest('.field').classList.toggle('bad', bad); if (bad) ok = false;
      });
      if (!ok) { var first = $('.field.bad input, .field.bad select', f); if (first) first.focus(); return; }
      var v = function (n) { var el = f.elements[n]; return el ? el.value.trim() : ''; };
      var lines;
      if (f.dataset.form === 'measure') {
        var seg = $('[data-seg="time"] .chip.on', f);
        var intr = v('interest'); intr = P(intr) ? pname(intr) : (interest.options[interest.selectedIndex] || {}).textContent;
        var areaSel = f.elements.area, bSel = f.elements.building;
        lines = [U('waMeasure'), '',
          U('name') + ': ' + v('name'), U('phone') + ': ' + v('phone'),
          U('area') + ': ' + areaSel.options[areaSel.selectedIndex].textContent,
          U('building') + ': ' + bSel.options[bSel.selectedIndex].textContent,
          U('day') + ': ' + (v('day') || '-'), U('time') + ': ' + (seg ? seg.textContent : '-'),
          U('doorsCount') + ': ' + v('doors'), U('interest') + ': ' + intr];
        if (v('notes')) lines.push(U('notes') + ': ' + v('notes'));
      } else {
        lines = [U('waContact'), '', U('name') + ': ' + v('name'), U('phone') + ': ' + v('phone')];
        if (v('message')) lines.push(U('message') + ': ' + v('message'));
      }
      var url = wa(lines.join('\n'));
      try { window.open(url, '_blank', 'noopener'); } catch (err) {}
      var okBox = $('[data-ok]', f), lnk = $('a', okBox);
      if (!lnk) { lnk = doc.createElement('a'); lnk.className = 'link'; lnk.target = '_blank'; lnk.rel = 'noopener'; lnk.style.marginTop = '12px'; okBox.appendChild(doc.createElement('br')); okBox.appendChild(lnk); }
      lnk.href = url; lnk.textContent = L({en: 'Open WhatsApp', ar: 'افتح واتساب'});
      okBox.classList.add('on');
    });
    $$('input,select', f).forEach(function (inp) { inp.addEventListener('input', function () { inp.closest('.field') && inp.closest('.field').classList.remove('bad'); }); });
  });

  if (lang === 'ar') applyLang('ar');

  /* ------------------------------------------------ motion */
  function animateIn(els) {
    if (!hasGsap || reduce) return;
    els.forEach(function (el, i) {
      gsap.fromTo(el, {opacity: 0, y: 40}, {opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: (i % 3) * .08,
        scrollTrigger: {trigger: el, start: 'top 90%', once: true}});
    });
  }
  function ready() { root.classList.add('ready'); }
  if (!hasGsap || reduce) {
    ready();
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  var isHome = !!$('[data-hero-leaf]');
  var started = false;
  function start() {
    if (started) return; started = true;
    ready();
    $$('.rv').forEach(function (el) {
      gsap.to(el, {opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: {trigger: el, start: 'top 88%', once: true}});
    });
    if (isHome) heroIntro();
    $$('.phead .h1, .phead .lead, .phead .eyebrow, .phead .crumbs').forEach(function (el, i) {
      gsap.fromTo(el, {opacity: 0, y: 30}, {opacity: 1, y: 0, duration: 1, delay: .15 + i * .08, ease: 'power3.out'});
    });
    $$('.phead .about-doors .door').forEach(function (el, i) {
      gsap.fromTo(el, {opacity: 0, y: 60}, {opacity: 1, y: 0, duration: 1.2, delay: .35 + i * .12, ease: 'power3.out'});
    });
    var pd = $('.pdp__stage .door');
    if (pd) gsap.fromTo(pd, {opacity: 0, y: 40}, {opacity: 1, y: 0, duration: 1.1, delay: .15, ease: 'power3.out'});
  }
  if (isHome) {
    var t0 = Date.now();
    var go = function () { setTimeout(start, Math.max(0, 1300 - (Date.now() - t0))); };
    if (doc.readyState === 'complete') go(); else window.addEventListener('load', go);
    setTimeout(start, 3200);
  } else start();

  function heroIntro() {
    var lines = $$('[data-hero-title] .ln > span');
    gsap.fromTo(lines, {yPercent: 110}, {yPercent: 0, duration: 1.2, stagger: .1, ease: 'power4.out', delay: .35});
    gsap.fromTo($$('[data-hero-fade]'), {opacity: 0, y: 24}, {opacity: 1, y: 0, duration: 1, stagger: .1, delay: .7, ease: 'power3.out'});
    gsap.fromTo('.hdoor', {opacity: 0, y: 40}, {opacity: 1, y: 0, duration: 1.4, delay: .3, ease: 'power3.out'});
  }

  if (isHome) {
    var mm = gsap.matchMedia();
    mm.add('(min-width: 0px)', function () {
      var tl = gsap.timeline({defaults: {ease: 'none'}, scrollTrigger: {trigger: '.hero', start: 'top top', end: '+=110%', scrub: .6, pin: true, anticipatePin: 1}});
      tl.fromTo('[data-hero-leaf]', {rotateY: -9}, {rotateY: -82, duration: 1, immediateRender: false}, 0)
        .to('[data-hero-shade]', {opacity: .85, duration: 1}, 0)
        .to('[data-hero-glow]', {opacity: 1, duration: 1}, 0)
        .to('[data-hero-spill]', {opacity: 1, duration: .8}, .2)
        .to('.hero__copy', {opacity: .25, duration: 1}, .2)
        .to('.hdoor', {scale: 1.06, duration: 1}, 0);
    });

    // anatomy: layers separate as you scroll
    var layers = $$('[data-layers] .layer');
    var items = $$('[data-anat-list] li');
    if (layers.length) {
      $('[data-anat-list]').classList.add('js');
      var at = gsap.timeline({scrollTrigger: {trigger: '#security', start: 'top 65%', end: 'bottom 70%', scrub: .8,
        onUpdate: function (s) { var k = Math.min(items.length - 1, Math.floor(s.progress * items.length)); items.forEach(function (li, i) { li.classList.toggle('on', i <= k); }); }}});
      layers.forEach(function (l, i) {
        var n = +l.dataset.l; // 1 front ... 5 back
        at.to(l, {z: (3 - n) * 70, duration: 1}, 0);
        at.to($('.layer__lbl', l), {opacity: 1, duration: .4}, .5 + i * .08);
      });
      at.to('[data-layers]', {rotateY: -48, rotateX: 12, duration: 1}, 0);
    }

    // steps bars
    $$('.step__bar').forEach(function (b, i) {
      gsap.to(b, {scaleX: 1, duration: 1.1, ease: 'power3.inOut', delay: i * .18, scrollTrigger: {trigger: '[data-steps]', start: 'top 80%', once: true}});
    });
    // parallax image
    $$('[data-parallax]').forEach(function (img) {
      gsap.fromTo(img, {yPercent: -5}, {yPercent: 5, ease: 'none', scrollTrigger: {trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true}});
    });
  }
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
