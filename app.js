/* الأقصى لتجارة الزينة — كتالوج (app.js) */
(function () {
  'use strict';

  /* ---------- أيقونات خطية (بديل الصور) ---------- */
  var G = '#B78A22', GL = '#8C6A16';
  function waNum() { var st = (state.data && state.data.store) || {}; return digits(st.whatsapp || ''); }
  var ICONS = {
    curtain: '<g stroke="' + G + '" stroke-width="2.2" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M10 17h44v25c-3.7 5-7.4 5-11 0-3.7 5-7.4 5-11 0-3.7 5-7.4 5-11 0-3.7 5-7.4 5-11 0z" fill="rgba(217,178,76,.12)"/><path d="M6 17h52"/><circle cx="6" cy="17" r="2.4" fill="' + GL + '" stroke="none"/><circle cx="58" cy="17" r="2.4" fill="' + GL + '" stroke="none"/><path d="M21 19v22" stroke-opacity=".45"/><path d="M32 19v22" stroke-opacity=".45"/><path d="M43 19v22" stroke-opacity=".45"/></g>',
    crescent: '<g stroke="' + G + '" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M38 12a22 22 0 1 0 0 40 26 26 0 1 1 0-40z" fill="rgba(217,178,76,.10)"/><path d="M48 22l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6-4.4-4.2 6-.8z" fill="' + GL + '" stroke="none"/></g>',
    medal: '<g stroke="' + G + '" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M24 10l8 16"/><path d="M40 10l-8 16"/><circle cx="32" cy="38" r="14" fill="rgba(217,178,76,.10)"/><path d="M32 30l2.3 5 5.4.7-3.9 3.7 1 5.3-4.8-2.7-4.8 2.7 1-5.3-3.9-3.7 5.4-.7z" fill="' + GL + '" stroke="none"/></g>',
    led: '<g stroke="' + G + '" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M8 40c8-16 20-16 24-2s16 12 24-4"/><circle cx="10" cy="22" r="2.6" fill="' + GL + '" stroke="none"/><circle cx="17" cy="22" r="2.6" fill="' + GL + '" stroke="none"/><circle cx="24" cy="22" r="2.6" fill="' + GL + '" stroke="none"/><circle cx="31" cy="28" r="2.6" fill="' + GL + '" stroke="none"/><circle cx="38" cy="28" r="2.6" fill="' + GL + '" stroke="none"/><circle cx="45" cy="22" r="2.6" fill="' + GL + '" stroke="none"/><circle cx="52" cy="22" r="2.6" fill="' + GL + '" stroke="none"/><path d="M8 48h48" stroke-opacity=".35"/></g>',
    crystal: '<g stroke="' + G + '" stroke-width="2.2" fill="rgba(217,178,76,.10)" stroke-linejoin="round"><path d="M32 8l16 12-6 34H22l-6-34z"/><path d="M32 8l-8 14 8 32 8-32z" fill="none"/><path d="M12 22h40" fill="none"/><path d="M24 22l8-14 8 14" fill="none"/></g>',
    fabric: '<g stroke="' + G + '" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M8 18c8-6 16-6 24 0s16 6 24 0"/><path d="M8 32c8-6 16-6 24 0s16 6 24 0"/><path d="M8 46c8-6 16-6 24 0s16 6 24 0" stroke-opacity=".5"/></g>',
    roll: '<g stroke="' + G + '" stroke-width="2.2" fill="none" stroke-linecap="round"><rect x="10" y="22" width="40" height="24" rx="12"/><ellipse cx="18" cy="34" rx="5" ry="12"/><ellipse cx="18" cy="34" rx="1.6" ry="4" fill="' + GL + '" stroke="none"/><path d="M50 34h6"/></g>',
    lantern: '<g stroke="' + G + '" stroke-width="2.2" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M32 5v7"/><path d="M23 12h18"/><path d="M19 19h26l4 22-9 11H24l-9-11z" fill="rgba(199,154,43,.12)"/><path d="M25 21v30M39 21v30" stroke-opacity=".38"/><path d="M22 41h20"/><path d="M26 52h12"/><path d="M28 58h8"/></g>',
    box: '<g stroke="' + G + '" stroke-width="2.2" fill="none" stroke-linejoin="round"><rect x="12" y="27" width="40" height="25" rx="4" fill="rgba(199,154,43,.10)"/><rect x="10" y="17" width="44" height="11" rx="3"/><path d="M32 17v35"/><path d="M32 17c-7-11-19-6-12 0M32 17c7-11 19-6 12 0"/></g>',
    branch: '<g stroke="' + G + '" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M32 56V12"/><path d="M32 25c-8 0-14-4-16-10 8-2 14 2 16 10z" fill="rgba(199,154,43,.12)"/><path d="M32 37c8 0 14-4 16-10-8-2-14 2-16 10z" fill="rgba(199,154,43,.12)"/><path d="M32 49c-8 0-14-4-16-10 8-2 14 2 16 10z" fill="rgba(199,154,43,.12)"/></g>',
    star: '<g stroke="' + G + '" stroke-width="2.2" fill="rgba(217,178,76,.10)" stroke-linejoin="round"><path d="M32 8l7 17 18 1.6-13.6 12 4.4 18-15.8-9.4L16.2 56.6l4.4-18L7 26.6 25 25z"/></g>'
  };
  var WA_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.7 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5 0-.2 0-.3-.1-.5-.1-.2-.7-1.6-.9-2.2-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 1.9 3 4.7 4.1 2.3 1 2.8.8 3.3.7.5 0 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3 0-.1-.1-.2-.2-.3z"/><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3.1 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3C4 15 3.6 13.5 3.6 12 3.6 7.4 7.4 3.6 12 3.6s8.4 3.8 8.4 8.4-3.8 8.2-8.4 8.2z"/></svg>';

  var WA_MINI = '<svg class="wam" viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.7 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5 0-.2 0-.3-.1-.5-.1-.2-.7-1.6-.9-2.2-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 1.9 3 4.7 4.1 2.3 1 2.8.8 3.3.7.5 0 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3 0-.1-.1-.2-.2-.3z"/><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3.1 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3C4 15 3.6 13.5 3.6 12 3.6 7.4 7.4 3.6 12 3.6s8.4 3.8 8.4 8.4-3.8 8.2-8.4 8.2z"/></svg>';
  var CART_ICON = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16l-1.4 12.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8z"/><path d="M8.5 7V5.6a3.5 3.5 0 0 1 7 0V7"/><path d="M12 12v5M9.5 14.5h5"/></svg>';
  function catIcon(cat, name) {
    var c = String(name || '') + ' ' + String(cat || '');
    if (/فانوس|تلفزيون زيت|تليفزيون/.test(c)) return ICONS.lantern;
    if (/ستائر|ستار/.test(c)) return ICONS.curtain;
    if (/هلال/.test(c)) return ICONS.crescent;
    if (/ميدال/.test(c)) return ICONS.medal;
    if (/ليد|LED|led/.test(c)) return ICONS.led;
    if (/سريا|كريستال/.test(c)) return ICONS.crystal;
    if (/فروع|فرع/.test(c)) return ICONS.branch;
    if (/بوكس|هدايا/.test(c)) return ICONS.box;
    if (/قماش|مشمع|كوشن|سجاد/.test(c)) return ICONS.fabric;
    if (/نجم/.test(c)) return ICONS.star;
    return ICONS.star;
  }
  function thumb(item, cls) {
    var ph = '<svg viewBox="0 0 64 64">' + catIcon(item.cat, item.name) + '</svg>';
    if (item.photos && item.photos.length) {
      return '<div class="' + cls + '"><img src="' + esc(item.photos[0]) + '" alt="' + esc(item.name) + '" loading="lazy" onerror="this.parentNode.innerHTML=this.dataset.ph" data-ph="' + esc(ph) + '"></div>';
    }
    return '<div class="' + cls + '">' + ph + '</div>';
  }

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* أسماء فيها موديل لاتيني أو أرقام مركبة: نعزلها LTR عشان اتجاه الصفحة ما يقلبهاش */
  var LRI = '\u2066', PDI = '\u2069';
  function codeToken(w) { return /[A-Za-z]|[0-9][-\/]/.test(w); }
  function nameHtml(name) {
    return String(name == null ? '' : name).split(' ').map(function (w) {
      return codeToken(w) ? '<bdi dir="ltr">' + esc(w) + '</bdi>' : esc(w);
    }).join(' ');
  }
  function nameText(name) {
    return String(name == null ? '' : name).split(' ').map(function (w) {
      return codeToken(w) ? LRI + w + PDI : w;
    }).join(' ');
  }
  function fmt(n) {
    var x = Number(n) || 0;
    return Number.isInteger(x) ? x.toLocaleString('en-US') : x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function money(n) { return fmt(n) + ' <i>ج.م</i>'; }
  /* صنف لسه مالوش سعر: بيظهر «اطلب السعر» بدل الرقم، وما ينفعش يتحط في السلة. */
  function hasPrice(it) {
    return !!it && it.price !== null && it.price !== undefined && it.price !== '' && Number(it.price) > 0;
  }
  function priceHtml(it) { return hasPrice(it) ? money(it.price) : 'اطلب السعر'; }
  function uid() { return 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function store(k, v) {
    try {
      if (v === undefined) { var raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : null; }
      if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { }
    return null;
  }
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }
  function digits(num) { return String(num || '').replace(/\D/g, ''); }
  function waLink(num, text) {
    var base = 'https://wa.me/' + digits(num);
    return text ? base + '?text=' + encodeURIComponent(text) : base;
  }

  /* ---------- الحالة ---------- */
  var state = {
    data: null,
    cart: store('aqsa.cart') || {},          // {itemId: qty}
    notes: store('aqsa.notes') || '',
    filter: { q: '', cat: 'الكل' },
    photo: 0
  };
  function saveCart() { store('aqsa.cart', state.cart); paintBadge(); }

  function items() { return (state.data && state.data.items) || []; }
  function item(id) { return items().filter(function (i) { return i.id === id; })[0]; }
  function isAvailable(it) {
    if (!it || it.hidden) return false;
    return it.inStock !== false;
  }
  function categories() {
    var set = [];
    (state.data && state.data.categories || []).forEach(function (c) { if (set.indexOf(c) < 0) set.push(c); });
    items().forEach(function (i) { if (i.cat && set.indexOf(i.cat) < 0) set.push(i.cat); });
    return set;
  }
  function cartCount() { var n = 0; for (var k in state.cart) n += state.cart[k]; return n; }
  function cartLines() {
    var out = [];
    for (var k in state.cart) {
      var it = item(k); if (!it) continue;
      out.push({ item: it, qty: state.cart[k] });
    }
    return out;
  }
  function cartTotal() {
    return cartLines().reduce(function (s, l) {
      return s + (hasPrice(l.item) ? Number(l.item.price) * l.qty : 0);
    }, 0);
  }
  function cartAskCount() { return cartLines().filter(function (l) { return !hasPrice(l.item); }).length; }

  function addToCart(id) {
    var it = item(id); if (!it) return;
    if (!isAvailable(it)) { toast('الصنف ده غير متاح دلوقتي'); return; }
    state.cart[id] = (state.cart[id] || 0) + 1;
    saveCart(); toast('اتضاف للسلة · ' + it.name);
    if (location.hash.indexOf('#/cart') === 0) render();
  }
  function setQty(id, q) {
    if (q <= 0) delete state.cart[id]; else state.cart[id] = q;
    saveCart(); render();
  }

  /* ---------- الهيدر ---------- */
  function paintBadge() {
    var b = $('#cartbadge'); if (!b) return;
    var n = cartCount();
    b.textContent = n; if (n) b.removeAttribute('hidden'); else b.setAttribute('hidden', '');
  }
  var LOGO_SVG = 'assets/logo.svg', LOGO_PNG = 'assets/logo.png';
  function logoImg(cls) {
    return '<img class="' + cls + '" src="' + LOGO_SVG + '" alt="' + esc((state.data && state.data.store && state.data.store.name) || 'الأقصى لتجارة الزينة') + '" onerror="this.onerror=null;this.src=\'' + LOGO_PNG + '\'">';
  }
  function paintTop() {
    var d = state.data || { store: { name: 'الأقصى لتجارة الزينة', tagline: '' } };
    var s = d.store || {};
    var num = waNum();
    var shown = s.phoneDisplay || '01556655803';
    var numLink = num ? '<a class="hnum" href="' + waLink(num) + '" target="_blank" rel="noopener" aria-label="واتساب ' + esc(shown) + '">' + WA_MINI + esc(shown) + '</a>' : '';
    $('#topbar').innerHTML =
      '<div class="lcol"><a class="logo" href="#/" aria-label="الرئيسية">' + logoImg('logoimg') + '</a>' + numLink + '</div>' +
      '<div class="brand"><h1>' + esc(s.name || 'الأقصى لتجارة الزينة') + '</h1><span>' + esc(s.tagline || 'زينة رمضان · جملة وقطاعي') + '</span></div>' +
      '<a class="hicon" href="#/cart" aria-label="السلة"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="' + G + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16l-1.4 12.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8z"/><path d="M8.5 7V5.6a3.5 3.5 0 0 1 7 0V7"/></svg><i class="badge" id="cartbadge" hidden>0</i></a>';
    paintBadge();
    $('#foot').innerHTML =
      '<div class="fcol">' + logoImg('flogo') +
      (num ? '<a class="fnum" href="' + waLink(num) + '" target="_blank" rel="noopener">' + WA_MINI + esc(shown) + '</a>' : '') +
      '<span class="fnote">' + esc(s.name || 'الأقصى لتجارة الزينة') + (s.phoneNote ? ' · ' + esc(s.phoneNote) : '') + '</span></div>';
  }

  /* ---------- الصفحة الرئيسية ---------- */
  function renderHome() {
    var list = items().filter(function (i) { return !i.hidden; });
    var q = state.filter.q.trim().toLowerCase();
    var cat = state.filter.cat;
    var shown = list.filter(function (i) {
      var okCat = cat === 'الكل' || i.cat === cat;
      var okQ = !q || (String(i.name) + ' ' + String(i.desc || '') + ' ' + String(i.cat || '')).toLowerCase().indexOf(q) >= 0;
      return okCat && okQ;
    });
    var chips = ['الكل'].concat(categories()).map(function (c) {
      return '<button class="chip' + (c === cat ? ' on' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');
    var cards = shown.map(function (i) {
      var av = isAvailable(i);
      return '<article class="card">' +
        '<a href="#/p/' + encodeURIComponent(i.id) + '">' + thumb(i, 'thumb') + '</a>' +
        (i.cat ? '<span class="tag">' + esc(i.cat) + '</span>' : '') +
        (av ? '' : '<div class="off"><span>غير متاح</span></div>') +
        '<a class="cname" href="#/p/' + encodeURIComponent(i.id) + '">' + nameHtml(i.name) + '</a>' +
        '<div class="crow">' + (hasPrice(i)
          ? '<span class="price">' + money(i.price) + '</span><span class="unit">/ قطعة</span>'
          : '<span class="price">اطلب السعر</span>') + '</div>' +
        '<button class="add" data-add="' + esc(i.id) + '"' + ((av && hasPrice(i)) ? '' : ' disabled') + '>' + (hasPrice(i) ? '+ أضف للسلة' : 'اطلب السعر') + '</button>' +
        '</article>';
    }).join('');
    $('#app').innerHTML =
      '<div class="search"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#A08A66" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>' +
      '<input id="q" type="search" inputmode="search" placeholder="ابحث عن صنف… فانوس، ستارة، ليد" value="' + esc(state.filter.q) + '">' +
      (state.filter.q ? '<button id="qclear" aria-label="مسح"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#A08A66" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' : '') +
      '</div>' +
      '<div class="chips">' + chips + '</div>' +
      '<div class="sec"><h2>' + (q || cat !== 'الكل' ? 'نتيجة البحث' : 'الأصناف') + '</h2><span>' + shown.length + ' صنف · الأسعار بالجنيه</span></div>' +
      (shown.length ? '<div class="grid">' + cards + '</div>'
        : '<div class="empty"><b>مفيش صنف بالاسم ده</b>جرّب كلمة تانية أو اختار قسم مختلف</div>');

    var qi = $('#q');
    if (qi) {
      qi.addEventListener('input', function () {
        state.filter.q = qi.value;
        var pos = qi.selectionStart;
        renderHome();
        var nq = $('#q'); if (nq) { nq.focus(); try { nq.setSelectionRange(pos, pos); } catch (e) { } }
      });
    }
    var qc = $('#qclear'); if (qc) qc.addEventListener('click', function () { state.filter.q = ''; renderHome(); });
  }

  /* ---------- صفحة الصنف ---------- */
  function renderProduct(id) {
    var it = item(id);
    if (!it) { $('#app').innerHTML = '<div class="empty"><b>الصنف مش موجود</b><a href="#/" style="color:var(--gold)">رجوع للكتالوج</a></div>'; return; }
    var av = isAvailable(it);
    var photos = (it.photos || []).slice(0, 12);
    var idx = Math.min(state.photo, Math.max(photos.length - 1, 0));
    var heroInner = photos.length
      ? '<img src="' + esc(photos[idx]) + '" alt="' + esc(it.name) + '">'
      : '<svg viewBox="0 0 64 64">' + catIcon(it.cat, it.name) + '</svg>';
    var thumbs = photos.length > 1 ? '<div class="thumbs">' + photos.map(function (p, i) {
      return '<button class="th' + (i === idx ? ' on' : '') + '" data-photo="' + i + '"><img src="' + esc(p) + '" alt="" loading="lazy"></button>';
    }).join('') + '</div>' : '';
    var similar = items().filter(function (x) { return x.id !== it.id && !x.hidden && x.cat === it.cat; }).slice(0, 6);
    if (!similar.length) similar = items().filter(function (x) { return x.id !== it.id && !x.hidden; }).slice(0, 6);
    var sim = similar.length ? '<div class="sec" style="margin-top:18px"><h2>أصناف مشابهة</h2><a href="#/" style="font-size:12px;color:var(--gold)">شوف الكل</a></div><div class="grid">' + similar.map(function (i) {
      var a = isAvailable(i);
      return '<article class="card"><a href="#/p/' + encodeURIComponent(i.id) + '">' + thumb(i, 'thumb') + '</a>' +
        (i.cat ? '<span class="tag">' + esc(i.cat) + '</span>' : '') + (a ? '' : '<div class="off"><span>غير متاح</span></div>') +
        '<a class="cname" href="#/p/' + encodeURIComponent(i.id) + '">' + nameHtml(i.name) + '</a>' +
        '<div class="crow"><span class="price">' + priceHtml(i) + '</span></div></article>';
    }).join('') + '</div>' : '';

    var pmsg = (hasPrice(it)
      ? (av ? 'أنا عايز أطلب: ' : 'أنا عايز أعرف توفر: ') + it.name + ' (' + fmt(it.price) + ' ج.م)'
      : 'أنا عايز أعرف سعر: ' + it.name) + '\nمن كتالوج ' + ((state.data.store && state.data.store.name) || 'الأقصى لتجارة الزينة');
    var pnum = waNum();
    var phoneBtns = pnum ? '<a class="cta g" target="_blank" rel="noopener" href="' + waLink(pnum, pmsg) + '">' + WA_ICON + ' أرسل على واتساب</a>' : '';

    $('#app').innerHTML =
      '<div class="nav"><a class="back" href="#/" aria-label="رجوع"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="' + G + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></a><h2>تفاصيل الصنف</h2></div>' +
      '<div class="hero">' +
      (it.cat ? '<span class="pill">' + esc(it.cat) + '</span>' : '') +
      heroInner +
      (photos.length > 1 ? '<span class="gcnt">' + (idx + 1) + ' / ' + photos.length + '</span>' +
        '<button class="gnav r" data-goto="' + ((idx + 1) % photos.length) + '" aria-label="التالي"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="' + GL + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></button>' +
        '<button class="gnav l" data-goto="' + ((idx - 1 + photos.length) % photos.length) + '" aria-label="السابق"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="' + GL + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>' : '') +
      '</div>' + thumbs +
      '<h2 class="ptitle">' + nameHtml(it.name) + '</h2>' +
      '<div class="prow"><span class="big">' + priceHtml(it) + '</span>' +
      (av ? '<span class="stock"><b></b>متاح</span>' : '<span class="stock out"><b></b>غير متاح</span>') + '</div>' +
      '<div class="meta">' + (it.cat ? '<span>' + esc(it.cat) + '</span>' : '') + (it.meta || []).map(function (m) { return '<span>' + esc(m) + '</span>'; }).join('') + '</div>' +
      (it.desc ? '<div class="desc">' + esc(it.desc) + '</div>' : '') +
      '<div class="hr"></div>' +
      '<div class="btns">' +
      (av && hasPrice(it) ? '<button class="cta gold" data-add="' + esc(it.id) + '">' + CART_ICON + ' أضف للسلة</button>' : '') +
      phoneBtns +
      '</div>' +
      '<div class="note">' + (!hasPrice(it) ? 'السعر بيتحدد على واتساب — كلّمنا ونقولك السعر والتوفر'
        : (av ? 'تقدر تجمع كذا صنف في السلة وتبعتهم في رسالة واحدة' : 'الصنف ده خلص — كلّمنا على واتساب ونقولك إمتى يوصل')) + '</div>' +
      sim;

    $$('[data-photo]').forEach(function (b) {
      b.addEventListener('click', function () { state.photo = Number(b.getAttribute('data-photo')); renderProduct(id); });
    });
    $$('[data-goto]').forEach(function (b) {
      b.addEventListener('click', function () { state.photo = Number(b.getAttribute('data-goto')); renderProduct(id); });
    });
  }

  /* ---------- السلة ---------- */
  function renderCart() {
    var lines = cartLines();
    if (!lines.length) {
      $('#app').innerHTML = '<div class="empty"><svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="#A08A66" stroke-width="1.4"><path d="M4 7h16l-1.4 12.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8z"/><path d="M8.5 7V5.6a3.5 3.5 0 0 1 7 0V7"/></svg><b>السلة فاضية</b>اختار الأصناف اللي تعجبك وارجع هنا<button class="btn gold" style="margin-top:16px" onclick="location.hash=\'#/\'">شوف الأصناف</button></div>';
      return;
    }
    var total = cartTotal(), count = cartCount();

    var rows = lines.map(function (l) {
      var it = l.item, av = isAvailable(it);
      return '<div class="citem">' +
        '<a href="#/p/' + encodeURIComponent(it.id) + '">' + thumb(it, 'cth') + '</a>' +
        '<div class="cinfo"><b>' + nameHtml(it.name) + '</b><span>' + (hasPrice(it)
          ? '<em>' + fmt(it.price) + ' ج.م</em> للقطعة · الإجمالي ' + fmt(it.price * l.qty) + ' ج.م'
          : '<em>السعر عند الطلب</em>') + '</span>' + (av ? '' : ' <span style="color:#F0A8A8">· غير متاح</span>') + '</div>' +
        '<div class="qty"><button class="qb" data-dec="' + esc(it.id) + '" aria-label="أقل">−</button><span class="qn">' + l.qty + '</span><button class="qb" data-inc="' + esc(it.id) + '" aria-label="أكتر">+</button></div>' +
        '</div>';
    }).join('');

    $('#app').innerHTML =
      '<div class="nav"><a class="back" href="#/" aria-label="رجوع"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="' + G + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></a><h2>سلة الطلب</h2>' +
      '<button id="clear" style="margin-inline-start:auto;color:var(--muted);font-size:12px">مسح السلة</button></div>' +
      rows +
      '<textarea class="notes" id="notes" placeholder="ملاحظات على الطلب (اختياري) · مثال: العنوان بالتفصيل">' + esc(state.notes) + '</textarea>' +
      '<div class="csum">' +
      '<div class="srow"><span>عدد القطع</span><span>' + count + ' قطعة</span></div>' +
      '<div class="srow"><span>المجموع الفرعي</span><span>' + fmt(total) + ' ج.م</span></div>' +
      (cartAskCount() ? '<div class="srow"><span>أصناف بالسعر عند الطلب</span><span>' + cartAskCount() + '</span></div>' : '') +
      '<div class="srow tot"><span>الإجمالي</span><b>' + fmt(total) + ' ج.م</b></div>' +
      '</div>' +
      '<div class="btns" style="margin-top:10px"><button class="cta g" id="send">' + WA_ICON + ' أرسل على واتساب</button></div>' +
      '<div class="note">الرسالة بتوصل جاهزة: كل صنف وكميته وسعره، والإجمالي تحت</div>';

    $$('[data-inc]').forEach(function (b) { b.addEventListener('click', function () { var id = b.getAttribute('data-inc'); setQty(id, (state.cart[id] || 0) + 1); }); });
    $$('[data-dec]').forEach(function (b) { b.addEventListener('click', function () { var id = b.getAttribute('data-dec'); setQty(id, (state.cart[id] || 0) - 1); }); });
    var nt = $('#notes'); if (nt) nt.addEventListener('input', function () { state.notes = nt.value; store('aqsa.notes', nt.value); });
    var cl = $('#clear'); if (cl) cl.addEventListener('click', function () { state.cart = {}; saveCart(); renderCart(); });
    var sd = $('#send');
    if (sd) sd.addEventListener('click', function () {
      var lines2 = cartLines().filter(function (l) { return isAvailable(l.item); });
      if (!lines2.length) { toast('مفيش أصناف متاحة في السلة'); return; }
      var t = 'الطلب من كتالوج ' + ((state.data.store && state.data.store.name) || 'الأقصى لتجارة الزينة') + '\n';
      t += '------------------------\n';
      lines2.forEach(function (l, i) {
        t += (i + 1) + ') ' + nameText(l.item.name) + '\n';
        t += hasPrice(l.item)
          ? '    ' + l.qty + ' × ' + fmt(l.item.price) + ' = ' + fmt(l.item.price * l.qty) + ' ج.م\n'
          : '    ' + l.qty + ' × السعر عند الطلب\n';
      });
      t += '------------------------\n';
      t += 'الإجمالي: ' + fmt(lines2.reduce(function (s, l) { return s + (hasPrice(l.item) ? l.item.price * l.qty : 0); }, 0)) + ' ج.م';
      var ask = lines2.filter(function (l) { return !hasPrice(l.item); }).length;
      if (ask) t += '\n(وفي ' + ask + ' صنف سعره عند الطلب)';
      if (state.notes.trim()) t += '\nملاحظات: ' + state.notes.trim();
      var num = waNum();
      if (!num) { toast('مفيش رقم واتساب متسجل'); return; }
      window.open(waLink(num, t), '_blank');
    });
  }

  /* ---------- الراوتر ---------- */
  function route() {
    var h = location.hash || '#/';
    state.photo = 0;
    paintTop();
    if (h.indexOf('#/p/') === 0) { renderProduct(decodeURIComponent(h.slice(4))); window.scrollTo(0, 0); return; }
    if (h.indexOf('#/cart') === 0) { renderCart(); window.scrollTo(0, 0); return; }
    renderHome();
  }
  function render() { route(); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-add]') : null;
    if (a) { e.preventDefault(); addToCart(a.getAttribute('data-add')); return; }
    var c = e.target.closest ? e.target.closest('[data-cat]') : null;
    if (c) { state.filter.cat = c.getAttribute('data-cat'); renderHome(); }
  });

  window.addEventListener('hashchange', route);

  /* ---------- التشغيل ---------- */
  function boot() {
    fetch('data.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) {
        state.data = d;
        state.data.items = (d.items || []).map(function (i) {
          if (!i.id) i.id = uid();
          return i;
        });
        route();
      })
      .catch(function (err) {
        $('#app').innerHTML = '<div class="empty"><b>مش قادر أحمّل الأصناف</b>الملف data.json مش موجود أو فيه مشكلة.<br><small style="color:#7F92AC">' + esc(err.message) + '</small></div>';
      });
  }

  window.Catalog = {
    state: state, items: items, item: item, uid: uid, esc: esc, fmt: fmt, money: money,
    store: store, toast: toast, isAvailable: isAvailable, categories: categories,
    paintTop: paintTop, paintBadge: paintBadge, saveCart: saveCart, cartCount: cartCount,
    rerender: function () { route(); }, ICONS: ICONS, catIcon: catIcon, thumb: thumb, digits: digits, waLink: waLink
  };
  boot();
})();
