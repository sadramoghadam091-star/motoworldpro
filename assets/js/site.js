/* MotoWorldPro — هسته مشترک سایت (لوکال، بدون وابستگی خارجی) */

const MWP = (() => {
  const K = { custom: 'mwp_custom', edits: 'mwp_global_edits', favs: 'mwp_favs', cmp: 'mwp_cmp', cfg: 'mwp_cfg' };
  const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  const cfg = () => Object.assign({ unit: 'IRR', usd: 60, eur: 66 }, read(K.cfg, {}));
  const saveCfg = c => write(K.cfg, c);

  function allBikes() {
    const edits = read(K.edits, {});
    const custom = read(K.custom, []);
    const base = BIKES.map(b => (edits[b.id] ? Object.assign({}, b, edits[b.id]) : b));
    const ids = new Set(base.map(b => b.id));
    return base.concat(custom.filter(b => !ids.has(b.id)));
  }
  const byId = id => allBikes().find(b => b.id === id);
  const brandName = id => (BRANDS.find(b => b.id === id) || { name: id }).name;
  const brandEn = id => (BRANDS.find(b => b.id === id) || { en: id }).en;
  const catName = id => (CATS.find(c => c.id === id) || { name: id }).name;
  const FUEL_SYS = { efi: 'انژکتور', carb: 'کاربراتور', both: 'کاربراتور / انژکتور' };
  const fuelSysName = id => FUEL_SYS[id] || 'نامشخص';

  const isFav = id => read(K.favs, []).includes(id);
  function toggleFav(id) {
    let f = read(K.favs, []);
    f = f.includes(id) ? f.filter(x => x !== id) : f.concat(id);
    write(K.favs, f); return f.includes(id);
  }
  const cmpList = () => read(K.cmp, []);
  function toggleCmp(id) {
    let f = cmpList();
    if (f.includes(id)) f = f.filter(x => x !== id);
    else { if (f.length >= 4) { toast('حداکثر ۴ موتور را می‌توان مقایسه کرد'); return f; } f = f.concat(id); }
    write(K.cmp, f); return f;
  }

  const digits = s => (s === null || s === undefined || s === '') ? '—' : String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const nf = n => digits(Number(n).toLocaleString('en-US')).replace(/,/g, '٬');

  const UNITS = { IRR: { l: 'تومان', r: 1 }, USD: { l: 'دلار', r: 1 }, EUR: { l: 'یورو', r: 1 } };
  function priceText(b) {
    const c = cfg();
    const p = b.prices || {};
    const val = p.market != null ? p.market : (p.factory != null ? p.factory : null);
    if (val == null) return null;
    let v = c.unit === 'IRR' ? val : (c.unit === 'USD' ? val / (c.usd * 10) : val / (c.eur * 10));
    if (c.unit !== 'IRR') v = Math.round(v);
    return nf(v) + ' ' + UNITS[c.unit].l;
  }
  const hasPrice = b => b.prices && (b.prices.market != null || b.prices.factory != null);

  /* ---------- تصویر برداری موتور (بر اساس دسته و رنگ) ---------- */
  function bikeArt(color, cat) {
    const c = color || '#ffe23d';
    const lumOf = h => { const n = parseInt(h.slice(1), 16); return 0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255); };
    const outline = (/^#[0-9a-f]{6}$/i.test(c) && lumOf(c) < 70) ? 'rgba(255,255,255,.5)' : 'rgba(0,0,0,.35)';
    const dark = '#0e1015';
    const parts = { sp: '', sc: '', off: '' };
    const wheel = (x, y, knob) => `
      <g>
        <circle cx="${x}" cy="${y}" r="44" fill="none" stroke="${dark}" stroke-width="15"/>
        <circle cx="${x}" cy="${y}" r="44" fill="none" stroke="#2c333f" stroke-width="11" ${knob ? 'stroke-dasharray="4 6"' : ''}/>
        <circle cx="${x}" cy="${y}" r="29" fill="none" stroke="${c}" stroke-width="4" opacity=".92"/>
        <circle cx="${x}" cy="${y}" r="9" fill="${c}" opacity=".9"/>
        ${[0, 60, 120, 180, 240, 300].map(a => `<line x1="${x}" y1="${y}" x2="${x + 27 * Math.cos(a * Math.PI / 180)}" y2="${y + 27 * Math.sin(a * Math.PI / 180)}" stroke="${c}" stroke-width="2" opacity=".55"/>`).join('')}
      </g>`;

    const bodyByCat = {
      sport: `
        <path d="M118 152 L162 116 L252 110 L300 138 L288 170 L146 172 Z" fill="${c}" opacity=".95"/>
        <path d="M150 117 L186 92 L248 90 L276 114 L244 119 Z" fill="${c}"/>
        <path d="M86 118 L150 116 L158 100 L96 104 Z" fill="${c}" opacity=".9"/>
        <path d="M182 128 h58 v36 h-58 z" fill="#2a3038"/>
        <rect x="150" y="168" width="130" height="10" rx="5" fill="#1a1e25"/>`,
      naked: `
        <path d="M150 118 L188 94 L246 92 L272 114 L242 120 Z" fill="${c}"/>
        <path d="M96 122 L150 117 L156 102 L106 106 Z" fill="${c}"/>
        <path d="M178 126 h56 v40 h-56 z" fill="#2a3038"/>
        <path d="M170 118 L200 100 L214 108 L188 132 Z" fill="${c}" opacity=".8"/>
        <rect x="152" y="166" width="122" height="10" rx="5" fill="#1a1e25"/>`,
      adventure: `
        <path d="M140 118 L184 86 L250 84 L280 110 L244 116 Z" fill="${c}"/>
        <path d="M92 114 L146 110 L152 94 L102 98 Z" fill="${c}"/>
        <path d="M176 120 h60 v42 h-60 z" fill="#2a3038"/>
        <path d="M262 106 L300 62 L316 66 L288 108 Z" fill="#20262f"/>
        <path d="M108 150 L266 150 L262 162 L112 162 Z" fill="#1a1e25"/>`,
      offroad: `
        <path d="M150 108 L186 78 L242 78 L264 100 L238 106 Z" fill="${c}"/>
        <path d="M100 104 L148 100 L152 88 L108 92 Z" fill="${c}"/>
        <path d="M180 112 h52 v34 h-52 z" fill="#2a3038"/>
        <path d="M262 96 L296 52 L310 56 L286 100 Z" fill="#20262f"/>
        <path d="M266 152 L300 116 L316 122 L286 158 Z" fill="${c}" opacity=".85"/>`,
      cruiser: `
        <path d="M110 132 L164 122 L232 118 L262 130 L246 146 L128 150 Z" fill="${c}"/>
        <path d="M104 120 L152 116 L158 100 L112 104 Z" fill="${c}" opacity=".9"/>
        <path d="M176 124 h64 v44 h-64 z" fill="#2a3038"/>
        <path d="M182 128 h56 v14 h-56 z" fill="#3a424e"/>
        <rect x="140" y="164" width="140" height="10" rx="5" fill="#1a1e25"/>`,
      scooter: `
        <path d="M112 118 L160 112 L210 148 L292 148 L302 132 L316 136 L306 162 L206 164 L150 130 L120 138 Z" fill="${c}"/>
        <path d="M258 130 L286 74 L308 78 L300 132 Z" fill="${c}"/>
        <path d="M100 112 L156 106 L162 92 L110 96 Z" fill="${c}" opacity=".9"/>
        <path d="M240 130 h56 v26 h-56 z" fill="#2a3038"/>`,
      pakdashti: `
        <path d="M144 116 L184 92 L236 90 L258 110 L234 116 Z" fill="${c}"/>
        <path d="M104 116 L150 111 L156 98 L112 102 Z" fill="${c}"/>
        <path d="M174 120 h50 v34 h-50 z" fill="#2a3038"/>
        <rect x="150" y="162" width="112" height="9" rx="4" fill="#1a1e25"/>`
    };
    const body = bodyByCat[cat] || bodyByCat.naked;
    const wheelSize = 44;
    const y = cat === 'offroad' || cat === 'adventure' ? 176 : 172;
    const fork = cat === 'offroad' || cat === 'adventure'
      ? `<line x1="316" y1="${y}" x2="290" y2="80" stroke="#39414d" stroke-width="9" stroke-linecap="round"/>`
      : `<line x1="312" y1="${y}" x2="288" y2="96" stroke="#39414d" stroke-width="9" stroke-linecap="round"/>`;
    const bar = cat === 'scooter' || cat === 'pakdashti'
      ? `<path d="M286 92 q16 -6 26 4" stroke="#39414d" stroke-width="7" fill="none" stroke-linecap="round"/>`
      : `<path d="M288 90 q-24 -6 -36 6" stroke="#39414d" stroke-width="7" fill="none" stroke-linecap="round"/>`;

    return `<svg class="bike" viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg" role="img">
      <ellipse cx="210" cy="${y + 6}" rx="150" ry="14" fill="#000" opacity=".5"/>
      <line x1="100" y1="${y}" x2="${cat === 'scooter' ? 200 : 196}" y2="${y - 14}" stroke="#2b323c" stroke-width="9" stroke-linecap="round"/>
      ${wheel(100, y, cat === 'offroad')}
      ${wheel(320, y, cat === 'offroad')}
      ${fork}
      ${bar}
      <g stroke="${outline}" stroke-width="1.3" stroke-linejoin="round">${body}</g>
      <path d="M262 174 h44" stroke="#4a525e" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
  }

  /* ---------- عکس‌های لوکال (منبع: Wikimedia Commons — جزئیات در CREDITS.md) ---------- */
  const PHOTOS = new Set((window.MWP_PHOTOS && window.MWP_PHOTOS.length)
    ? window.MWP_PHOTOS
    : []);
  const photo = b => PHOTOS.has(b.id) ? 'assets/img/' + b.id + '.jpg' : null;

  // روشن‌ترین رنگ مدل را برای تصویر برداری انتخاب می‌کند (مشکی روی پس‌زمینه تیره دیده نمی‌شود)
  function pickColor(b) {
    const cs = (b.colors || []).map(c => c.e).filter(e => /^#[0-9a-f]{6}$/i.test(e));
    if (!cs.length) return '#ffe23d';
    const lum = h => { const n = parseInt(h.slice(1), 16); return 0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255); };
    const best = cs.slice().sort((a, b2) => lum(b2) - lum(a))[0];
    return lum(best) < 70 ? '#ffe23d' : best;
  }

  /* ---------- کارت موتور ---------- */
  function card(b) {
    const col = pickColor(b);
    const p = priceText(b);
    const ph = photo(b);
    return `<article class="bcard">
      <a href="bike.html?id=${encodeURIComponent(b.id)}" style="display:block">
        <div class="bcard-img${ph ? ' has-photo' : ''}">
          <span class="cat-tag">${catName(b.cat)}</span>
          ${ph ? `<img class="bphoto" src="${ph}" alt="${brandName(b.brand)} ${b.model}" loading="lazy">`
                : `<span class="glow" style="background:${col}"></span>${bikeArt(col, b.cat)}`}
        </div>
      </a>
      <button class="fav ${isFav(b.id) ? 'on' : ''}" data-fav="${b.id}" title="افزودن به علاقه‌مندی‌ها">♥</button>
      <div class="bcard-body">
        <div class="bcard-head">
          <div>
            <h3>${brandName(b.brand)} ${b.model}</h3>
            <div class="brand-ln">${brandEn(b.brand)} • ${digits(b.cc)} سی‌سی</div>
            <span class="fuel-tag ${b.fuelSys || ''}">${b.fuelSys === 'both' ? 'کاربراتور + انژکتور' : (b.fuelSys === 'carb' ? 'کاربراتور' : (b.fuelSys === 'efi' ? 'انژکتور' : 'سیستم سوخت نامشخص'))}</span>
          </div>
          <span class="year-chip">${digits(b.year)}</span>
        </div>
        <div class="swatches">${(b.colors || []).slice(0, 4).map(x => `<span class="sw" style="background:${x.e}" title="${x.n}"></span>`).join('')}</div>
        <div class="specs-mini">
          <div class="sm"><b>${digits(b.cc)}</b><span>سی‌سی</span></div>
          <div class="sm"><b>${digits(b.hp)}</b><span>اسب بخار</span></div>
          <div class="sm"><b>${digits(b.fuel)}</b><span>لیتر/۱۰۰km</span></div>
        </div>
        <div class="bcard-foot">
          <div class="price-ln">${p ? `<b>${p}</b>` : `<span class="na">قیمت ثبت نشده</span>`}</div>
          <a class="btn btn-y btn-s" href="bike.html?id=${encodeURIComponent(b.id)}">مشخصات</a>
        </div>
      </div>
    </article>`;
  }

  /* ---------- هدر و فوتر ---------- */
  const NAV = [
    ['index.html', 'صفحه اصلی'],
    ['specs.html', 'مشخصات موتورها'],
    ['colors.html', 'رنگ‌بندی‌ها'],
    ['prices.html', 'قیمت‌ها'],
    ['compare.html', 'مقایسه'],
    ['admin.html', 'پنل مدیریت'],
    ['about.html', 'درباره ما']
  ];

  function mountHeader(active) {
    const host = document.getElementById('hdr');
    if (!host) return;
    host.innerHTML = `<header class="topbar"><div class="topbar-in">
      <a class="logo" href="index.html">
        <span class="logo-mark"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 18h3l2-4h4l1.5 3H19a2 2 0 1 0 0-4h-2l-3-3H9l1 3H7a2 2 0 0 0-2 2v3z"/><circle cx="5" cy="18" r="2"/></svg></span>
        <span>MotoWorldPro<small>مرجع کامل اطلاعات موتورهای جهان</small></span>
      </a>
      <nav class="nav" id="nav">${NAV.map(([h, t]) => `<a href="${h}" class="${h === active ? 'on' : ''}">${t}</a>`).join('')}</nav>
      <div class="search-top">
        <input id="q" type="search" placeholder="جستجوی موتور..." aria-label="جستجو">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      </div>
      <button class="burger" id="burger" aria-label="منو">☰</button>
    </div></header>`;
    const nav = host.querySelector('#nav');
    host.querySelector('#burger').onclick = () => nav.classList.toggle('open');
    host.querySelector('#q').addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.value.trim()) location.href = 'specs.html?q=' + encodeURIComponent(e.target.value.trim());
    });
  }

  function mountFooter() {
    const host = document.getElementById('ftr');
    if (!host) return;
    host.innerHTML = `<footer><div class="wrap">
      <div class="foot-grid">
        <div>
          <div class="logo" style="margin-bottom:10px"><span class="logo-mark"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 18h3l2-4h4l1.5 3H19a2 2 0 1 0 0-4h-2l-3-3H9l1 3H7a2 2 0 0 0-2 2v3z"/><circle cx="5" cy="18" r="2"/></svg></span><span>MotoWorldPro</span></div>
          <p class="small muted" style="max-width:34ch">همراه شما در انتخاب بهترین موتور دنیا؛ مشخصات فنی، رنگ‌بندی، قیمت و مقایسه — همه در یک‌جا.</p>
        </div>
        <div><h5>دسترسی سریع</h5>
          <a href="specs.html">بانک اطلاعات موتورها</a><a href="colors.html">گالری رنگ‌بندی</a>
          <a href="prices.html">قیمت‌ها</a><a href="compare.html">مقایسه موتورها</a></div>
        <div><h5>دسته‌بندی</h5>
          <a href="specs.html?cat=sport">موتورهای اسپرت</a><a href="specs.html?cat=scooter">اسکوترها</a>
          <a href="specs.html?cat=pakdashti">موتورهای پاکشتی</a><a href="specs.html?cat=adventure">ادونچر</a></div>
        <div><h5>منابع و اعتبار</h5>
          <a href="about.html">درباره داده‌ها</a><a href="admin.html">پنل مدیریت</a>
          <a href="prices.html">منبع و تاریخ قیمت</a></div>
      </div>
      <div class="copy"><span>© ۲۰۲۶ MotoWorldPro — همه اطلاعات از کاتالوگ رسمی سازندگان.</span><span>سازنده: محمد صدرا مقدم</span><span>ساخته‌شده به‌صورت لوکال • بدون نمایش قیمت ساختگی</span></div>
    </div></footer>`;
  }

  function toast(msg) {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._tm); t._tm = setTimeout(() => t.classList.remove('on'), 2400);
  }

  function bindFavs(root = document) {
    root.querySelectorAll('[data-fav]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        const on = toggleFav(btn.dataset.fav);
        btn.classList.toggle('on', on);
        toast(on ? 'به علاقه‌مندی‌ها اضافه شد' : 'از علاقه‌مندی‌ها حذف شد');
      });
    });
  }

  function reveal() {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    els.forEach(el => io.observe(el));
  }

  function init(active) {
    mountHeader(active); mountFooter(); reveal(); bindFavs();
  }

  return {    allBikes, byId, brandName, brandEn, catName, fuelSysName, FUEL_SYS, isFav, toggleFav, cmpList, toggleCmp,
    digits, nf, cfg, saveCfg, priceText, hasPrice, bikeArt, card, photo, pickColor, toast, init, bindFavs, UNITS };
})();
