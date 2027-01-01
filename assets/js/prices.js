/* MotoWorldPro — قیمت‌های داینامیک (تولید خودکار با tools/update_prices.py) */
/* آخرین به‌روزرسانی: 11 دی 1405 */
(function () {
  var UPDATED = "11 دی 1405";
  var P = {
 "kawasaki-ninja-250": {
  "market": 2961604000,
  "source_market": "زوموتور"
 },
 "ktm-250-duke": {
  "market": 2351386000,
  "source_market": "زوموتور"
 },
 "piaggio-mp3-300": {
  "market": 5239968000,
  "source_market": "زوموتور"
 },
 "vespa-gts-300": {
  "market": 5956422000,
  "source_market": "زوموتور"
 },
 "piaggio-beverly-300": {
  "market": 4431835000,
  "source_market": "زوموتور"
 },
 "vespa-sprint-150": {
  "market": 3195758000,
  "source_market": "زوموتور"
 },
 "vespa-primavera-125": {
  "market": 3215474000,
  "source_market": "زوموتور"
 },
 "kavir-cdi125": {
  "market": 411312000,
  "source_market": "زوموتور"
 },
 "honda-adv-350": {
  "market": 4050000000,
  "source_market": "زوموتور"
 },
 "honda-pcx160": {
  "market": 1800000000,
  "source_market": "زوموتور"
 },
 "honda-vario-160": {
  "market": 1300000000,
  "source_market": "زوموتور"
 },
 "honda-click-160": {
  "market": 1400000000,
  "source_market": "زوموتور"
 },
 "yamaha-xmax-300": {
  "market": 3988000000,
  "source_market": "زوموتور"
 },
 "yamaha-aerox-155": {
  "market": 1438800000,
  "source_market": "زوموتور"
 },
 "yamaha-nmax155": {
  "market": 1381700000,
  "source_market": "زوموتور"
 },
 "yamaha-r15": {
  "market": 1688800000,
  "source_market": "زوموتور"
 },
 "yamaha-gear125": {
  "market": 625000000,
  "source_market": "زوموتور"
 },
 "sym-fx150": {
  "market": 860000000,
  "source_market": "زوموتور",
  "factory": 760000000,
  "source_factory": "باما"
 },
 "sym-clb125": {
  "market": 693100000,
  "source_market": "زوموتور",
  "factory": 695000000,
  "source_factory": "باما"
 },
 "tvs-ntorq125": {
  "market": 878900000,
  "source_market": "زوموتور"
 },
 "niroomotor-vego110": {
  "market": 493000000,
  "source_market": "زوموتور"
 },
 "tvs-hlx150": {
  "market": 542200000,
  "source_market": "زوموتور"
 },
 "niroomotor-aeroxcopy": {
  "market": 501600000,
  "source_market": "زوموتور"
 },
 "niroomotor-cl150": {
  "market": 388000000,
  "source_market": "زوموتور"
 },
 "niroomotor-bx200": {
  "market": 542800000,
  "source_market": "زوموتور"
 },
 "niroomotor-parvaz200": {
  "market": 471000000,
  "source_market": "زوموتور"
 },
 "niroomotor-shekari200": {
  "market": 602300000,
  "source_market": "زوموتور"
 },
 "niroomotor-shekari150": {
  "market": 568500000,
  "source_market": "زوموتور"
 },
 "niroomotor-wave135": {
  "market": 480600000,
  "source_market": "زوموتور"
 },
 "niroomotor-ehsan200": {
  "market": 417200000,
  "source_market": "زوموتور"
 },
 "niroomotor-ehsan150": {
  "market": 271000000,
  "source_market": "زوموتور"
 },
 "niroomotor-ehsan125": {
  "market": 386600000,
  "source_market": "زوموتور"
 },
 "bajaj-avenger-220": {
  "market": 1200000000,
  "source_market": "زوموتور"
 },
 "gasgas-ec-250": {
  "market": 3415839000,
  "source_market": "زوموتور"
 },
 "cfmoto-250sr": {
  "market": 1529000000,
  "source_market": "زوموتور"
 },
 "kavir-cdi150": {
  "factory": 366263213,
  "source_factory": "موتوگاراژ — قیمت کارخانه کویر موتور (مهر ۱۴۰۵)"
 },
 "kavir-cdi200": {
  "factory": 381415181,
  "source_factory": "موتوگاراژ — قیمت کارخانه کویر موتور (مهر ۱۴۰۵)"
 },
 "kabir-125": {
  "factory": 237195000,
  "source_factory": "موتوگاراژ — قیمت کارخانه کبیر موتور (مرداد ۱۴۰۵)"
 },
 "benelli-tnt15efi": {
  "factory": 480000000,
  "source_factory": "باما"
 },
 "benelli-tnt150": {
  "factory": 723000000,
  "source_factory": "باما"
 },
 "peugeot-django-125": {
  "factory": 1054000000,
  "source_factory": "باما"
 }
};
  window.MWP_PRICES = P; window.MWP_PRICES_UPDATED = UPDATED;
  if (typeof BIKES === 'undefined') return;
  BIKES.forEach(function (b) {
    var p = P[b.id]; if (!p) return;
    b.prices = b.prices || { factory: null, market: null, cur: 'IRR', updated: null, source: '' };
    if (p.market != null) { b.prices.market = p.market; b.prices.cur = 'IRR'; b.prices.updated = UPDATED;
      b.prices.source = (p.source_market || 'زوموتور') + ' — قیمت بازار (' + UPDATED + ')'; }
    if (p.factory != null) { b.prices.factory = p.factory; b.prices.cur = 'IRR'; b.prices.updated = UPDATED;
      b.prices.source = (b.prices.source ? b.prices.source + ' | ' : '') + (p.source_factory || 'باما') + ' — قیمت کارخانه (' + UPDATED + ')'; }
  });
})();
