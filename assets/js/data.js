/* MotoWorldPro — بانک اطلاعات موتورسیکلت
   نکته: مشخصات فنی از کاتالوگ رسمی سازندگان. قیمت‌ها عمداً خالی هستند؛
   فقط از طریق پنل مدیریت با «منبع + تاریخ» ثبت و نمایش داده می‌شوند. */

const BRANDS = [
  { id: 'yamaha',   name: 'یاماها',    en: 'Yamaha',   country: 'ژاپن' },
  { id: 'honda',    name: 'هوندا',     en: 'Honda',    country: 'ژاپن' },
  { id: 'suzuki',   name: 'سوزوکی',    en: 'Suzuki',   country: 'ژاپن' },
  { id: 'kawasaki', name: 'کاوازاکی',  en: 'Kawasaki', country: 'ژاپن' },
  { id: 'bmw',      name: 'بی‌ام‌و',   en: 'BMW',      country: 'آلمان' },
  { id: 'ktm',      name: 'کی‌تی‌ام',  en: 'KTM',      country: 'اتریش' },
  { id: 'ducati',   name: 'دوکاتی',    en: 'Ducati',   country: 'ایتالیا' },
  { id: 'harley',   name: 'هارلی',     en: 'Harley-Davidson', country: 'آمریکا' },
  { id: 'royal',    name: 'رویال انفیلد', en: 'Royal Enfield', country: 'هند' },
  { id: 'tvs',      name: 'تی‌وی‌اس',  en: 'TVS',      country: 'هند' },
  { id: 'benelli',  name: 'بنلی',      en: 'Benelli',  country: 'ایتالیا/چین' },
  { id: 'sym',      name: 'اس وای ام', en: 'SYM',      country: 'تایوان' },
  { id: 'kavir',    name: 'کویر موتور', en: 'Kavir Motor', country: 'ایران' },
  { id: 'niroomotor', name: 'نیرو موتور', en: 'Niroomotor', country: 'ایران' },
  { id: 'triumph', name: 'تریومف', en: 'Triumph', country: 'انگلیس' },
  { id: 'aprilia', name: 'آپریلیا', en: 'Aprilia', country: 'ایتالیا' },
  { id: 'mv-agusta', name: 'ام‌وی آگوستا', en: 'MV Agusta', country: 'ایتالیا' },
  { id: 'norton', name: 'نورتون', en: 'Norton', country: 'انگلیس' },
  { id: 'indian', name: 'ایندیان', en: 'Indian', country: 'آمریکا' },
  { id: 'zero', name: 'زیرو', en: 'Zero', country: 'آمریکا' },
  { id: 'livewire', name: 'لایووایر', en: 'LiveWire', country: 'آمریکا' },
  { id: 'energica', name: 'انرجیکا', en: 'Energica', country: 'ایتالیا' },
  { id: 'moto-guzzi', name: 'موتو گوتزی', en: 'Moto Guzzi', country: 'ایتالیا' },
  { id: 'vespa', name: 'وسپا', en: 'Vespa', country: 'ایتالیا' },
  { id: 'piaggio', name: 'پیاجیو', en: 'Piaggio', country: 'ایتالیا' },
  { id: 'husqvarna', name: 'هاسکوارنا', en: 'Husqvarna', country: 'سوئد' },
  { id: 'gasgas', name: 'گس‌گس', en: 'GasGas', country: 'اسپانیا' },
  { id: 'beta', name: 'بتا', en: 'Beta', country: 'ایتالیا' },
  { id: 'sherco', name: 'شرکو', en: 'Sherco', country: 'فرانسه' },
  { id: 'fantic', name: 'فانتیک', en: 'Fantic', country: 'ایتالیا' },
  { id: 'cfmoto', name: 'سی‌اف‌موتو', en: 'CFMoto', country: 'چین' },
  { id: 'qjmotor', name: 'کیو‌جی موتور', en: 'QJ Motor', country: 'چین' },
  { id: 'zontes', name: 'زونتس', en: 'Zontes', country: 'چین' },
  { id: 'voge', name: 'ووگ', en: 'Voge', country: 'چین' },
  { id: 'haojue', name: 'هاوجو', en: 'Haojue', country: 'چین' },
  { id: 'kove', name: 'کوو', en: 'Kove', country: 'چین' },
  { id: 'bimota', name: 'بیموتا', en: 'Bimota', country: 'ایتالیا' },
  { id: 'arch', name: 'آرچ', en: 'Arch', country: 'آمریکا' },
  { id: 'kymco', name: 'کیمکو', en: 'Kymco', country: 'تایوان' },
  { id: 'peugeot', name: 'پژو', en: 'Peugeot', country: 'فرانسه' },
  { id: 'keeway', name: 'کی‌وی', en: 'Keeway', country: 'چین' },
  { id: 'bajaj', name: 'باجاج', en: 'Bajaj', country: 'هند' },
  { id: 'hero', name: 'هیرو', en: 'Hero', country: 'هند' },
  { id: 'jawa', name: 'جاوا', en: 'Jawa', country: 'هند/چک' },
  { id: 'yezdi', name: 'یزدی', en: 'Yezdi', country: 'هند' },
  { id: 'bsa', name: 'بی‌اس‌ای', en: 'BSA', country: 'انگلیس' },
  { id: 'surron', name: 'سورون', en: 'Sur-Ron', country: 'چین' },
  { id: 'talaria', name: 'تالاریا', en: 'Talaria', country: 'چین' },
  { id: 'cake', name: 'کیک', en: 'Cake', country: 'سوئد' },
  { id: 'kabir', name: 'کبیر موتور', en: 'Kabir Motor', country: 'ایران' }
];

const CATS = [
  { id: 'sport',    name: 'اسپرت' },
  { id: 'naked',    name: 'نیکد / استریت' },
  { id: 'adventure',name: 'ادونچر / تورینگ' },
  { id: 'offroad',  name: 'آفرود' },
  { id: 'cruiser',  name: 'کروزر' },
  { id: 'scooter',  name: 'اسکوتر' },
  { id: 'pakdashti',name: 'پاکشتی / شهری' }
];

const BIKES = [
  {
    id: 'yamaha-r1', brand: 'yamaha', model: 'YZF-R1', year: 2023, cat: 'sport',
    cc: 998, hp: 200, nm: 113, cooling: 'مایع (رادیاتور)', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 6.8, top: 299, weight: 201, tank: 17,
    colors: [
      { n: 'آبی تیم یاماها', e: '#0A58CA', code: 'YAM-TeamBlue' },
      { n: 'مشکی نیمه‌شب', e: '#111318', code: 'YAM-MidnightBlack' },
      { n: 'سفید شدت', e: '#EDF1F5', code: 'YAM-IntensityWhite' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['موتور چهار سیلندر کراس‌پلین با صدای بی‌همتا', 'الکترونیک کامل مسابقه‌ای', 'کیفیت ساخت و پایداری عالی'],
    cons: ['هزینه نگهداری بالا', 'سواری در ترافیک شهری سخت'],
    desc: 'پرچم‌دار سوپراسپرت یاماها با موتور ۹۹۸ سی‌سی کراس‌پلین؛ همان فناوری خانواده M1 در مسابقات MotoGP.'
  },
  {
    id: 'yamaha-mt07', brand: 'yamaha', model: 'MT-07', year: 2023, cat: 'naked',
    cc: 689, hp: 73, nm: 67, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 4.3, top: 214, weight: 184, tank: 14,
    colors: [
      { n: 'آبی مسابقه', e: '#1B5FBE', code: 'YAM-RacingBlue' },
      { n: 'خاکستری تیره', e: '#3B4048', code: 'YAM-StormGrey' },
      { n: 'مشکی', e: '#15171B', code: 'YAM-Black' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['سبک و چابک', 'گشتاور بالا در دور پایین', 'قیمت مناسب در کلاس خودش'],
    cons: ['کمک‌فنر جلو ساده', 'صندلی برای مسافت طولانی نرم نیست'],
    desc: 'دو سیلندر CP2 با شخصیت تهاجمی؛ یکی از پرفروش‌ترین نیکدهای میان‌رده دنیا.'
  },
  {
    id: 'yamaha-nmax155', brand: 'yamaha', model: 'NMAX 155', year: 2023, cat: 'scooter',
    cc: 155, hp: 15, nm: 14, cooling: 'مایع', gearbox: 'اتوماتیک CVT', fuelSys: 'efi',
    fuel: 2.3, top: 120, weight: 131, tank: 7.1,
    colors: [
      { n: 'مشکی مات', e: '#191B20', code: 'YAM-MatteBlack' },
      { n: 'سفید', e: '#F2F4F7', code: 'YAM-White' },
      { n: 'آبی', e: '#2058A8', code: 'YAM-Blue' }
    ],
    prices: { factory: null, market: 1381700000, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: ['مصرف سوخت فوق‌العاده کم', 'کنترل پایداری و ترمز ABS', 'جا و فضای نگهداری خوب'],
    cons: ['کمک‌فنر نسبتاً خشک', 'قیمت بالاتر از رقبای هم‌حجم'],
    desc: 'اسکوتر شهری محبوب یاماها با موتور BluCore و گیربکس اتوماتیک؛ انتخاب اول مسیرهای روزمره.'
  },
  {
    id: 'honda-cbr1000rrr', brand: 'honda', model: 'CBR1000RR-R Fireblade', year: 2023, cat: 'sport',
    cc: 1000, hp: 214, nm: 113, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 6.9, top: 299, weight: 201, tank: 16.1,
    colors: [
      { n: 'قرمز/آبی HRC', e: '#C8102E', code: 'HRC-Tricolour' },
      { n: 'مشکی مات', e: '#141619', code: 'HON-MatteBlack' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['آیرودینامیک الهام‌گرفته از MotoGP', 'ترمز و تعلیق درجه یک', 'قدرت خروجی بالا'],
    cons: ['نگهداری گران', 'ارگونومی کاملاً مسابقه‌ای'],
    desc: 'نسل جدید فایربلید با رکورد قدرت در کلاس لیتر؛ ساخته‌شده برای پیست.'
  },
  {
    id: 'honda-cb500x', brand: 'honda', model: 'CB500X', year: 2022, cat: 'adventure',
    cc: 471, hp: 47, nm: 43, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 3.6, top: 180, weight: 197, tank: 17.7,
    colors: [
      { n: 'قرمز', e: '#B21E28', code: 'HON-Red' },
      { n: 'مشکی گرافیت', e: '#2A2E35', code: 'HON-Graphite' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['مصرف سوخت پایین', 'پایداری عالی برای مبتدی', 'مناسب سفرهای بلند'],
    cons: ['کمک‌فنر جلو قابل تنظیم نیست', 'قدرت محدود در دو ترک'],
    desc: 'ادونچر میان‌رده و بسیار قابل اعتماد هوندا؛ همه‌کاره و کم‌هزینه.'
  },
  {
    id: 'honda-pcx160', brand: 'honda', model: 'PCX 160', year: 2023, cat: 'scooter',
    cc: 157, hp: 16, nm: 15, cooling: 'مایع', gearbox: 'اتوماتیک CVT', fuelSys: 'efi',
    fuel: 2.1, top: 118, weight: 132, tank: 8.1,
    colors: [
      { n: 'سفید مروارید', e: '#F0F2F5', code: 'HON-PearlWhite' },
      { n: 'مشکی', e: '#17191D', code: 'HON-Black' },
      { n: 'قرمز', e: '#A81822', code: 'HON-Red' }
    ],
    prices: { factory: null, market: 1800000000, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: ['مصرف بسیار کم', 'کیفیت ساخت هوندا', 'فضای زیر صندلی بزرگ'],
    cons: ['عدم عرضه رسمی در همه بازارها', 'تعلیق عقب ساده'],
    desc: 'پرفروش‌ترین اسکوتر پرمیوم شهری دنیا با موتور eSP+ و گیربکس اتوماتیک.'
  },
  {
    id: 'honda-dio110', brand: 'honda', model: 'Dio 110', year: 2022, cat: 'pakdashti',
    cc: 109, hp: 8, nm: 9, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: 1.9, top: 90, weight: 105, tank: 4.5,
    colors: [
      { n: 'سفید', e: '#F4F6F8', code: 'HON-White' },
      { n: 'قرمز', e: '#B01E2B', code: 'HON-Red' },
      { n: 'آبی', e: '#1E4E9C', code: 'HON-Blue' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['سبک و مناسب ترافیک شهری', 'هزینه نگهداری پایین', 'قطعات فراوان در بازار ایران'],
    cons: ['ترمز فقط جلو قابل اتکاست', 'نداشتن ABS'],
    desc: 'اسکوتر کوچک و پرطرفدار شهری؛ انتخاب رایج پیک‌های موتوری و سفرهای کوتاه.'
  },
  {
    id: 'suzuki-gsxr1000r', brand: 'suzuki', model: 'GSX-R1000R', year: 2022, cat: 'sport',
    cc: 999, hp: 199, nm: 117, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 6.4, top: 299, weight: 203, tank: 16,
    colors: [
      { n: 'آبی/نقره‌ای', e: '#2453A6', code: 'SUZ-MetallicTriton' },
      { n: 'مشکی مات', e: '#121418', code: 'SUZ-MatteBlack' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['موتور VVT با انعطاف بالا', 'شاسی بسیار پایدار', 'کوییک‌شیفت دوطرفه'],
    cons: ['وزن نسبتاً بالا', 'شبکه خدمات محدود'],
    desc: 'جانشین افسانه‌ای GSX-R؛ موتور ۹۹۹ سی‌سی با سیستم زمان‌بندی متغیر سوپاپ.'
  },
  {
    id: 'suzuki-vstrom650', brand: 'suzuki', model: 'V-Strom 650', year: 2023, cat: 'adventure',
    cc: 645, hp: 70, nm: 62, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 4.4, top: 190, weight: 216, tank: 20,
    colors: [
      { n: 'زرد چمپین', e: '#E8B92E', code: 'SUZ-ChampionYellow' },
      { n: 'خاکستری', e: '#4A505A', code: 'SUZ-Grey' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['دو سیلندر V شکل با گشتاور عالی', 'باک ۲۰ لیتری و برد بالا', 'راحتی سفرهای طولانی'],
    cons: ['وزن بیشتر از رقبا', 'ظاهر قدیمی نسبت به نسل‌های جدید'],
    desc: 'ادونچر کلاسیک و مطمئن سوزوکی؛ ساخته‌شده برای جاده‌های طولانی و مسیرهای خاکی سبک.'
  },
  {
    id: 'kawasaki-ninja400', brand: 'kawasaki', model: 'Ninja 400', year: 2023, cat: 'sport',
    cc: 399, hp: 45, nm: 38, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 3.9, top: 190, weight: 168, tank: 14,
    colors: [
      { n: 'سبز کاوازاکی', e: '#4CBB17', code: 'KAW-LimeGreen' },
      { n: 'مشکی', e: '#131518', code: 'KAW-MetallicBlack' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['بهترین گزینه ورود به دنیای اسپرت', 'وزن سبک و کنترل آسان', 'کلاچ کمکی لغزشی'],
    cons: ['تعلیق جلو غیرقابل تنظیم', 'صندلی نسبتاً سخت'],
    desc: 'اسپرت ۴۰۰ سی‌سی محبوب کاوازاکی؛ پله ورودی عالی برای تازه‌کارها.'
  },
  {
    id: 'kawasaki-z900', brand: 'kawasaki', model: 'Z900', year: 2023, cat: 'naked',
    cc: 948, hp: 125, nm: 99, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 5.6, top: 240, weight: 212, tank: 17,
    colors: [
      { n: 'سبز/مشکی', e: '#3FA34D', code: 'KAW-GreenBlack' },
      { n: 'خاکستری متالیک', e: '#565C66', code: 'KAW-MetallicGrey' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['چهار سیلندر پرانرژی', 'ارگونومی راحت شهری', 'قیمت رقابتی در کلاس لیتر'],
    cons: ['عدم داشتن حالت‌های رانندگی کامل', 'ترمز جلو معمولی'],
    desc: 'نیکد چهار سیلندر کاوازاکی با شخصیت تهاجمی خانواده Z و گشتاور فراوان.'
  },
  {
    id: 'kawasaki-versys650', brand: 'kawasaki', model: 'Versys 650', year: 2022, cat: 'adventure',
    cc: 649, hp: 66, nm: 61, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 4.7, top: 190, weight: 216, tank: 21,
    colors: [
      { n: 'سبز', e: '#3FA34D', code: 'KAW-Green' },
      { n: 'مشکی', e: '#15171B', code: 'KAW-Black' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['ارتفاع مناسب و دید بالا', 'باک بزرگ', 'مناسب سفر و شهر'],
    cons: ['وزن متوسط به بالا', 'تعلیق ساده'],
    desc: 'ادونچر همه‌کاره کاوازاکی با موتور ۶۴۹ سی‌سی؛ تعادل خوب بین شهر و سفر.'
  },
  {
    id: 'bmw-s1000rr', brand: 'bmw', model: 'S 1000 RR', year: 2023, cat: 'sport',
    cc: 999, hp: 210, nm: 113, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 6.5, top: 303, weight: 197, tank: 16.5,
    colors: [
      { n: 'سفید/آبی/قرمز M', e: '#1B4FA0', code: 'BMW-M-White' },
      { n: 'مشکی طوفان', e: '#16181C', code: 'BMW-StormBlack' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['الکترونیک بسیار پیشرفته', 'بال‌های آیرودینامیک', 'ترمز و کنترل پایداری'],
    cons: ['هزینه تعمیر و نگهداری بالا', 'سرویس تخصصی محدود'],
    desc: 'سوپراسپرت آلمانی با ۲۱۰ اسب بخار؛ یکی از پیشرفته‌ترین موتورهای سری تولید انبوه.'
  },
  {
    id: 'bmw-r1250gs', brand: 'bmw', model: 'R 1250 GS', year: 2023, cat: 'adventure',
    cc: 1254, hp: 136, nm: 143, cooling: 'مایع/هوا (بوکسر)', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 4.8, top: 200, weight: 249, tank: 20,
    colors: [
      { n: 'سفید/آبی', e: '#DDE3EA', code: 'BMW-LightWhite' },
      { n: 'مشکی', e: '#15171B', code: 'BMW-Black' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['موتور بوکسر با گشتاور بالا', 'راحتی بی‌نظیر در سفر', 'تجهیزات آفرود کامل'],
    cons: ['وزن زیاد', 'قیمت و نگهداری گران'],
    desc: 'پادشاه ادونچرهای دنیا؛ موتور بوکسر ۱۲۵۴ سی‌سی با سیستم شیفت‌کم.'
  },
  {
    id: 'bmw-c400gt', brand: 'bmw', model: 'C 400 GT', year: 2023, cat: 'scooter',
    cc: 350, hp: 34, nm: 35, cooling: 'مایع', gearbox: 'اتوماتیک CVT', fuelSys: 'efi',
    fuel: 3.4, top: 139, weight: 214, tank: 12.8,
    colors: [
      { n: 'خاکستری', e: '#4C525C', code: 'BMW-Grey' },
      { n: 'مشکی', e: '#16181C', code: 'BMW-Black' },
      { n: 'سفید', e: '#EDF1F5', code: 'BMW-White' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['کنترل پایداری ASC', 'فضای نگهداری بزرگ', 'راحتی مسیرهای بین‌شهری'],
    cons: ['وزن نسبتاً زیاد', 'قیمت بالا در کلاس اسکوتر'],
    desc: 'اسکوتر پرمیوم میان‌رده بی‌ام‌و برای مسیرهای شهری و بین‌شهری.'
  },
  {
    id: 'ktm-390duke', brand: 'ktm', model: '390 Duke', year: 2023, cat: 'naked',
    cc: 399, hp: 44, nm: 37, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 3.3, top: 165, weight: 149, tank: 13.4,
    colors: [
      { n: 'نارنجی KTM', e: '#F26C1E', code: 'KTM-Orange' },
      { n: 'مشکی/نارنجی', e: '#1A1C20', code: 'KTM-Black' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['سبک‌ترین در کلاس', 'شاسی و تعلیق WP عالی', 'الکترونیک کامل'],
    cons: ['لرزش در دور بالا', 'مناسب مسافت طولانی نیست'],
    desc: 'نیکد تک‌سیلندر تهاجمی KTM؛ انتخاب محبوب شهر برای رانندگان جوان.'
  },
  {
    id: 'ktm-1290sdr', brand: 'ktm', model: '1290 Super Duke R', year: 2022, cat: 'naked',
    cc: 1301, hp: 180, nm: 140, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 6.0, top: 270, weight: 189, tank: 16,
    colors: [
      { n: 'مشکی/نارنجی', e: '#1B1D21', code: 'KTM-BlackOrange' },
      { n: 'نارنجی', e: '#F26C1E', code: 'KTM-Orange' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['قدرت وحشیانه و گشتاور بالا', 'وزن کم برای حجم موتور', 'تعلیق WP نیمه‌فعال'],
    cons: ['مصرف سوخت بالا', 'حساسیت رانندگی زیاد'],
    desc: 'لقب «جانور» را یدک می‌کشد: نیکد دو سیلندر V با ۱۸۰ اسب بخار و گشتاور ۱۴۰ نیوتون‌متر.'
  },
  {
    id: 'ktm-500excf', brand: 'ktm', model: '500 EXC-F', year: 2023, cat: 'offroad',
    cc: 510, hp: 55, nm: 43, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 4.5, top: 150, weight: 117, tank: 8.5,
    colors: [
      { n: 'نارنجی/سفید', e: '#F26C1E', code: 'KTM-OrangeWhite' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['وزن بسیار کم', 'قدرت فوق‌العاده برای آفرود', 'تعلیق WP حرفه‌ای'],
    cons: ['صندلی سخت', 'نگهداری دقیق و پرتکرار لازم دارد'],
    desc: 'آفرود تک‌سیلندر سخت‌کار KTM با وزن ۱۱۷ کیلوگرم؛ ابزار مسابقات اندرو و شن.'
  },
  {
    id: 'ducati-panigalev4', brand: 'ducati', model: 'Panigale V4', year: 2023, cat: 'sport',
    cc: 1103, hp: 215, nm: 124, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 7.5, top: 300, weight: 195, tank: 17,
    colors: [
      { n: 'قرمز دوکاتی', e: '#CC0000', code: 'DUC-Red' },
      { n: 'مشکی', e: '#141518', code: 'DUC-Black' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['زیبایی و طراحی ایتالیایی', 'شاسی و آیرودینامیک مسابقه‌ای', 'قدرت ۲۱۵ اسب بخار'],
    cons: ['گرمای موتور در شهر', 'هزینه سرویس بسیار بالا'],
    desc: 'شاهکار اسپرت ایتالیا با موتور V4 دسموسدیچی؛ نماد قدرت و زیبایی.'
  },
  {
    id: 'ducati-monster937', brand: 'ducati', model: 'Monster 937', year: 2022, cat: 'naked',
    cc: 937, hp: 111, nm: 93, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 5.5, top: 230, weight: 188, tank: 14,
    colors: [
      { n: 'قرمز دوکاتی', e: '#CC0000', code: 'DUC-Red' },
      { n: 'خاکستری Aviator', e: '#4C525C', code: 'DUC-AviatorGrey' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['شاسی سبک و چابک', 'ظاهر مینیمال مدرن', 'گشتاور خوب در دور پایین'],
    cons: ['کمک‌فنر جلو ساده', 'هزینه سرویس دسموسدیچی'],
    desc: 'نیکد آیکونیک دوکاتی با موتور Testastretta؛ سبک، سریع و شهری.'
  },
  {
    id: 'harley-sportsters', brand: 'harley', model: 'Sportster S', year: 2023, cat: 'cruiser',
    cc: 1252, hp: 121, nm: 127, cooling: 'مایع', gearbox: '۶ سرعته دستی', fuelSys: 'efi',
    fuel: 5.5, top: 200, weight: 228, tank: 11.8,
    colors: [
      { n: 'مشکی', e: '#15171B', code: 'HD-VividBlack' },
      { n: 'خاکستری مات', e: '#4A4F57', code: 'HD-QuartzGrey' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['ظاهر کروزر مدرن', 'گشتاور بالا', 'حالت‌های رانندگی'],
    cons: ['باک کوچک', 'کمک‌فنر عقب بدون تنظیم'],
    desc: 'کروزر نسل جدید هارلی با موتور Revolution Max 1250 و طراحی اسپرت.'
  },
  {
    id: 'royal-classic350', brand: 'royal', model: 'Classic 350', year: 2022, cat: 'cruiser',
    cc: 349, hp: 20, nm: 27, cooling: 'هوا/روغن', gearbox: '۵ سرعته دستی', fuelSys: 'efi',
    fuel: 3.2, top: 115, weight: 195, tank: 13,
    colors: [
      { n: 'سبز نظامی', e: '#4A5A3C', code: 'RE-HalcyonGreen' },
      { n: 'مشکی', e: '#15171B', code: 'RE-Black' },
      { n: 'نقره‌ای', e: '#B9BEC6', code: 'RE-Chrome' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['طراحی کلاسیک و بی‌زمان', 'نشستن راحت', 'هزینه نگهداری پایین'],
    cons: ['قدرت کم', 'وزن نسبتاً سنگین برای صدای موتور'],
    desc: 'کروزر کلاسیک با موتور J-Series؛ ساده، آرام و با شخصیت نوستالژیک.'
  },
  {
    id: 'tvs-apache160', brand: 'tvs', model: 'Apache RTR 160 4V', year: 2023, cat: 'pakdashti',
    cc: 160, hp: 18, nm: 15, cooling: 'روغن‌خنک', gearbox: '۵ سرعته دستی', fuelSys: 'both',
    fuel: 2.6, top: 114, weight: 143, tank: 12,
    colors: [
      { n: 'قرمز', e: '#C2181E', code: 'TVS-Red' },
      { n: 'آبی', e: '#1B4FA0', code: 'TVS-Blue' },
      { n: 'مشکی', e: '#15171B', code: 'TVS-Black' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['نسبت قدرت به وزن خوب', 'مصرف سوخت پایین', 'قطعات و خدمات ارزان'],
    cons: ['لرزش در دور بالا', 'کیفیت رنگ بدنه متوسط'],
    desc: 'موتور ۱۶۰ سی‌سی سبک شهری با شخصیت اسپرت؛ پرفروش در بازارهای خاورمیانه.'
  },
  {
    id: 'honda-cg125', brand: 'honda', model: 'CG 125', year: 2021, cat: 'pakdashti',
    cc: 124, hp: 11, nm: 9, cooling: 'هوا', gearbox: '۵ سرعته دستی', fuelSys: 'both',
    fuel: 2.2, top: 100, weight: 108, tank: 10,
    colors: [
      { n: 'قرمز', e: '#B01E2B', code: 'HON-Red' },
      { n: 'مشکی', e: '#15171B', code: 'HON-Black' }
    ],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: ['سادگی و قابلیت تعمیر آسان', 'مصرف سوخت بسیار کم', 'دوام بالا'],
    cons: ['بدون ABS', 'طراحی قدیمی'],
    desc: 'موتور کارگر و کم‌خرج شهری؛ در بازار ایران جزو محبوب‌ترین موتورهای پیک و روزمره.'
  },
  {
    id: 'honda-dio125', brand: 'honda', model: 'DIO 125', year: 2024, cat: 'scooter',
    cc: 124, hp: 8.5, nm: 8.4, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'efi',
    fuel: 2, top: 90, weight: 99.6, tank: 4,
    colors: [
      { n: 'مشکی', e: '#14161A', code: 'HON-Black' },
      { n: 'سفید', e: '#EDF1F5', code: 'HON-White' },
      { n: 'قرمز', e: '#B01E2B', code: 'HON-Red' }
    ],
    prices: { factory: 575000000, market: null, cur: 'IRR', updated: '۱۴۰۵/۰۷/۲۸', source: 'باما — قیمت کارخانه (کبیر موتور)' },
    pros: ['مصرف سوخت ۲ لیتر در ۱۰۰ کیلومتر', 'وزن سبک ۹۹.۶ کیلوگرم', 'قطعات و شبکه خدمات کبیر موتور'],
    cons: ['ترمز عقب کاسه‌ای', 'نداشتن ABS'],
    desc: 'اسکوتر ۱۲۴ سی‌سی هوندا با عرضه کبیر موتور؛ جانشین دیو ۱۱۰ با انژکتور، چراغ LED و مصرف ۲ لیتر.'
  },
  {
    id: 'honda-click160', brand: 'honda', model: 'Click 160', year: 2025, cat: 'pakdashti',
    cc: 157, hp: 15.8, nm: 14.7, cooling: 'مایع', gearbox: 'اتوماتیک CVT', fuelSys: 'efi',
    fuel: 2.2, top: 118, weight: 111, tank: 4.5,
    colors: [
      { n: 'مشکی', e: '#16181C', code: 'HON-Black' },
      { n: 'سفید', e: '#EEF2F6', code: 'HON-White' },
      { n: 'آبی', e: '#1B4FA0', code: 'HON-Blue' }
    ],
    prices: { factory: null, market: 1400000000, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: ['موتور eSP+ کم‌مصرف', 'فضای زیر صندلی وسیع', 'ترمز ترکیبی CBS'],
    cons: ['تعلیق عقب ساده', 'قیمت بالاتر از رقبای چینی'],
    desc: 'زیربند ۱۶۰ سی‌سی هوندا (خانواده کلیک)؛ پرفروش‌ترین موتور شهری جنوب شرق آسیا و محبوب پیک‌ها.'
  },
  {
    id: 'benelli-tnt15efi', brand: 'benelli', model: 'TNT 15 EFI', year: 2024, cat: 'pakdashti',
    cc: 148, hp: 12, nm: 11, cooling: 'هوا', gearbox: '۵ سرعته دستی', fuelSys: 'efi',
    fuel: null, top: null, weight: 117, tank: 16,
    colors: [
      { n: 'مشکی', e: '#15171B', code: 'BEN-Black' },
      { n: 'قرمز', e: '#C2181E', code: 'BEN-Red' },
      { n: 'سفید', e: '#EDF1F5', code: 'BEN-White' }
    ],
    prices: { factory: 480000000, market: null, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'باما — قیمت کارخانه (۲۴ آذر ۱۴۰۵)' },
    pros: ['چرخ‌های ۱۷ اینچ و ظاهر اسپرت', 'باک ۱۶ لیتری', 'انژکتور EFI'],
    cons: ['مصرف سوخت اعلام‌نشده', 'شبکه خدمات محدود'],
    desc: 'کوچک‌ترین عضو خانواده TNT بنلی با موتور ۱۴۸ سی‌سی؛ نیکد سبک برای شهر.'
  },
  {
    id: 'benelli-tnt150', brand: 'benelli', model: 'TNT 150 ABS', year: 2024, cat: 'pakdashti',
    cc: 149, hp: 13.1, nm: 12, cooling: 'روغن‌خنک', gearbox: '۵ سرعته دستی', fuelSys: 'efi',
    fuel: null, top: null, weight: 134, tank: 13.5,
    colors: [
      { n: 'مشکی', e: '#15171B', code: 'BEN-Black' },
      { n: 'سبز', e: '#3FA34D', code: 'BEN-Green' },
      { n: 'قرمز', e: '#C2181E', code: 'BEN-Red' }
    ],
    prices: { factory: 723000000, market: null, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'باما — قیمت کارخانه (۲۴ آذر ۱۴۰۵)' },
    pros: ['ترمز ABS', 'موتور ۴ سوپاپ روغن‌خنک', 'باک ۱۳.۵ لیتری'],
    cons: ['وزن ۱۳۴ کیلوگرم', 'قیمت بالاتر از هم‌حجم‌های چینی'],
    desc: 'نسخه ABS از TNT 150 با موتور ۱۴۹ سی‌سی روغن‌خنک؛ عرضه نیکران موتور پاسارگاد.'
  },
  {
    id: 'sym-clb125', brand: 'sym', model: 'Galaxy CLB 125', year: 2024, cat: 'pakdashti',
    cc: 125, hp: null, nm: null, cooling: 'هوا', gearbox: 'نیمه‌اتوماتیک ۴ سرعته', fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [
      { n: 'مشکی', e: '#15171B', code: 'SYM-Black' },
      { n: 'قرمز', e: '#B01E2B', code: 'SYM-Red' },
      { n: 'نقره‌ای', e: '#B9BEC6', code: 'SYM-Silver' }
    ],
    prices: { factory: 695000000, market: null, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'باما — قیمت کارخانه (۲۴ آذر ۱۴۰۵)' },
    pros: ['زیربند سبک و کم‌مصرف', 'مناسب مسیرهای شهری', 'قطعات SYM در بازار'],
    cons: ['مشخصات کامل اعلام‌نشده', 'ترمز ساده'],
    desc: 'زیربند ۱۲۵ سی‌سی SYM (عرضه نیرو موتور)؛ گزینه اقتصادی پاکشتی‌های شهری.'
  },
  {
    id: 'sym-fx150', brand: 'sym', model: 'Galaxy FX 150', year: 2024, cat: 'scooter',
    cc: 150, hp: null, nm: null, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [
      { n: 'مشکی', e: '#15171B', code: 'SYM-Black' },
      { n: 'سفید', e: '#EDF1F5', code: 'SYM-White' },
      { n: 'آبی', e: '#1B4FA0', code: 'SYM-Blue' }
    ],
    prices: { factory: 760000000, market: null, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'باما — قیمت کارخانه (۲۴ آذر ۱۴۰۵)' },
    pros: ['اسکوتر شهری ۱۵۰ سی‌سی', 'ترمز دیسکی جلو', 'صندلی راحت'],
    cons: ['مشخصات کامل اعلام‌نشده', 'شبکه خدمات محدود'],
    desc: 'اسکوتر ۱۵۰ سی‌سی SYM؛ جایگزین اقتصادی اسکوترهای ژاپنی برای تردد روزمره.'
  },
  {
    id: 'tvs-ntorq125', brand: 'tvs', model: 'NTORQ 125', year: 2024, cat: 'scooter',
    cc: 125, hp: 9.4, nm: 10.5, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: 5.8,
    colors: [
      { n: 'قرمز', e: '#C2181E', code: 'TVS-Red' },
      { n: 'آبی', e: '#1B4FA0', code: 'TVS-Blue' },
      { n: 'خاکستری', e: '#565C66', code: 'TVS-Grey' }
    ],
    prices: { factory: null, market: 772200000, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: ['موتور ۱۲۵ سی‌سی پرانرژی', ' صفحه‌نمایش دیجیتال و اتصال موبایل', 'باک ۵.۸ لیتری'],
    cons: ['تعلیق خشک', 'قیمت بالا در کلاس ۱۲۵'],
    desc: 'اسکوتر ۱۲۵ سی‌سی TVS با طراحی اسپرت و امکانات دیجیتال؛ عرضه نیرو موتور.'
  },
  {
    id: 'tvs-hlx150', brand: 'tvs', model: 'HLX 150', year: 2024, cat: 'pakdashti',
    cc: 150, hp: 11.5, nm: 11.5, cooling: 'هوا', gearbox: '۴ سرعته دستی', fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: 12,
    colors: [
      { n: 'قرمز', e: '#B01E2B', code: 'TVS-Red' },
      { n: 'مشکی', e: '#15171B', code: 'TVS-Black' }
    ],
    prices: { factory: null, market: 542200000, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: ['موتور کارگر ۱۵۰ سی‌سی', 'مصرف کم و نگهداری ارزان', 'مناسب کار و باربری سبک'],
    cons: ['طراحی قدیمی', 'ترمز ساده'],
    desc: 'موتور کارگر ۱۵۰ سی‌سی TVS؛ انتخاب رایج پیک و مشاغل شهری در بازار ایران.'
  },
  {
    id: 'kavir-cdi125', brand: 'kavir', model: 'CDI 125', year: 2024, cat: 'pakdashti',
    cc: 125, hp: null, nm: null, cooling: 'هوا', gearbox: '۴ سرعته دستی', fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [
      { n: 'مشکی', e: '#15171B', code: 'KAV-Black' },
      { n: 'قرمز', e: '#B01E2B', code: 'KAV-Red' }
    ],
    prices: { factory: null, market: 411312000, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: ['قیمت مناسب', 'قطعات فراوان', 'سرویس آسان'],
    cons: ['مشخصات فنی محدود', 'کیفیت متوسط بدنه'],
    desc: 'موتور ۱۲۵ سی‌سی کویر موتور از خانواده CDI؛ گزینه اقتصادی تردد شهری.'
  },
  {
    id: 'niroomotor-vego110', brand: 'niroomotor', model: 'Vego 110', year: 2024, cat: 'pakdashti',
    cc: 110, hp: null, nm: null, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [
      { n: 'مشکی', e: '#15171B', code: 'NIR-Black' },
      { n: 'سفید', e: '#EDF1F5', code: 'NIR-White' }
    ],
    prices: { factory: null, market: 493000000, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: ['اسکوتر کوچک و سبک', 'مصرف پایین', 'قیمت مناسب'],
    cons: ['مشخصات فنی محدود', 'بدون ABS'],
    desc: 'اسکوتر ۱۱۰ سی‌سی نیرو موتور برای تردد کوتاه شهری؛ از ارزان‌ترین پاکشتی‌های بازار.'
  },
  {
    id: 'niroomotor-wave125', brand: 'niroomotor', model: 'Wave 125 (طرح)', year: 2024, cat: 'pakdashti',
    cc: 125, hp: null, nm: null, cooling: 'هوا', gearbox: 'نیمه‌اتوماتیک ۴ سرعته', fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [
      { n: 'مشکی', e: '#15171B', code: 'NIR-Black' },
      { n: 'آبی', e: '#1B4FA0', code: 'NIR-Blue' }
    ],
    prices: { factory: null, market: 372000000, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: ['ارزان‌ترین پاکشتی این لیست', 'مصرف سوخت پایین', 'تعمیر آسان'],
    cons: ['طرح موتور هوندا (غیراصل)', 'کیفیت قطعات متوسط'],
    desc: 'زیربند ۱۲۵ سی‌سی طرح ویو هوندا؛ ارزان‌ترین گزینه تردد روزمره در ایران.'
  },
  {
    id: 'niroomotor-parvaz200', brand: 'niroomotor', model: 'Parvaz 200', year: 2024, cat: 'pakdashti',
    cc: 197, hp: null, nm: null, cooling: 'هوا', gearbox: '۵ سرعته دستی', fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [
      { n: 'قرمز', e: '#B01E2B', code: 'NIR-Red' },
      { n: 'مشکی', e: '#15171B', code: 'NIR-Black' }
    ],
    prices: { factory: null, market: 471000000, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: ['حجم ۲۰۰ سی‌سی با قیمت ۱۵۰', 'مناسب باربری و مسیرهای طولانی‌تر'],
    cons: ['مشخصات دقیق اعلام‌نشده', 'کیفیت متوسط قطعات'],
    desc: 'موتور ۱۹۷ سی‌سی نیرو موتور از خانواده پرواز؛ پاکشتی بزرگ‌تر برای کار و مسافت بیشتر.'
  },
  {
    id: 'niroomotor-shekari150', brand: 'niroomotor', model: 'Shekari 150', year: 2024, cat: 'pakdashti',
    cc: 150, hp: null, nm: null, cooling: 'هوا', gearbox: '۵ سرعته دستی', fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [
      { n: 'آبی', e: '#1B4FA0', code: 'NIR-Blue' },
      { n: 'مشکی', e: '#15171B', code: 'NIR-Black' }
    ],
    prices: { factory: null, market: 488200000, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: ['موتور ۱۵۰ سی‌سی', 'قیمت مناسب', 'مناسب شهر و جاده'],
    cons: ['مشخصات فنی کامل اعلام‌نشده', 'شبکه خدمات محدود'],
    desc: 'موتور ۱۵۰ سی‌سی شکاری نیرو موتور؛ گزینه کاری با مصرف متعادل.'
  },
  {
    id: 'niroomotor-ehsan125', brand: 'niroomotor', model: 'Ehsan 125', year: 2024, cat: 'pakdashti',
    cc: 125, hp: null, nm: null, cooling: 'هوا', gearbox: '۵ سرعته دستی', fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [
      { n: 'مشکی', e: '#15171B', code: 'NIR-Black' },
      { n: 'قرمز', e: '#B01E2B', code: 'NIR-Red' }
    ],
    prices: { factory: null, market: 386600000, cur: 'IRR', updated: '۲۴ آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: ['قیمت اقتصادی', 'مصرف کم', 'قطعات ارزان'],
    cons: ['مشخصات فنی اعلام‌نشده', 'ترمز ساده'],
    desc: 'موتور ۱۲۵ سی‌سی احسان؛ ارزان‌قیمت‌ترین موتور شهری لیست نیرو موتور.'
  },
  {
    id: 'yamaha-yzf-r6', brand: 'yamaha', model: 'YZF-R6', year: 2024, cat: 'sport',
    cc: 599, hp: 117, nm: 61.7, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 262, weight: 190, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha YZF-R6 — اسپرت با موتور 599 سی‌سی.'
  },
  {
    id: 'yamaha-yzf-r7', brand: 'yamaha', model: 'YZF-R7', year: 2024, cat: 'sport',
    cc: 689, hp: 72, nm: 67, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 220, weight: 188, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha YZF-R7 — اسپرت با موتور 689 سی‌سی.'
  },
  {
    id: 'yamaha-yzf-r3', brand: 'yamaha', model: 'YZF-R3', year: 2024, cat: 'sport',
    cc: 321, hp: 42, nm: 29.6, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 169, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha YZF-R3 — اسپرت با موتور 321 سی‌سی.'
  },
  {
    id: 'yamaha-yzf-r125', brand: 'yamaha', model: 'YZF-R125', year: 2024, cat: 'sport',
    cc: 125, hp: 15, nm: 11.5, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 142, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha YZF-R125 — اسپرت با موتور 125 سی‌سی.'
  },
  {
    id: 'yamaha-mt-03', brand: 'yamaha', model: 'MT-03', year: 2024, cat: 'naked',
    cc: 321, hp: 42, nm: 29.6, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 169, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha MT-03 — نیکد با موتور 321 سی‌سی.'
  },
  {
    id: 'yamaha-mt-09', brand: 'yamaha', model: 'MT-09', year: 2024, cat: 'naked',
    cc: 890, hp: 119, nm: 93, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 220, weight: 193, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha MT-09 — نیکد با موتور 890 سی‌سی.'
  },
  {
    id: 'yamaha-mt-10', brand: 'yamaha', model: 'MT-10', year: 2024, cat: 'naked',
    cc: 998, hp: 166, nm: 112, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 245, weight: 212, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha MT-10 — نیکد با موتور 998 سی‌سی.'
  },
  {
    id: 'yamaha-mt-125', brand: 'yamaha', model: 'MT-125', year: 2024, cat: 'naked',
    cc: 125, hp: 15, nm: 11.5, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 140, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha MT-125 — نیکد با موتور 125 سی‌سی.'
  },
  {
    id: 'yamaha-tenere-700', brand: 'yamaha', model: 'Ténéré 700', year: 2024, cat: 'adventure',
    cc: 689, hp: 73, nm: 68, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 204, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha Ténéré 700 — ادونچر با موتور 689 سی‌سی.'
  },
  {
    id: 'yamaha-tracer-9-gt', brand: 'yamaha', model: 'Tracer 9 GT', year: 2024, cat: 'adventure',
    cc: 890, hp: 119, nm: 93, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 230, weight: 220, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha Tracer 9 GT — ادونچر با موتور 890 سی‌سی.'
  },
  {
    id: 'yamaha-xsr700', brand: 'yamaha', model: 'XSR700', year: 2024, cat: 'naked',
    cc: 689, hp: 73, nm: 67, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 214, weight: 186, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha XSR700 — نیکد با موتور 689 سی‌سی.'
  },
  {
    id: 'yamaha-xsr900', brand: 'yamaha', model: 'XSR900', year: 2024, cat: 'naked',
    cc: 890, hp: 119, nm: 93, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 230, weight: 193, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha XSR900 — نیکد با موتور 890 سی‌سی.'
  },
  {
    id: 'yamaha-xmax-300', brand: 'yamaha', model: 'XMAX 300', year: 2024, cat: 'scooter',
    cc: 292, hp: 28, nm: 29, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 145, weight: 183, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha XMAX 300 — اسکوتر با موتور 292 سی‌سی.'
  },
  {
    id: 'yamaha-tmax-560', brand: 'yamaha', model: 'TMAX 560', year: 2024, cat: 'scooter',
    cc: 562, hp: 47, nm: 55, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 170, weight: 220, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha TMAX 560 — اسکوتر با موتور 562 سی‌سی.'
  },
  {
    id: 'yamaha-aerox-155', brand: 'yamaha', model: 'Aerox 155', year: 2024, cat: 'scooter',
    cc: 155, hp: 15, nm: 13.9, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 125, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha Aerox 155 — اسکوتر با موتور 155 سی‌سی.'
  },
  {
    id: 'yamaha-r15', brand: 'yamaha', model: 'R15', year: 2024, cat: 'sport',
    cc: 155, hp: 19, nm: 14.2, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 143, weight: 132, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yamaha R15 — اسپرت با موتور 155 سی‌سی.'
  },
  {
    id: 'honda-cbr600rr', brand: 'honda', model: 'CBR600RR', year: 2024, cat: 'sport',
    cc: 599, hp: 121, nm: 66, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 250, weight: 194, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda CBR600RR — اسپرت با موتور 599 سی‌سی.'
  },
  {
    id: 'honda-cbr650r', brand: 'honda', model: 'CBR650R', year: 2024, cat: 'sport',
    cc: 649, hp: 95, nm: 63, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 230, weight: 208, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda CBR650R — اسپرت با موتور 649 سی‌سی.'
  },
  {
    id: 'honda-cb650r', brand: 'honda', model: 'CB650R', year: 2024, cat: 'naked',
    cc: 649, hp: 95, nm: 63, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 230, weight: 208, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda CB650R — نیکد با موتور 649 سی‌سی.'
  },
  {
    id: 'honda-cb1000r', brand: 'honda', model: 'CB1000R', year: 2024, cat: 'naked',
    cc: 998, hp: 145, nm: 104, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 230, weight: 212, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda CB1000R — نیکد با موتور 998 سی‌سی.'
  },
  {
    id: 'honda-africa-twin-crf1100l', brand: 'honda', model: 'Africa Twin CRF1100L', year: 2024, cat: 'adventure',
    cc: 1084, hp: 102, nm: 105, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 210, weight: 240, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda Africa Twin CRF1100L — ادونچر با موتور 1084 سی‌سی.'
  },
  {
    id: 'honda-rebel-500', brand: 'honda', model: 'Rebel 500', year: 2024, cat: 'cruiser',
    cc: 471, hp: 46, nm: 43, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 191, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda Rebel 500 — کروزر با موتور 471 سی‌سی.'
  },
  {
    id: 'honda-rebel-1100', brand: 'honda', model: 'Rebel 1100', year: 2024, cat: 'cruiser',
    cc: 1084, hp: 87, nm: 98, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 223, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda Rebel 1100 — کروزر با موتور 1084 سی‌سی.'
  },
  {
    id: 'honda-nc750x', brand: 'honda', model: 'NC750X', year: 2024, cat: 'adventure',
    cc: 745, hp: 58, nm: 69, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 185, weight: 224, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda NC750X — ادونچر با موتور 745 سی‌سی.'
  },
  {
    id: 'honda-forza-750', brand: 'honda', model: 'Forza 750', year: 2024, cat: 'scooter',
    cc: 745, hp: 58, nm: 69, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 175, weight: 224, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda Forza 750 — اسکوتر با موتور 745 سی‌سی.'
  },
  {
    id: 'honda-adv-350', brand: 'honda', model: 'ADV 350', year: 2024, cat: 'scooter',
    cc: 330, hp: 29, nm: 31, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 145, weight: 193, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda ADV 350 — اسکوتر با موتور 330 سی‌سی.'
  },
  {
    id: 'honda-cb300r', brand: 'honda', model: 'CB300R', year: 2024, cat: 'naked',
    cc: 286, hp: 31, nm: 27, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 150, weight: 144, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda CB300R — نیکد با موتور 286 سی‌سی.'
  },
  {
    id: 'honda-crf300l', brand: 'honda', model: 'CRF300L', year: 2024, cat: 'offroad',
    cc: 286, hp: 27, nm: 27, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 145, weight: 142, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda CRF300L — آفرود با موتور 286 سی‌سی.'
  },
  {
    id: 'honda-monkey-125', brand: 'honda', model: 'Monkey 125', year: 2024, cat: 'pakdashti',
    cc: 124, hp: 9.4, nm: 11, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 90, weight: 104, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda Monkey 125 — پاکشتی با موتور 124 سی‌سی.'
  },
  {
    id: 'honda-super-cub-c125', brand: 'honda', model: 'Super Cub C125', year: 2024, cat: 'pakdashti',
    cc: 124, hp: 9.8, nm: 10.4, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 100, weight: 110, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda Super Cub C125 — پاکشتی با موتور 124 سی‌سی.'
  },
  {
    id: 'honda-gold-wing', brand: 'honda', model: 'Gold Wing', year: 2024, cat: 'cruiser',
    cc: 1833, hp: 126, nm: 170, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 390, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda Gold Wing — کروزر با موتور 1833 سی‌سی.'
  },
  {
    id: 'honda-hornet-750', brand: 'honda', model: 'Hornet 750', year: 2024, cat: 'naked',
    cc: 755, hp: 91, nm: 75, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 190, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda Hornet 750 — نیکد با موتور 755 سی‌سی.'
  },
  {
    id: 'honda-vario-160', brand: 'honda', model: 'Vario 160', year: 2024, cat: 'scooter',
    cc: 157, hp: 15.8, nm: 14.7, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 129, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda Vario 160 — اسکوتر با موتور 157 سی‌سی.'
  },
  {
    id: 'honda-scoopy', brand: 'honda', model: 'Scoopy', year: 2024, cat: 'scooter',
    cc: 110, hp: 9, nm: 9.5, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 100, weight: 98, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda Scoopy — اسکوتر با موتور 110 سی‌سی.'
  },
  {
    id: 'honda-beat-110', brand: 'honda', model: 'Beat 110', year: 2024, cat: 'scooter',
    cc: 110, hp: 9, nm: 9.5, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 100, weight: 100, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Honda Beat 110 — اسکوتر با موتور 110 سی‌سی.'
  },
  {
    id: 'suzuki-gsx-r600', brand: 'suzuki', model: 'GSX-R600', year: 2024, cat: 'sport',
    cc: 599, hp: 130, nm: 71, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 260, weight: 187, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki GSX-R600 — اسپرت با موتور 599 سی‌سی.'
  },
  {
    id: 'suzuki-gsx-r750', brand: 'suzuki', model: 'GSX-R750', year: 2024, cat: 'sport',
    cc: 750, hp: 150, nm: 86, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 270, weight: 190, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki GSX-R750 — اسپرت با موتور 750 سی‌سی.'
  },
  {
    id: 'suzuki-gsx-s1000', brand: 'suzuki', model: 'GSX-S1000', year: 2024, cat: 'naked',
    cc: 999, hp: 152, nm: 106, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 240, weight: 214, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki GSX-S1000 — نیکد با موتور 999 سی‌سی.'
  },
  {
    id: 'suzuki-gsx-8s', brand: 'suzuki', model: 'GSX-8S', year: 2024, cat: 'naked',
    cc: 776, hp: 83, nm: 78, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 225, weight: 202, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki GSX-8S — نیکد با موتور 776 سی‌سی.'
  },
  {
    id: 'suzuki-sv650', brand: 'suzuki', model: 'SV650', year: 2024, cat: 'naked',
    cc: 645, hp: 73, nm: 64, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 210, weight: 198, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki SV650 — نیکد با موتور 645 سی‌سی.'
  },
  {
    id: 'suzuki-v-strom-1050', brand: 'suzuki', model: 'V-Strom 1050', year: 2024, cat: 'adventure',
    cc: 1037, hp: 107, nm: 100, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 236, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki V-Strom 1050 — ادونچر با موتور 1037 سی‌سی.'
  },
  {
    id: 'suzuki-v-strom-250', brand: 'suzuki', model: 'V-Strom 250', year: 2024, cat: 'adventure',
    cc: 249, hp: 26, nm: 22, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 140, weight: 188, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki V-Strom 250 — ادونچر با موتور 249 سی‌سی.'
  },
  {
    id: 'suzuki-burgman-400', brand: 'suzuki', model: 'Burgman 400', year: 2024, cat: 'scooter',
    cc: 400, hp: 31, nm: 36, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 135, weight: 216, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki Burgman 400 — اسکوتر با موتور 400 سی‌سی.'
  },
  {
    id: 'suzuki-address-110', brand: 'suzuki', model: 'Address 110', year: 2024, cat: 'scooter',
    cc: 113, hp: 8.7, nm: 9, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 100, weight: 104, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki Address 110 — اسکوتر با موتور 113 سی‌سی.'
  },
  {
    id: 'suzuki-katana', brand: 'suzuki', model: 'Katana', year: 2024, cat: 'naked',
    cc: 999, hp: 152, nm: 106, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 240, weight: 215, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki Katana — نیکد با موتور 999 سی‌سی.'
  },
  {
    id: 'suzuki-dr-z400', brand: 'suzuki', model: 'DR-Z400', year: 2024, cat: 'offroad',
    cc: 398, hp: 40, nm: 39, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 130, weight: 145, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki DR-Z400 — آفرود با موتور 398 سی‌سی.'
  },
  {
    id: 'suzuki-rm-z450', brand: 'suzuki', model: 'RM-Z450', year: 2024, cat: 'offroad',
    cc: 449, hp: 53, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 112, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Suzuki RM-Z450 — آفرود با موتور 449 سی‌سی.'
  },
  {
    id: 'kawasaki-ninja-250', brand: 'kawasaki', model: 'Ninja 250', year: 2024, cat: 'sport',
    cc: 249, hp: 39, nm: 23, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 170, weight: 165, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki Ninja 250 — اسپرت با موتور 249 سی‌سی.'
  },
  {
    id: 'kawasaki-ninja-650', brand: 'kawasaki', model: 'Ninja 650', year: 2024, cat: 'sport',
    cc: 649, hp: 68, nm: 65, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 193, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki Ninja 650 — اسپرت با موتور 649 سی‌سی.'
  },
  {
    id: 'kawasaki-ninja-1000sx', brand: 'kawasaki', model: 'Ninja 1000SX', year: 2024, cat: 'sport',
    cc: 1043, hp: 142, nm: 111, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 240, weight: 236, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki Ninja 1000SX — اسپرت با موتور 1043 سی‌سی.'
  },
  {
    id: 'kawasaki-z400', brand: 'kawasaki', model: 'Z400', year: 2024, cat: 'naked',
    cc: 399, hp: 45, nm: 38, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 190, weight: 167, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki Z400 — نیکد با موتور 399 سی‌سی.'
  },
  {
    id: 'kawasaki-z650', brand: 'kawasaki', model: 'Z650', year: 2024, cat: 'naked',
    cc: 649, hp: 68, nm: 65, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 190, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki Z650 — نیکد با موتور 649 سی‌سی.'
  },
  {
    id: 'kawasaki-z-h2', brand: 'kawasaki', model: 'Z H2', year: 2024, cat: 'naked',
    cc: 998, hp: 200, nm: 137, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 250, weight: 240, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki Z H2 — نیکد با موتور 998 سی‌سی.'
  },
  {
    id: 'kawasaki-versys-1000', brand: 'kawasaki', model: 'Versys 1000', year: 2024, cat: 'adventure',
    cc: 1043, hp: 120, nm: 102, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 220, weight: 250, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki Versys 1000 — ادونچر با موتور 1043 سی‌سی.'
  },
  {
    id: 'kawasaki-klx300', brand: 'kawasaki', model: 'KLX300', year: 2024, cat: 'offroad',
    cc: 292, hp: 26, nm: 24, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 130, weight: 137, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki KLX300 — آفرود با موتور 292 سی‌سی.'
  },
  {
    id: 'kawasaki-kx450', brand: 'kawasaki', model: 'KX450', year: 2024, cat: 'offroad',
    cc: 449, hp: 60, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 110, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki KX450 — آفرود با موتور 449 سی‌سی.'
  },
  {
    id: 'kawasaki-w800', brand: 'kawasaki', model: 'W800', year: 2024, cat: 'cruiser',
    cc: 773, hp: 52, nm: 63, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 226, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki W800 — کروزر با موتور 773 سی‌سی.'
  },
  {
    id: 'kawasaki-eliminator-500', brand: 'kawasaki', model: 'Eliminator 500', year: 2024, cat: 'cruiser',
    cc: 451, hp: 45, nm: 42, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 176, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki Eliminator 500 — کروزر با موتور 451 سی‌سی.'
  },
  {
    id: 'kawasaki-ninja-zx-6r', brand: 'kawasaki', model: 'Ninja ZX-6R', year: 2024, cat: 'sport',
    cc: 636, hp: 130, nm: 70, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 260, weight: 196, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki Ninja ZX-6R — اسپرت با موتور 636 سی‌سی.'
  },
  {
    id: 'kawasaki-ninja-zx-10r', brand: 'kawasaki', model: 'Ninja ZX-10R', year: 2024, cat: 'sport',
    cc: 998, hp: 203, nm: 115, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 300, weight: 207, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki Ninja ZX-10R — اسپرت با موتور 998 سی‌سی.'
  },
  {
    id: 'kawasaki-ninja-h2', brand: 'kawasaki', model: 'Ninja H2', year: 2024, cat: 'sport',
    cc: 998, hp: 231, nm: 141, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 300, weight: 238, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kawasaki Ninja H2 — اسپرت با موتور 998 سی‌سی.'
  },
  {
    id: 'bmw-r-1250-rt', brand: 'bmw', model: 'R 1250 RT', year: 2024, cat: 'adventure',
    cc: 1254, hp: 136, nm: 143, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 279, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BMW R 1250 RT — ادونچر با موتور 1254 سی‌سی.'
  },
  {
    id: 'bmw-f-900-xr', brand: 'bmw', model: 'F 900 XR', year: 2024, cat: 'adventure',
    cc: 895, hp: 105, nm: 92, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 219, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BMW F 900 XR — ادونچر با موتور 895 سی‌سی.'
  },
  {
    id: 'bmw-f-900-gs', brand: 'bmw', model: 'F 900 GS', year: 2024, cat: 'adventure',
    cc: 895, hp: 105, nm: 93, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 190, weight: 219, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BMW F 900 GS — ادونچر با موتور 895 سی‌سی.'
  },
  {
    id: 'bmw-g-310-r', brand: 'bmw', model: 'G 310 R', year: 2024, cat: 'naked',
    cc: 313, hp: 34, nm: 28, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 145, weight: 158, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BMW G 310 R — نیکد با موتور 313 سی‌سی.'
  },
  {
    id: 'bmw-g-310-gs', brand: 'bmw', model: 'G 310 GS', year: 2024, cat: 'adventure',
    cc: 313, hp: 34, nm: 28, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 145, weight: 169, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BMW G 310 GS — ادونچر با موتور 313 سی‌سی.'
  },
  {
    id: 'bmw-r-18', brand: 'bmw', model: 'R 18', year: 2024, cat: 'cruiser',
    cc: 1802, hp: 91, nm: 158, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 345, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BMW R 18 — کروزر با موتور 1802 سی‌سی.'
  },
  {
    id: 'bmw-m-1000-rr', brand: 'bmw', model: 'M 1000 RR', year: 2024, cat: 'sport',
    cc: 999, hp: 212, nm: 113, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 306, weight: 192, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BMW M 1000 RR — اسپرت با موتور 999 سی‌سی.'
  },
  {
    id: 'bmw-s-1000-xr', brand: 'bmw', model: 'S 1000 XR', year: 2024, cat: 'adventure',
    cc: 999, hp: 170, nm: 114, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 240, weight: 226, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BMW S 1000 XR — ادونچر با موتور 999 سی‌سی.'
  },
  {
    id: 'bmw-r-ninet', brand: 'bmw', model: 'R nineT', year: 2024, cat: 'naked',
    cc: 1170, hp: 109, nm: 116, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 210, weight: 221, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BMW R nineT — نیکد با موتور 1170 سی‌سی.'
  },
  {
    id: 'bmw-ce-04', brand: 'bmw', model: 'CE 04', year: 2024, cat: 'scooter',
    cc: null, hp: 42, nm: 62, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 231, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BMW CE 04 — اسکوتر.'
  },
  {
    id: 'bmw-c-400-x', brand: 'bmw', model: 'C 400 X', year: 2024, cat: 'scooter',
    cc: 350, hp: 34, nm: 35, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 139, weight: 206, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BMW C 400 X — اسکوتر با موتور 350 سی‌سی.'
  },
  {
    id: 'ktm-125-duke', brand: 'ktm', model: '125 Duke', year: 2024, cat: 'naked',
    cc: 125, hp: 15, nm: 11.5, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 159, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'KTM 125 Duke — نیکد با موتور 125 سی‌سی.'
  },
  {
    id: 'ktm-250-duke', brand: 'ktm', model: '250 Duke', year: 2024, cat: 'naked',
    cc: 249, hp: 30, nm: 24, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 145, weight: 162, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'KTM 250 Duke — نیکد با موتور 249 سی‌سی.'
  },
  {
    id: 'ktm-690-smc-r', brand: 'ktm', model: '690 SMC R', year: 2024, cat: 'offroad',
    cc: 693, hp: 74, nm: 73, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 158, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'KTM 690 SMC R — آفرود با موتور 693 سی‌سی.'
  },
  {
    id: 'ktm-790-duke', brand: 'ktm', model: '790 Duke', year: 2024, cat: 'naked',
    cc: 799, hp: 105, nm: 87, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 230, weight: 187, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'KTM 790 Duke — نیکد با موتور 799 سی‌سی.'
  },
  {
    id: 'ktm-890-adventure', brand: 'ktm', model: '890 Adventure', year: 2024, cat: 'adventure',
    cc: 889, hp: 105, nm: 100, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 200, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'KTM 890 Adventure — ادونچر با موتور 889 سی‌سی.'
  },
  {
    id: 'ktm-890-duke-r', brand: 'ktm', model: '890 Duke R', year: 2024, cat: 'naked',
    cc: 889, hp: 121, nm: 99, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 230, weight: 180, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'KTM 890 Duke R — نیکد با موتور 889 سی‌سی.'
  },
  {
    id: 'ktm-1290-super-adventure-s', brand: 'ktm', model: '1290 Super Adventure S', year: 2024, cat: 'adventure',
    cc: 1301, hp: 160, nm: 138, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 220, weight: 227, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'KTM 1290 Super Adventure S — ادونچر با موتور 1301 سی‌سی.'
  },
  {
    id: 'ktm-300-exc', brand: 'ktm', model: '300 EXC', year: 2024, cat: 'offroad',
    cc: 293, hp: 49, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 130, weight: 108, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'KTM 300 EXC — آفرود با موتور 293 سی‌سی.'
  },
  {
    id: 'ktm-350-exc-f', brand: 'ktm', model: '350 EXC-F', year: 2024, cat: 'offroad',
    cc: 350, hp: 45, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 130, weight: 106, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'KTM 350 EXC-F — آفرود با موتور 350 سی‌سی.'
  },
  {
    id: 'ktm-rc-390', brand: 'ktm', model: 'RC 390', year: 2024, cat: 'sport',
    cc: 373, hp: 44, nm: 36, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 170, weight: 155, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'KTM RC 390 — اسپرت با موتور 373 سی‌سی.'
  },
  {
    id: 'ducati-panigale-v2', brand: 'ducati', model: 'Panigale V2', year: 2024, cat: 'sport',
    cc: 955, hp: 155, nm: 104, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 270, weight: 200, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Ducati Panigale V2 — اسپرت با موتور 955 سی‌سی.'
  },
  {
    id: 'ducati-panigale-v4-s', brand: 'ducati', model: 'Panigale V4 S', year: 2024, cat: 'sport',
    cc: 1103, hp: 215, nm: 124, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 300, weight: 195, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Ducati Panigale V4 S — اسپرت با موتور 1103 سی‌سی.'
  },
  {
    id: 'ducati-streetfighter-v4', brand: 'ducati', model: 'Streetfighter V4', year: 2024, cat: 'naked',
    cc: 1103, hp: 208, nm: 123, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 280, weight: 200, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Ducati Streetfighter V4 — نیکد با موتور 1103 سی‌سی.'
  },
  {
    id: 'ducati-multistrada-v4', brand: 'ducati', model: 'Multistrada V4', year: 2024, cat: 'adventure',
    cc: 1158, hp: 170, nm: 125, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 250, weight: 240, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Ducati Multistrada V4 — ادونچر با موتور 1158 سی‌سی.'
  },
  {
    id: 'ducati-multistrada-v2', brand: 'ducati', model: 'Multistrada V2', year: 2024, cat: 'adventure',
    cc: 937, hp: 113, nm: 96, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 220, weight: 222, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Ducati Multistrada V2 — ادونچر با موتور 937 سی‌سی.'
  },
  {
    id: 'ducati-diavel-v4', brand: 'ducati', model: 'Diavel V4', year: 2024, cat: 'cruiser',
    cc: 1158, hp: 168, nm: 126, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 240, weight: 236, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Ducati Diavel V4 — کروزر با موتور 1158 سی‌سی.'
  },
  {
    id: 'ducati-scrambler-icon', brand: 'ducati', model: 'Scrambler Icon', year: 2024, cat: 'naked',
    cc: 803, hp: 73, nm: 66, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 189, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Ducati Scrambler Icon — نیکد با موتور 803 سی‌سی.'
  },
  {
    id: 'ducati-desertx', brand: 'ducati', model: 'DesertX', year: 2024, cat: 'adventure',
    cc: 937, hp: 110, nm: 92, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 210, weight: 223, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Ducati DesertX — ادونچر با موتور 937 سی‌سی.'
  },
  {
    id: 'ducati-hypermotard-950', brand: 'ducati', model: 'Hypermotard 950', year: 2024, cat: 'naked',
    cc: 937, hp: 114, nm: 96, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 220, weight: 200, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Ducati Hypermotard 950 — نیکد با موتور 937 سی‌سی.'
  },
  {
    id: 'ducati-supersport-950', brand: 'ducati', model: 'SuperSport 950', year: 2024, cat: 'sport',
    cc: 937, hp: 110, nm: 93, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 235, weight: 205, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Ducati SuperSport 950 — اسپرت با موتور 937 سی‌سی.'
  },
  {
    id: 'aprilia-rsv4', brand: 'aprilia', model: 'RSV4', year: 2024, cat: 'sport',
    cc: 1099, hp: 217, nm: 125, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 300, weight: 202, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Aprilia RSV4 — اسپرت با موتور 1099 سی‌سی.'
  },
  {
    id: 'aprilia-tuono-v4', brand: 'aprilia', model: 'Tuono V4', year: 2024, cat: 'naked',
    cc: 1099, hp: 175, nm: 121, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 270, weight: 205, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Aprilia Tuono V4 — نیکد با موتور 1099 سی‌سی.'
  },
  {
    id: 'aprilia-rs-660', brand: 'aprilia', model: 'RS 660', year: 2024, cat: 'sport',
    cc: 659, hp: 100, nm: 67, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 240, weight: 183, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Aprilia RS 660 — اسپرت با موتور 659 سی‌سی.'
  },
  {
    id: 'aprilia-tuono-660', brand: 'aprilia', model: 'Tuono 660', year: 2024, cat: 'naked',
    cc: 659, hp: 100, nm: 67, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 240, weight: 183, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Aprilia Tuono 660 — نیکد با موتور 659 سی‌سی.'
  },
  {
    id: 'aprilia-tuareg-660', brand: 'aprilia', model: 'Tuareg 660', year: 2024, cat: 'adventure',
    cc: 659, hp: 80, nm: 70, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 204, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Aprilia Tuareg 660 — ادونچر با موتور 659 سی‌سی.'
  },
  {
    id: 'aprilia-rs-125', brand: 'aprilia', model: 'RS 125', year: 2024, cat: 'sport',
    cc: 124, hp: 15, nm: 11, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 155, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Aprilia RS 125 — اسپرت با موتور 124 سی‌سی.'
  },
  {
    id: 'aprilia-sr-160', brand: 'aprilia', model: 'SR 160', year: 2024, cat: 'scooter',
    cc: 160, hp: 11, nm: 11.5, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 110, weight: 129, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Aprilia SR 160 — اسکوتر با موتور 160 سی‌سی.'
  },
  {
    id: 'mv-agusta-f3-800', brand: 'mv-agusta', model: 'F3 800', year: 2024, cat: 'sport',
    cc: 798, hp: 148, nm: 88, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 250, weight: 173, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'MV Agusta F3 800 — اسپرت با موتور 798 سی‌سی.'
  },
  {
    id: 'mv-agusta-brutale-800', brand: 'mv-agusta', model: 'Brutale 800', year: 2024, cat: 'naked',
    cc: 798, hp: 140, nm: 87, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 245, weight: 175, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'MV Agusta Brutale 800 — نیکد با موتور 798 سی‌سی.'
  },
  {
    id: 'mv-agusta-dragster-800', brand: 'mv-agusta', model: 'Dragster 800', year: 2024, cat: 'naked',
    cc: 798, hp: 140, nm: 87, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 245, weight: 168, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'MV Agusta Dragster 800 — نیکد با موتور 798 سی‌سی.'
  },
  {
    id: 'mv-agusta-turismo-veloce-800', brand: 'mv-agusta', model: 'Turismo Veloce 800', year: 2024, cat: 'adventure',
    cc: 798, hp: 110, nm: 80, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 230, weight: 199, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'MV Agusta Turismo Veloce 800 — ادونچر با موتور 798 سی‌سی.'
  },
  {
    id: 'mv-agusta-superveloce-800', brand: 'mv-agusta', model: 'Superveloce 800', year: 2024, cat: 'sport',
    cc: 798, hp: 148, nm: 88, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 245, weight: 173, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'MV Agusta Superveloce 800 — اسپرت با موتور 798 سی‌سی.'
  },
  {
    id: 'triumph-bonneville-t120', brand: 'triumph', model: 'Bonneville T120', year: 2024, cat: 'naked',
    cc: 1200, hp: 80, nm: 105, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 190, weight: 236, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Triumph Bonneville T120 — نیکد با موتور 1200 سی‌سی.'
  },
  {
    id: 'triumph-speed-twin-1200', brand: 'triumph', model: 'Speed Twin 1200', year: 2024, cat: 'naked',
    cc: 1200, hp: 100, nm: 112, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 220, weight: 216, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Triumph Speed Twin 1200 — نیکد با موتور 1200 سی‌سی.'
  },
  {
    id: 'triumph-trident-660', brand: 'triumph', model: 'Trident 660', year: 2024, cat: 'naked',
    cc: 660, hp: 81, nm: 64, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 220, weight: 189, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Triumph Trident 660 — نیکد با موتور 660 سی‌سی.'
  },
  {
    id: 'triumph-tiger-900', brand: 'triumph', model: 'Tiger 900', year: 2024, cat: 'adventure',
    cc: 888, hp: 108, nm: 90, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 226, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Triumph Tiger 900 — ادونچر با موتور 888 سی‌سی.'
  },
  {
    id: 'triumph-tiger-1200', brand: 'triumph', model: 'Tiger 1200', year: 2024, cat: 'adventure',
    cc: 1160, hp: 150, nm: 130, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 220, weight: 245, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Triumph Tiger 1200 — ادونچر با موتور 1160 سی‌سی.'
  },
  {
    id: 'triumph-speed-triple-1200-rs', brand: 'triumph', model: 'Speed Triple 1200 RS', year: 2024, cat: 'naked',
    cc: 1160, hp: 180, nm: 125, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 250, weight: 198, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Triumph Speed Triple 1200 RS — نیکد با موتور 1160 سی‌سی.'
  },
  {
    id: 'triumph-rocket-3', brand: 'triumph', model: 'Rocket 3', year: 2024, cat: 'cruiser',
    cc: 2458, hp: 167, nm: 221, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 220, weight: 291, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Triumph Rocket 3 — کروزر با موتور 2458 سی‌سی.'
  },
  {
    id: 'triumph-scrambler-1200', brand: 'triumph', model: 'Scrambler 1200', year: 2024, cat: 'adventure',
    cc: 1200, hp: 90, nm: 110, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 190, weight: 230, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Triumph Scrambler 1200 — ادونچر با موتور 1200 سی‌سی.'
  },
  {
    id: 'triumph-daytona-660', brand: 'triumph', model: 'Daytona 660', year: 2024, cat: 'sport',
    cc: 660, hp: 95, nm: 69, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 225, weight: 201, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Triumph Daytona 660 — اسپرت با موتور 660 سی‌سی.'
  },
  {
    id: 'norton-commando-961', brand: 'norton', model: 'Commando 961', year: 2024, cat: 'naked',
    cc: 961, hp: 80, nm: 90, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 230, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Norton Commando 961 — نیکد با موتور 961 سی‌سی.'
  },
  {
    id: 'norton-v4sv', brand: 'norton', model: 'V4SV', year: 2024, cat: 'sport',
    cc: 1200, hp: 185, nm: 125, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 250, weight: 220, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Norton V4SV — اسپرت با موتور 1200 سی‌سی.'
  },
  {
    id: 'royal-himalayan-450', brand: 'royal', model: 'Himalayan 450', year: 2024, cat: 'adventure',
    cc: 452, hp: 40, nm: 40, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 196, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Royal Enfield Himalayan 450 — ادونچر با موتور 452 سی‌سی.'
  },
  {
    id: 'royal-interceptor-650', brand: 'royal', model: 'Interceptor 650', year: 2024, cat: 'naked',
    cc: 648, hp: 47, nm: 52, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 170, weight: 202, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Royal Enfield Interceptor 650 — نیکد با موتور 648 سی‌سی.'
  },
  {
    id: 'royal-continental-gt-650', brand: 'royal', model: 'Continental GT 650', year: 2024, cat: 'naked',
    cc: 648, hp: 47, nm: 52, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 170, weight: 198, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Royal Enfield Continental GT 650 — نیکد با موتور 648 سی‌سی.'
  },
  {
    id: 'royal-meteor-350', brand: 'royal', model: 'Meteor 350', year: 2024, cat: 'cruiser',
    cc: 349, hp: 20, nm: 27, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 115, weight: 191, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Royal Enfield Meteor 350 — کروزر با موتور 349 سی‌سی.'
  },
  {
    id: 'royal-hunter-350', brand: 'royal', model: 'Hunter 350', year: 2024, cat: 'naked',
    cc: 349, hp: 20, nm: 27, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 115, weight: 181, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Royal Enfield Hunter 350 — نیکد با موتور 349 سی‌سی.'
  },
  {
    id: 'royal-bullet-350', brand: 'royal', model: 'Bullet 350', year: 2024, cat: 'cruiser',
    cc: 349, hp: 20, nm: 27, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 110, weight: 195, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Royal Enfield Bullet 350 — کروزر با موتور 349 سی‌سی.'
  },
  {
    id: 'royal-super-meteor-650', brand: 'royal', model: 'Super Meteor 650', year: 2024, cat: 'cruiser',
    cc: 648, hp: 47, nm: 52, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 150, weight: 241, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Royal Enfield Super Meteor 650 — کروزر با موتور 648 سی‌سی.'
  },
  {
    id: 'royal-shotgun-650', brand: 'royal', model: 'Shotgun 650', year: 2024, cat: 'cruiser',
    cc: 648, hp: 47, nm: 52, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 240, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Royal Enfield Shotgun 650 — کروزر با موتور 648 سی‌سی.'
  },
  {
    id: 'harley-iron-883', brand: 'harley', model: 'Iron 883', year: 2024, cat: 'cruiser',
    cc: 883, hp: 51, nm: 68, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 256, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Harley-Davidson Iron 883 — کروزر با موتور 883 سی‌سی.'
  },
  {
    id: 'harley-forty-eight', brand: 'harley', model: 'Forty-Eight', year: 2024, cat: 'cruiser',
    cc: 1202, hp: 66, nm: 96, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 170, weight: 252, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Harley-Davidson Forty-Eight — کروزر با موتور 1202 سی‌سی.'
  },
  {
    id: 'harley-street-bob-114', brand: 'harley', model: 'Street Bob 114', year: 2024, cat: 'cruiser',
    cc: 1868, hp: 94, nm: 155, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 297, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Harley-Davidson Street Bob 114 — کروزر با موتور 1868 سی‌سی.'
  },
  {
    id: 'harley-fat-boy-114', brand: 'harley', model: 'Fat Boy 114', year: 2024, cat: 'cruiser',
    cc: 1868, hp: 94, nm: 155, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 317, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Harley-Davidson Fat Boy 114 — کروزر با موتور 1868 سی‌سی.'
  },
  {
    id: 'harley-road-king', brand: 'harley', model: 'Road King', year: 2024, cat: 'cruiser',
    cc: 1868, hp: 93, nm: 155, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 379, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Harley-Davidson Road King — کروزر با موتور 1868 سی‌سی.'
  },
  {
    id: 'harley-pan-america-1250', brand: 'harley', model: 'Pan America 1250', year: 2024, cat: 'adventure',
    cc: 1252, hp: 150, nm: 128, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 210, weight: 245, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Harley-Davidson Pan America 1250 — ادونچر با موتور 1252 سی‌سی.'
  },
  {
    id: 'harley-nightster-975', brand: 'harley', model: 'Nightster 975', year: 2024, cat: 'cruiser',
    cc: 975, hp: 90, nm: 95, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 221, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Harley-Davidson Nightster 975 — کروزر با موتور 975 سی‌سی.'
  },
  {
    id: 'harley-low-rider-s', brand: 'harley', model: 'Low Rider S', year: 2024, cat: 'cruiser',
    cc: 1923, hp: 103, nm: 168, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 308, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Harley-Davidson Low Rider S — کروزر با موتور 1923 سی‌سی.'
  },
  {
    id: 'indian-scout', brand: 'indian', model: 'Scout', year: 2024, cat: 'cruiser',
    cc: 1133, hp: 100, nm: 98, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 253, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Indian Scout — کروزر با موتور 1133 سی‌سی.'
  },
  {
    id: 'indian-chief', brand: 'indian', model: 'Chief', year: 2024, cat: 'cruiser',
    cc: 1890, hp: 111, nm: 160, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 314, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Indian Chief — کروزر با موتور 1890 سی‌سی.'
  },
  {
    id: 'indian-chieftain', brand: 'indian', model: 'Chieftain', year: 2024, cat: 'cruiser',
    cc: 1890, hp: 111, nm: 160, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 190, weight: 363, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Indian Chieftain — کروزر با موتور 1890 سی‌سی.'
  },
  {
    id: 'indian-ftr-1200', brand: 'indian', model: 'FTR 1200', year: 2024, cat: 'naked',
    cc: 1203, hp: 120, nm: 118, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 210, weight: 226, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Indian FTR 1200 — نیکد با موتور 1203 سی‌سی.'
  },
  {
    id: 'indian-challenger', brand: 'indian', model: 'Challenger', year: 2024, cat: 'cruiser',
    cc: 1768, hp: 122, nm: 178, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 361, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Indian Challenger — کروزر با موتور 1768 سی‌سی.'
  },
  {
    id: 'zero-sr-f', brand: 'zero', model: 'SR/F', year: 2024, cat: 'naked',
    cc: null, hp: 110, nm: 190, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 220, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Zero SR/F — نیکد.'
  },
  {
    id: 'zero-sr-s', brand: 'zero', model: 'SR/S', year: 2024, cat: 'sport',
    cc: null, hp: 110, nm: 190, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 229, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Zero SR/S — اسپرت.'
  },
  {
    id: 'zero-dsr-x', brand: 'zero', model: 'DSR/X', year: 2024, cat: 'adventure',
    cc: null, hp: 100, nm: 180, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 247, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Zero DSR/X — ادونچر.'
  },
  {
    id: 'zero-fxe', brand: 'zero', model: 'FXE', year: 2024, cat: 'pakdashti',
    cc: null, hp: 11, nm: 106, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 85, weight: 135, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Zero FXE — پاکشتی.'
  },
  {
    id: 'livewire-one', brand: 'livewire', model: 'One', year: 2024, cat: 'naked',
    cc: null, hp: 105, nm: 116, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 177, weight: 249, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'LiveWire One — نیکد.'
  },
  {
    id: 'livewire-s2-del-mar', brand: 'livewire', model: 'S2 Del Mar', year: 2024, cat: 'naked',
    cc: null, hp: 84, nm: 116, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 198, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'LiveWire S2 Del Mar — نیکد.'
  },
  {
    id: 'energica-ego', brand: 'energica', model: 'Ego', year: 2024, cat: 'sport',
    cc: null, hp: 171, nm: 200, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 240, weight: 250, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Energica Ego — اسپرت.'
  },
  {
    id: 'energica-eva-ribelle', brand: 'energica', model: 'Eva Ribelle', year: 2024, cat: 'naked',
    cc: null, hp: 169, nm: 220, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 260, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Energica Eva Ribelle — نیکد.'
  },
  {
    id: 'moto-guzzi-v7-850', brand: 'moto-guzzi', model: 'V7 850', year: 2024, cat: 'cruiser',
    cc: 853, hp: 65, nm: 73, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 218, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Moto Guzzi V7 850 — کروزر با موتور 853 سی‌سی.'
  },
  {
    id: 'moto-guzzi-v85-tt', brand: 'moto-guzzi', model: 'V85 TT', year: 2024, cat: 'adventure',
    cc: 853, hp: 76, nm: 82, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 190, weight: 229, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Moto Guzzi V85 TT — ادونچر با موتور 853 سی‌سی.'
  },
  {
    id: 'moto-guzzi-v100-mandello', brand: 'moto-guzzi', model: 'V100 Mandello', year: 2024, cat: 'adventure',
    cc: 1042, hp: 115, nm: 105, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 220, weight: 233, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Moto Guzzi V100 Mandello — ادونچر با موتور 1042 سی‌سی.'
  },
  {
    id: 'moto-guzzi-v9-bobber', brand: 'moto-guzzi', model: 'V9 Bobber', year: 2024, cat: 'cruiser',
    cc: 853, hp: 65, nm: 73, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 170, weight: 210, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Moto Guzzi V9 Bobber — کروزر با موتور 853 سی‌سی.'
  },
  {
    id: 'vespa-gts-300', brand: 'vespa', model: 'GTS 300', year: 2024, cat: 'scooter',
    cc: 278, hp: 24, nm: 26, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 190, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Vespa GTS 300 — اسکوتر با موتور 278 سی‌سی.'
  },
  {
    id: 'vespa-primavera-125', brand: 'vespa', model: 'Primavera 125', year: 2024, cat: 'scooter',
    cc: 125, hp: 12, nm: 11, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 100, weight: 113, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Vespa Primavera 125 — اسکوتر با موتور 125 سی‌سی.'
  },
  {
    id: 'vespa-sprint-150', brand: 'vespa', model: 'Sprint 150', year: 2024, cat: 'scooter',
    cc: 155, hp: 13, nm: 14, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 100, weight: 117, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Vespa Sprint 150 — اسکوتر با موتور 155 سی‌سی.'
  },
  {
    id: 'piaggio-beverly-300', brand: 'piaggio', model: 'Beverly 300', year: 2024, cat: 'scooter',
    cc: 278, hp: 26, nm: 27, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 130, weight: 195, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Piaggio Beverly 300 — اسکوتر با موتور 278 سی‌سی.'
  },
  {
    id: 'piaggio-mp3-300', brand: 'piaggio', model: 'MP3 300', year: 2024, cat: 'scooter',
    cc: 278, hp: 26, nm: 27, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 130, weight: 235, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Piaggio MP3 300 — اسکوتر با موتور 278 سی‌سی.'
  },
  {
    id: 'husqvarna-vitpilen-401', brand: 'husqvarna', model: 'Vitpilen 401', year: 2024, cat: 'naked',
    cc: 373, hp: 44, nm: 37, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 157, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Husqvarna Vitpilen 401 — نیکد با موتور 373 سی‌سی.'
  },
  {
    id: 'husqvarna-svartpilen-401', brand: 'husqvarna', model: 'Svartpilen 401', year: 2024, cat: 'naked',
    cc: 373, hp: 44, nm: 37, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 158, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Husqvarna Svartpilen 401 — نیکد با موتور 373 سی‌سی.'
  },
  {
    id: 'husqvarna-norden-901', brand: 'husqvarna', model: 'Norden 901', year: 2024, cat: 'adventure',
    cc: 889, hp: 105, nm: 100, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 204, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Husqvarna Norden 901 — ادونچر با موتور 889 سی‌سی.'
  },
  {
    id: 'husqvarna-fe-450', brand: 'husqvarna', model: 'FE 450', year: 2024, cat: 'offroad',
    cc: 450, hp: null, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 112, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Husqvarna FE 450 — آفرود با موتور 450 سی‌سی.'
  },
  {
    id: 'husqvarna-tc-250', brand: 'husqvarna', model: 'TC 250', year: 2024, cat: 'offroad',
    cc: 249, hp: 51, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 110, weight: 105, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Husqvarna TC 250 — آفرود با موتور 249 سی‌سی.'
  },
  {
    id: 'gasgas-ec-300', brand: 'gasgas', model: 'EC 300', year: 2024, cat: 'offroad',
    cc: 299, hp: 50, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 108, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'GasGas EC 300 — آفرود با موتور 299 سی‌سی.'
  },
  {
    id: 'gasgas-ec-250', brand: 'gasgas', model: 'EC 250', year: 2024, cat: 'offroad',
    cc: 249, hp: 48, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 106, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'GasGas EC 250 — آفرود با موتور 249 سی‌سی.'
  },
  {
    id: 'gasgas-mc-450f', brand: 'gasgas', model: 'MC 450F', year: 2024, cat: 'offroad',
    cc: 450, hp: 60, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 110, weight: 110, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'GasGas MC 450F — آفرود با موتور 450 سی‌سی.'
  },
  {
    id: 'gasgas-es-700', brand: 'gasgas', model: 'ES 700', year: 2024, cat: 'naked',
    cc: 693, hp: 74, nm: 73, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 175, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'GasGas ES 700 — نیکد با موتور 693 سی‌سی.'
  },
  {
    id: 'beta-rr-300', brand: 'beta', model: 'RR 300', year: 2024, cat: 'offroad',
    cc: 293, hp: 50, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 105, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Beta RR 300 — آفرود با موتور 293 سی‌سی.'
  },
  {
    id: 'beta-xtrainer-300', brand: 'beta', model: 'Xtrainer 300', year: 2024, cat: 'offroad',
    cc: 293, hp: 45, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 110, weight: 108, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Beta Xtrainer 300 — آفرود با موتور 293 سی‌سی.'
  },
  {
    id: 'beta-rr-480', brand: 'beta', model: 'RR 480', year: 2024, cat: 'offroad',
    cc: 478, hp: 57, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 130, weight: 115, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Beta RR 480 — آفرود با موتور 478 سی‌سی.'
  },
  {
    id: 'sherco-se-300', brand: 'sherco', model: 'SE 300', year: 2024, cat: 'offroad',
    cc: 293, hp: 50, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 108, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Sherco SE 300 — آفرود با موتور 293 سی‌سی.'
  },
  {
    id: 'sherco-scf-500', brand: 'sherco', model: 'SCF 500', year: 2024, cat: 'offroad',
    cc: 478, hp: 56, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 130, weight: 112, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Sherco SCF 500 — آفرود با موتور 478 سی‌سی.'
  },
  {
    id: 'fantic-caballero-500', brand: 'fantic', model: 'Caballero 500', year: 2024, cat: 'naked',
    cc: 450, hp: 45, nm: 43, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 150, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Fantic Caballero 500 — نیکد با موتور 450 سی‌سی.'
  },
  {
    id: 'fantic-xef-250', brand: 'fantic', model: 'XEF 250', year: 2024, cat: 'offroad',
    cc: 249, hp: 40, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 120, weight: 115, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Fantic XEF 250 — آفرود با موتور 249 سی‌سی.'
  },
  {
    id: 'cfmoto-250sr', brand: 'cfmoto', model: '250SR', year: 2024, cat: 'sport',
    cc: 250, hp: 27, nm: 22, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 150, weight: 155, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'CFMoto 250SR — اسپرت با موتور 250 سی‌سی.'
  },
  {
    id: 'cfmoto-450sr', brand: 'cfmoto', model: '450SR', year: 2024, cat: 'sport',
    cc: 449, hp: 50, nm: 39, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 190, weight: 179, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'CFMoto 450SR — اسپرت با موتور 449 سی‌سی.'
  },
  {
    id: 'cfmoto-650mt', brand: 'cfmoto', model: '650MT', year: 2024, cat: 'adventure',
    cc: 649, hp: 70, nm: 62, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 213, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'CFMoto 650MT — ادونچر با موتور 649 سی‌سی.'
  },
  {
    id: 'cfmoto-800mt', brand: 'cfmoto', model: '800MT', year: 2024, cat: 'adventure',
    cc: 799, hp: 95, nm: 77, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 231, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'CFMoto 800MT — ادونچر با موتور 799 سی‌سی.'
  },
  {
    id: 'cfmoto-700cl-x', brand: 'cfmoto', model: '700CL-X', year: 2024, cat: 'naked',
    cc: 693, hp: 74, nm: 68, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 180, weight: 196, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'CFMoto 700CL-X — نیکد با موتور 693 سی‌سی.'
  },
  {
    id: 'cfmoto-450mt', brand: 'cfmoto', model: '450MT', year: 2024, cat: 'adventure',
    cc: 449, hp: 44, nm: 42, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 179, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'CFMoto 450MT — ادونچر با موتور 449 سی‌سی.'
  },
  {
    id: 'cfmoto-150nk', brand: 'cfmoto', model: '150NK', year: 2024, cat: 'naked',
    cc: 150, hp: 11, nm: 13, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 110, weight: 145, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'CFMoto 150NK — نیکد با موتور 150 سی‌سی.'
  },
  {
    id: 'qjmotor-srk-600', brand: 'qjmotor', model: 'SRK 600', year: 2024, cat: 'sport',
    cc: 554, hp: 60, nm: 55, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 190, weight: 215, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'QJ Motor SRK 600 — اسپرت با موتور 554 سی‌سی.'
  },
  {
    id: 'qjmotor-srt-550', brand: 'qjmotor', model: 'SRT 550', year: 2024, cat: 'adventure',
    cc: 554, hp: 56, nm: 52, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 175, weight: 220, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'QJ Motor SRT 550 — ادونچر با موتور 554 سی‌سی.'
  },
  {
    id: 'qjmotor-srv-300', brand: 'qjmotor', model: 'SRV 300', year: 2024, cat: 'cruiser',
    cc: 296, hp: 30, nm: 26, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 140, weight: 163, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'QJ Motor SRV 300 — کروزر با موتور 296 سی‌سی.'
  },
  {
    id: 'qjmotor-fort-350', brand: 'qjmotor', model: 'Fort 350', year: 2024, cat: 'scooter',
    cc: 330, hp: 30, nm: 31, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 140, weight: 195, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'QJ Motor Fort 350 — اسکوتر با موتور 330 سی‌سی.'
  },
  {
    id: 'zontes-310r', brand: 'zontes', model: '310R', year: 2024, cat: 'naked',
    cc: 312, hp: 35, nm: 32, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 155, weight: 158, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Zontes 310R — نیکد با موتور 312 سی‌سی.'
  },
  {
    id: 'zontes-310t', brand: 'zontes', model: '310T', year: 2024, cat: 'adventure',
    cc: 312, hp: 35, nm: 32, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 150, weight: 175, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Zontes 310T — ادونچر با موتور 312 سی‌سی.'
  },
  {
    id: 'zontes-350r', brand: 'zontes', model: '350R', year: 2024, cat: 'naked',
    cc: 348, hp: 39, nm: 35, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 165, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Zontes 350R — نیکد با موتور 348 سی‌سی.'
  },
  {
    id: 'zontes-703f', brand: 'zontes', model: '703F', year: 2024, cat: 'adventure',
    cc: 699, hp: 95, nm: 85, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 230, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Zontes 703F — ادونچر با موتور 699 سی‌سی.'
  },
  {
    id: 'voge-300rr', brand: 'voge', model: '300RR', year: 2024, cat: 'sport',
    cc: 292, hp: 29, nm: 25, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 150, weight: 160, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Voge 300RR — اسپرت با موتور 292 سی‌سی.'
  },
  {
    id: 'voge-500ds', brand: 'voge', model: '500DS', year: 2024, cat: 'adventure',
    cc: 471, hp: 47, nm: 42, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 170, weight: 200, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Voge 500DS — ادونچر با موتور 471 سی‌سی.'
  },
  {
    id: 'voge-525dsx', brand: 'voge', model: '525DSX', year: 2024, cat: 'adventure',
    cc: 494, hp: 49, nm: 45, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 175, weight: 205, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Voge 525DSX — ادونچر با موتور 494 سی‌سی.'
  },
  {
    id: 'voge-650ds', brand: 'voge', model: '650DS', year: 2024, cat: 'adventure',
    cc: 649, hp: 50, nm: 55, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 170, weight: 210, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Voge 650DS — ادونچر با موتور 649 سی‌سی.'
  },
  {
    id: 'haojue-dr-160', brand: 'haojue', model: 'DR 160', year: 2024, cat: 'naked',
    cc: 162, hp: 15, nm: 14, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 120, weight: 135, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Haojue DR 160 — نیکد با موتور 162 سی‌سی.'
  },
  {
    id: 'haojue-nk-150', brand: 'haojue', model: 'NK 150', year: 2024, cat: 'naked',
    cc: 150, hp: 12, nm: 12, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 110, weight: 130, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Haojue NK 150 — نیکد با موتور 150 سی‌سی.'
  },
  {
    id: 'kove-450-rally', brand: 'kove', model: '450 Rally', year: 2024, cat: 'offroad',
    cc: 449, hp: 51, nm: 40, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 155, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kove 450 Rally — آفرود با موتور 449 سی‌سی.'
  },
  {
    id: 'kove-800x', brand: 'kove', model: '800X', year: 2024, cat: 'adventure',
    cc: 799, hp: 95, nm: 80, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 220, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kove 800X — ادونچر با موتور 799 سی‌سی.'
  },
  {
    id: 'bimota-tesi-h2', brand: 'bimota', model: 'Tesi H2', year: 2024, cat: 'sport',
    cc: 998, hp: 231, nm: 141, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 300, weight: 258, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Bimota Tesi H2 — اسپرت با موتور 998 سی‌سی.'
  },
  {
    id: 'bimota-kb4', brand: 'bimota', model: 'KB4', year: 2024, cat: 'sport',
    cc: 1000, hp: 142, nm: 111, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 250, weight: 194, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Bimota KB4 — اسپرت با موتور 1000 سی‌سی.'
  },
  {
    id: 'arch-kr-gt-1', brand: 'arch', model: 'KR GT-1', year: 2024, cat: 'cruiser',
    cc: 2032, hp: 121, nm: 117, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 200, weight: 244, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Arch KR GT-1 — کروزر با موتور 2032 سی‌سی.'
  },
  {
    id: 'kymco-ak-550', brand: 'kymco', model: 'AK 550', year: 2024, cat: 'scooter',
    cc: 550, hp: 51, nm: 55, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 160, weight: 233, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kymco AK 550 — اسکوتر با موتور 550 سی‌سی.'
  },
  {
    id: 'kymco-xciting-400', brand: 'kymco', model: 'Xciting 400', year: 2024, cat: 'scooter',
    cc: 400, hp: 35, nm: 37, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 135, weight: 218, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kymco Xciting 400 — اسکوتر با موتور 400 سی‌سی.'
  },
  {
    id: 'kymco-like-125', brand: 'kymco', model: 'Like 125', year: 2024, cat: 'scooter',
    cc: 124, hp: 11, nm: 11, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 100, weight: 118, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kymco Like 125 — اسکوتر با موتور 124 سی‌سی.'
  },
  {
    id: 'kymco-agility-125', brand: 'kymco', model: 'Agility 125', year: 2024, cat: 'scooter',
    cc: 124, hp: 11, nm: 11, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 100, weight: 115, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Kymco Agility 125 — اسکوتر با موتور 124 سی‌سی.'
  },
  {
    id: 'peugeot-django-125', brand: 'peugeot', model: 'Django 125', year: 2024, cat: 'scooter',
    cc: 125, hp: 12, nm: 11, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 100, weight: 135, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Peugeot Django 125 — اسکوتر با موتور 125 سی‌سی.'
  },
  {
    id: 'peugeot-tweet-125', brand: 'peugeot', model: 'Tweet 125', year: 2024, cat: 'scooter',
    cc: 125, hp: 11, nm: 10, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 100, weight: 121, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Peugeot Tweet 125 — اسکوتر با موتور 125 سی‌سی.'
  },
  {
    id: 'peugeot-metropolis-400', brand: 'peugeot', model: 'Metropolis 400', year: 2024, cat: 'scooter',
    cc: 400, hp: 35, nm: 37, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 135, weight: 250, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Peugeot Metropolis 400 — اسکوتر با موتور 400 سی‌سی.'
  },
  {
    id: 'keeway-k-light-200', brand: 'keeway', model: 'K-Light 200', year: 2024, cat: 'cruiser',
    cc: 197, hp: 14, nm: 14, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 110, weight: 150, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Keeway K-Light 200 — کروزر با موتور 197 سی‌سی.'
  },
  {
    id: 'keeway-vieste-300', brand: 'keeway', model: 'Vieste 300', year: 2024, cat: 'scooter',
    cc: 278, hp: 25, nm: 26, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 130, weight: 190, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Keeway Vieste 300 — اسکوتر با موتور 278 سی‌سی.'
  },
  {
    id: 'bajaj-pulsar-150', brand: 'bajaj', model: 'Pulsar 150', year: 2024, cat: 'pakdashti',
    cc: 149, hp: 14, nm: 13, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 110, weight: 141, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Bajaj Pulsar 150 — پاکشتی با موتور 149 سی‌سی.'
  },
  {
    id: 'bajaj-pulsar-220f', brand: 'bajaj', model: 'Pulsar 220F', year: 2024, cat: 'pakdashti',
    cc: 220, hp: 21, nm: 19, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 140, weight: 155, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Bajaj Pulsar 220F — پاکشتی با موتور 220 سی‌سی.'
  },
  {
    id: 'bajaj-dominar-400', brand: 'bajaj', model: 'Dominar 400', year: 2024, cat: 'naked',
    cc: 373, hp: 40, nm: 35, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 160, weight: 187, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Bajaj Dominar 400 — نیکد با موتور 373 سی‌سی.'
  },
  {
    id: 'bajaj-avenger-220', brand: 'bajaj', model: 'Avenger 220', year: 2024, cat: 'cruiser',
    cc: 220, hp: 19, nm: 17, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 130, weight: 156, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Bajaj Avenger 220 — کروزر با موتور 220 سی‌سی.'
  },
  {
    id: 'bajaj-platina-100', brand: 'bajaj', model: 'Platina 100', year: 2024, cat: 'pakdashti',
    cc: 102, hp: 8, nm: 8, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 90, weight: 117, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Bajaj Platina 100 — پاکشتی با موتور 102 سی‌سی.'
  },
  {
    id: 'bajaj-ct-100', brand: 'bajaj', model: 'CT 100', year: 2024, cat: 'pakdashti',
    cc: 102, hp: 8, nm: 8, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 90, weight: 112, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Bajaj CT 100 — پاکشتی با موتور 102 سی‌سی.'
  },
  {
    id: 'hero-splendor-plus', brand: 'hero', model: 'Splendor Plus', year: 2024, cat: 'pakdashti',
    cc: 97, hp: 8, nm: 8, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 90, weight: 112, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Hero Splendor Plus — پاکشتی با موتور 97 سی‌سی.'
  },
  {
    id: 'hero-hf-deluxe', brand: 'hero', model: 'HF Deluxe', year: 2024, cat: 'pakdashti',
    cc: 97, hp: 8, nm: 8, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 90, weight: 110, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Hero HF Deluxe — پاکشتی با موتور 97 سی‌سی.'
  },
  {
    id: 'hero-passion-pro', brand: 'hero', model: 'Passion Pro', year: 2024, cat: 'pakdashti',
    cc: 113, hp: 9, nm: 9, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 100, weight: 116, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Hero Passion Pro — پاکشتی با موتور 113 سی‌سی.'
  },
  {
    id: 'hero-xpulse-200', brand: 'hero', model: 'Xpulse 200', year: 2024, cat: 'offroad',
    cc: 199, hp: 19, nm: 18, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 120, weight: 158, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Hero Xpulse 200 — آفرود با موتور 199 سی‌سی.'
  },
  {
    id: 'hero-glamour-125', brand: 'hero', model: 'Glamour 125', year: 2024, cat: 'pakdashti',
    cc: 124, hp: 11, nm: 11, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 110, weight: 125, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Hero Glamour 125 — پاکشتی با موتور 124 سی‌سی.'
  },
  {
    id: 'hero-destini-125', brand: 'hero', model: 'Destini 125', year: 2024, cat: 'scooter',
    cc: 124, hp: 9, nm: 10, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 100, weight: 115, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Hero Destini 125 — اسکوتر با موتور 124 سی‌سی.'
  },
  {
    id: 'tvs-raider-125', brand: 'tvs', model: 'Raider 125', year: 2024, cat: 'pakdashti',
    cc: 124, hp: 11, nm: 11, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 110, weight: 121, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'TVS Raider 125 — پاکشتی با موتور 124 سی‌سی.'
  },
  {
    id: 'tvs-jupiter-110', brand: 'tvs', model: 'Jupiter 110', year: 2024, cat: 'scooter',
    cc: 109, hp: 8, nm: 9, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 95, weight: 108, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'TVS Jupiter 110 — اسکوتر با موتور 109 سی‌سی.'
  },
  {
    id: 'tvs-ronin-225', brand: 'tvs', model: 'Ronin 225', year: 2024, cat: 'naked',
    cc: 225, hp: 20, nm: 20, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 125, weight: 160, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'TVS Ronin 225 — نیکد با موتور 225 سی‌سی.'
  },
  {
    id: 'tvs-apache-rr-310', brand: 'tvs', model: 'Apache RR 310', year: 2024, cat: 'sport',
    cc: 312, hp: 34, nm: 27, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 160, weight: 174, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'TVS Apache RR 310 — اسپرت با موتور 312 سی‌سی.'
  },
  {
    id: 'jawa-42', brand: 'jawa', model: '42', year: 2024, cat: 'cruiser',
    cc: 293, hp: 27, nm: 27, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 130, weight: 182, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Jawa 42 — کروزر با موتور 293 سی‌سی.'
  },
  {
    id: 'jawa-42-bobber', brand: 'jawa', model: '42 Bobber', year: 2024, cat: 'cruiser',
    cc: 334, hp: 30, nm: 32, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 130, weight: 185, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Jawa 42 Bobber — کروزر با موتور 334 سی‌سی.'
  },
  {
    id: 'yezdi-adventure', brand: 'yezdi', model: 'Adventure', year: 2024, cat: 'adventure',
    cc: 334, hp: 30, nm: 30, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 140, weight: 188, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yezdi Adventure — ادونچر با موتور 334 سی‌سی.'
  },
  {
    id: 'yezdi-roadster', brand: 'yezdi', model: 'Roadster', year: 2024, cat: 'naked',
    cc: 334, hp: 30, nm: 30, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 140, weight: 185, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Yezdi Roadster — نیکد با موتور 334 سی‌سی.'
  },
  {
    id: 'bsa-gold-star-650', brand: 'bsa', model: 'Gold Star 650', year: 2024, cat: 'naked',
    cc: 652, hp: 45, nm: 55, cooling: null, gearbox: null, fuelSys: 'both',
    fuel: null, top: 160, weight: 201, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'BSA Gold Star 650 — نیکد با موتور 652 سی‌سی.'
  },
  {
    id: 'surron-storm-bee', brand: 'surron', model: 'Storm Bee', year: 2024, cat: 'offroad',
    cc: null, hp: null, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 110, weight: 124, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Sur-Ron Storm Bee — آفرود.'
  },
  {
    id: 'talaria-sting-r', brand: 'talaria', model: 'Sting R', year: 2024, cat: 'offroad',
    cc: null, hp: null, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 100, weight: 66, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Talaria Sting R — آفرود.'
  },
  {
    id: 'cake-kalk-or', brand: 'cake', model: 'Kalk OR', year: 2024, cat: 'offroad',
    cc: null, hp: null, nm: null, cooling: null, gearbox: null, fuelSys: 'efi',
    fuel: null, top: 90, weight: 78, tank: null,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR', updated: null, source: '' },
    pros: [], cons: [],
    desc: 'Cake Kalk OR — آفرود.'
  },
  {
    id: 'kabir-125', brand: 'kabir', model: 'Kabir 125', year: 2024, cat: 'pakdashti',
    cc: 124, hp: null, nm: null, cooling: 'هوا', gearbox: null, fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [],
    prices: { factory: null, market: 370000000, cur: 'IRR', updated: 'آذر ۱۴۰۵', source: 'اسب بخار — لیست کبیر موتور (آذر ۱۴۰۵)' },
    pros: [], cons: [],
    desc: 'موتور ۱۲۴ سی‌سی کبیر موتور؛ زیربند شهری اقتصادی با شبکه خدمات گسترده.'
  },
  {
    id: 'kavir-cdi150', brand: 'kavir', model: 'CDI 150', year: 2024, cat: 'pakdashti',
    cc: 149, hp: null, nm: null, cooling: 'هوا', gearbox: null, fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [],
    prices: { factory: null, market: 461000000, cur: 'IRR', updated: 'آذر ۱۴۰۵', source: 'اسب بخار — لیست کویر موتور (آذر ۱۴۰۵)' },
    pros: [], cons: [],
    desc: 'موتور ۱۴۹ سی‌سی کویر از خانواده CDI؛ پاکشتی کاری با مصرف متعادل.'
  },
  {
    id: 'kavir-cdi200', brand: 'kavir', model: 'CDI 200', year: 2024, cat: 'pakdashti',
    cc: 197, hp: null, nm: null, cooling: 'هوا', gearbox: null, fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [],
    prices: { factory: null, market: 479000000, cur: 'IRR', updated: 'آذر ۱۴۰۵', source: 'اسب بخار — لیست کویر موتور (آذر ۱۴۰۵)' },
    pros: [], cons: [],
    desc: 'نسخه ۱۹۷ سی‌سی خانواده CDI کویر؛ مناسب باربری و مسیرهای طولانی‌تر.'
  },
  {
    id: 'niroomotor-cl150', brand: 'niroomotor', model: 'Galaxy CL 150', year: 2024, cat: 'pakdashti',
    cc: 149, hp: null, nm: null, cooling: 'هوا', gearbox: null, fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [],
    prices: { factory: null, market: 388000000, cur: 'IRR', updated: 'آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: [], cons: [],
    desc: 'موتور ۱۴۹ سی‌سی گلکسی CL150 نیرو موتور؛ گزینه اقتصادی پیک و تردد شهری.'
  },
  {
    id: 'niroomotor-bx200', brand: 'niroomotor', model: 'BX 200 (طرح باکسر)', year: 2024, cat: 'pakdashti',
    cc: 197, hp: null, nm: null, cooling: 'هوا', gearbox: null, fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [],
    prices: { factory: null, market: 493600000, cur: 'IRR', updated: 'آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: [], cons: [],
    desc: 'موتور ۱۹۷ سی‌سی طرح باکسر با عرضه نیرو موتور؛ حجم بالا با قیمت پایین.'
  },
  {
    id: 'niroomotor-shekari200', brand: 'niroomotor', model: 'Shekari 200', year: 2024, cat: 'pakdashti',
    cc: 199, hp: null, nm: null, cooling: 'هوا', gearbox: null, fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [],
    prices: { factory: null, market: 514100000, cur: 'IRR', updated: 'آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: [], cons: [],
    desc: 'نسخه ۱۹۹ سی‌سی شکاری نیرو موتور؛ پاکشتی بزرگ‌تر برای کار و سفر کوتاه.'
  },
  {
    id: 'niroomotor-ehsan150', brand: 'niroomotor', model: 'Ehsan 150', year: 2024, cat: 'pakdashti',
    cc: 150, hp: null, nm: null, cooling: 'هوا', gearbox: null, fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [],
    prices: { factory: null, market: 271000000, cur: 'IRR', updated: 'آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: [], cons: [],
    desc: 'ارزان‌ترین موتور شهری لیست نیرو موتور؛ ۱۵۰ سی‌سی با قیمت اقتصادی.'
  },
  {
    id: 'niroomotor-ehsan200', brand: 'niroomotor', model: 'Ehsan 200', year: 2024, cat: 'pakdashti',
    cc: 199, hp: null, nm: null, cooling: 'هوا', gearbox: null, fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [],
    prices: { factory: null, market: 417200000, cur: 'IRR', updated: 'آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: [], cons: [],
    desc: 'نسخه ۱۹۹ سی‌سی احسان نیرو موتور؛ پاکشتی کم‌هزینه با حجم بالا.'
  },
  {
    id: 'niroomotor-wave135', brand: 'niroomotor', model: 'Wave RD 135 (طرح)', year: 2024, cat: 'pakdashti',
    cc: 135, hp: null, nm: null, cooling: 'هوا', gearbox: null, fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [],
    prices: { factory: null, market: 480600000, cur: 'IRR', updated: 'آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: [], cons: [],
    desc: 'زیربند ۱۳۵ سی‌سی طرح ویو با عرضه نیرو موتور؛ پرطرفدار در بازار ایران.'
  },
  {
    id: 'niroomotor-aeroxcopy', brand: 'niroomotor', model: 'Aerox 155 (طرح)', year: 2024, cat: 'scooter',
    cc: 155, hp: null, nm: null, cooling: 'هوا', gearbox: null, fuelSys: 'both',
    fuel: null, top: null, weight: null, tank: null,
    colors: [],
    prices: { factory: null, market: 501600000, cur: 'IRR', updated: 'آذر ۱۴۰۵', source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: [], cons: [],
    desc: 'اسکوتر ۱۵۵ سی‌سی طرح آیروکس؛ نسخه اقتصادی اسکوترهای ژاپنی در ایران.'
  },
  {
    id: 'yamaha-vino', brand: 'yamaha', model: 'Vino 50', year: 2019, cat: 'pakdashti',
    cc: 49, hp: 3.2, nm: 3.5, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: 1.6, top: 60, weight: 79, tank: 4.5,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR',
              updated: null,
              source: '' },
    pros: [], cons: [],
    desc: 'اسکوتر کلاسیک ۵۰ سی‌سی یاماها با طراحی رترو؛ از پرفروش‌ترین موپدهای ژاپن و پرطرفدار در بازار ایران.'
  },
  {
    id: 'yamaha-vox', brand: 'yamaha', model: 'Vox 50', year: 2015, cat: 'pakdashti',
    cc: 49, hp: 3.2, nm: 3.5, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: 1.6, top: 60, weight: 81, tank: 4.4,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR',
              updated: null,
              source: '' },
    pros: [], cons: [],
    desc: 'اسکوتر ۵۰ سی‌سی یاماها با ظاهر مکعبی و چراغ مربعی؛ نسخه ژاپنی محبوب در بازار دست‌دوم ایران.'
  },
  {
    id: 'yamaha-jog', brand: 'yamaha', model: 'Jog 50', year: 2020, cat: 'pakdashti',
    cc: 49, hp: 3.2, nm: 3.8, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: 1.6, top: 60, weight: 79, tank: 4.5,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR',
              updated: null,
              source: '' },
    pros: [], cons: [],
    desc: 'موپد ۵۰ سی‌سی یاماها با شاسی سبک و مصرف بسیار کم؛ یکی از رایج‌ترین پاکشتی‌های وارداتی ایران.'
  },
  {
    id: 'yamaha-gear125', brand: 'yamaha', model: 'Gear 125', year: 2023, cat: 'pakdashti',
    cc: 125, hp: 8.9, nm: 9.5, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'efi',
    fuel: 2.2, top: 100, weight: 96, tank: 4.2,
    colors: [],
    prices: { factory: null, market: 625000000, cur: 'IRR',
              updated: 'آذر ۱۴۰۵',
              source: 'زوموتور — قیمت بازار (آذر ۱۴۰۵)' },
    pros: [], cons: [],
    desc: 'اسکوتر ۱۲۵ سی‌سی یاماها با صندلی بلند و تعلیق راحت؛ نسخه‌ای که در ایران با قیمت رسمی عرضه می‌شود.'
  },
  {
    id: 'suzuki-lets4', brand: 'suzuki', model: "Let's 4", year: 2018, cat: 'pakdashti',
    cc: 49, hp: 3.7, nm: 3.9, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: 1.6, top: 60, weight: 79, tank: 4.5,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR',
              updated: null,
              source: '' },
    pros: [], cons: [],
    desc: 'نسل چهارم اسکوتر Let\'s سوزوکی با موتور ۴ زمانه ۵۰ سی‌سی؛ سبک و کم‌مصرف برای تردد شهری.'
  },
  {
    id: 'suzuki-lets5', brand: 'suzuki', model: "Let's 5", year: 2020, cat: 'pakdashti',
    cc: 49, hp: 3.7, nm: 3.9, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: 1.6, top: 60, weight: 80, tank: 4.5,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR',
              updated: null,
              source: '' },
    pros: [], cons: [],
    desc: 'نسل پنجم Let\'s سوزوکی؛ اسکوتر ۵۰ سی‌سی چهارزمانه با مصرف حدود ۱.۶ لیتر در ۱۰۰ کیلومتر.'
  },
  {
    id: 'suzuki-lets', brand: 'suzuki', model: "Let's 50", year: 2012, cat: 'pakdashti',
    cc: 49, hp: 3.4, nm: 3.6, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'carb',
    fuel: 1.6, top: 60, weight: 76, tank: 4.5,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR',
              updated: null,
              source: '' },
    pros: [], cons: [],
    desc: 'نسل‌های اولیه اسکوتر Let\'s سوزوکی؛ پاکشتی سبک با نگهداری ساده و قطعات فراوان.'
  },
  {
    id: 'suzuki-address100', brand: 'suzuki', model: 'Address 100', year: 2019, cat: 'pakdashti',
    cc: 99, hp: 6.6, nm: 7, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'efi',
    fuel: 2.0, top: 85, weight: 99, tank: 5,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR',
              updated: null,
              source: '' },
    pros: [], cons: [],
    desc: 'اسکوتر ۱۰۰ سی‌سی سوزوکی با موتور چهارزمانه؛ کمی بزرگ‌تر از مدل‌های ۵۰ و مناسب مسیرهای شهری.'
  },
  {
    id: 'suzuki-address50', brand: 'suzuki', model: 'Address 50', year: 2019, cat: 'pakdashti',
    cc: 49, hp: 3.9, nm: 3.8, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: 1.6, top: 60, weight: 83, tank: 4.8,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR',
              updated: null,
              source: '' },
    pros: [], cons: [],
    desc: 'نسخه ۵۰ سی‌سی Address سوزوکی؛ اقتصادی و کم‌هزینه برای تردد روزمره.'
  },
  {
    id: 'suzuki-verda50', brand: 'suzuki', model: 'Verda 50', year: 2018, cat: 'pakdashti',
    cc: 49, hp: 3.6, nm: 3.7, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: 1.6, top: 60, weight: 80, tank: 4.5,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR',
              updated: null,
              source: '' },
    pros: [], cons: [],
    desc: 'اسکوتر ۵۰ سی‌سی سوزوکی (Verda) با طراحی ساده و مصرف کم؛ در بازار ایران به‌صورت وارداتی موجود است.'
  },
  {
    id: 'honda-zoomer', brand: 'honda', model: 'Zoomer 50', year: 2018, cat: 'pakdashti',
    cc: 49, hp: 3.9, nm: 3.8, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'both',
    fuel: 1.6, top: 60, weight: 82, tank: 5,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR',
              updated: null,
              source: '' },
    pros: [], cons: [],
    desc: 'اسکوتر ۵۰ سی‌سی هوندا با قاب لوله‌ای نمایان و چرخ‌های پهن؛ از خاص‌ترین موپدهای وارداتی ایران.'
  },
  {
    id: 'honda-joker90', brand: 'honda', model: 'Joker 90', year: 1999, cat: 'pakdashti',
    cc: 89, hp: 5.4, nm: 5.6, cooling: 'هوا', gearbox: 'اتوماتیک CVT', fuelSys: 'carb',
    fuel: 2.0, top: 70, weight: 84, tank: 6.5,
    colors: [],
    prices: { factory: null, market: null, cur: 'IRR',
              updated: null,
              source: '' },
    pros: [], cons: [],
    desc: 'اسکوتر کلاسیک Joker هوندا با موتور ۸۹ سی‌سی دو زمانه؛ در بازار ایران با نام «جوکر» شناخته می‌شود.'
  }

];