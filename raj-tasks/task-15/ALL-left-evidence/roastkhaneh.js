'use strict';
/* ============================================================
   ROASTKHANEH — رُست‌خانه | دموی پورتفولیو (بدون بک‌اند)
   ============================================================ */

/* ------------------------------------------------------------
   ⚙️ SITE — تنظیمات مرکزی؛ برای استفادهٔ مجدد فقط همین را عوض کنید
   ------------------------------------------------------------ */
const SITE = {
  businessType: 'فروشگاه قهوه تخصصی و عمده',
  brandFa: 'رُست‌خانه',
  brandEn: 'ROASTKHANEH',
  tagline: 'برشته‌کاری قهوهٔ تخصصی — از خاستگاه تا فنجان',
  theme: { primary: '#3a2717', secondary: '#8a5a33', accent: '#c2793b', background: '#f4ecdd' },
  contact: {
    phoneFa: '۰۲۱–۹۱۰۰ ۸۸۴۴',
    phoneTel: '+982191008844',
    whatsapp: '989121112233',
    instagram: 'roastkhaneh',
    email: 'hi@roastkhaneh.example',
    address: 'تهران، خیابان کارگر شمالی، کوچهٔ صنم، پلاک ۱۲',
    hours: 'شنبه تا پنجشنبه — ۹ تا ۱۸'
  },
  shipping: { freeThreshold: 1500000 },
  subscription: { bagPrice: 289000, discount: 10 },
  seo: {
    title: 'رُست‌خانه | قهوه تخصصی و عمده — برشته‌کاری تخصصی تهران',
    description: 'برشته‌کاری قهوهٔ تخصصی در تهران؛ خرید خرد و عمدهٔ قهوهٔ تک‌خاستگاه و بلند، اشتراک قهوه، مشاوره و برشتهٔ اختصاصی برای کافه‌ها. تازه‌برشته، ارسال به سراسر ایران.'
  }
};

/* ---------------- Helpers ---------------- */
const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const nf = new Intl.NumberFormat('fa-IR');
const faNum = n => nf.format(n);
const money = n => faNum(n);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const normDigits = s => String(s).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const kgPrice = p => Math.round(p.price * 3.6 / 10000) * 10000;
const priceFor = (p, w) => (w === '1000' ? kgPrice(p) : p.price);
const discountPct = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;

/* ---------------- Data: origins ---------------- */
const FLAVORS = [['floral','گلی'],['fruity','میوه‌ای'],['chocolate','شکلاتی'],['nutty','آجیلی'],['spice','ادویه‌ای']];
const ORIGINS = [
  { id:'eth', fa:'اتیوپی', en:'ETHIOPIA', region:'ییرگاچفه — گِدئو', process:'شسته (واشد)', altitude:'۱٬۹۰۰ تا ۲٬۲۰۰ متر', variety:'ارقام بومی هایرلوم', score:88, roast:1, price:329000,
    notes:['گل بهاری','برگاموت','هلو زرد'],
    desc:'زادگاه قهوه؛ فنجانی چای‌مانند و پرآسید با عطر گلیِ تیز. اتیوپیِ شسته را حتی کسانی که قهوهٔ سیاه نمی‌خورند دوست دارند.',
    flavor:{floral:92,fruity:86,chocolate:28,nutty:22,spice:18} },
  { id:'ken', fa:'کنیا', en:'KENYA — AA', region:'نِیری — کاراتینا', process:'شسته (واشد)', altitude:'۱٬۷۰۰ تا ۱٬۹۰۰ متر', variety:'SL28 , SL34', score:87, roast:2, price:359000,
    notes:['تمشک','انار','شکرِ قهوه‌ای'],
    desc:'اسیدیتهٔ درخشان و جسور؛ کنیای AA همان فنجانی است که تعریف «توت‌مانند» را جدی می‌گیرد.',
    flavor:{floral:40,fruity:94,chocolate:45,nutty:30,spice:25} },
  { id:'col', fa:'کلمبیا', en:'COLOMBIA', region:'هویلا — سوپرمو', process:'شسته (واشد)', altitude:'۱٬۵۰۰ تا ۱٬۸۰۰ متر', variety:'کاستیلو، تیپیکا', score:86, roast:2, price:289000,
    notes:['کارامل','شکلات شیری','پوست پرتقال'],
    desc:'تعادل تمام‌عیار؛ شیرینی کارامل با تلخیِ مهربان. همه‌کارهٔ منو — از اسپرسو تا فیلتری.',
    flavor:{floral:35,fruity:60,chocolate:78,nutty:55,spice:20} },
  { id:'bra', fa:'برزیل', en:'BRAZIL', region:'میناس ژرایس — سانتوس', process:'طبیعی (نچرال)', altitude:'۹۰۰ تا ۱٬۲۵۰ متر', variety:'موندو نوو، کاتوای', score:84, roast:3, price:239000,
    notes:['فندک','شکلات تلخ','عسل'],
    desc:'بدنهٔ چرب و گردویی؛ ستون فقرات بلندهای اسپرسو و نرم‌کنندهٔ هر ترکیب.',
    flavor:{floral:15,fruity:40,chocolate:70,nutty:88,spice:22} },
  { id:'gtm', fa:'گواتمالا', en:'GUATEMALA', region:'آنتیگوا — درهٔ آتشفشانی', process:'شسته (واشد)', altitude:'۱٬۵۰۰ تا ۱٬۷۰۰ متر', variety:'بوربون، کاتورا', score:85, roast:3, price:279000,
    notes:['شکلات تلخ','ادویهٔ گرم','سیب سرخ'],
    desc:'فنجانی جدی و ادویه‌ای با بادیِ پُر؛ برای کسانی که قهوه را «غذا» می‌دانند.',
    flavor:{floral:22,fruity:48,chocolate:74,nutty:50,spice:62} },
  { id:'idn', fa:'اندونزی', en:'SUMATRA', region:'سوماترا — مانده‌لینگ', process:'نیمه‌شسته (وِت‌هال)', altitude:'۱٬۱۰۰ تا ۱٬۴۰۰ متر', variety:'اتانگا، جِمبر', score:83, roast:4, price:269000,
    notes:['خاکِ چوب','گیلاس سیاه','ادویهٔ تیره'],
    desc:'خاکی، چوبی و بی‌اعتنا به سبکی؛ سوماترا برای صبح‌های بارانی و فنجان‌های سنگین ساخته شده.',
    flavor:{floral:10,fruity:35,chocolate:66,nutty:48,spice:70} }
];

const ROASTS = [
  { fa:'روشن', sub:'اسکاندیناوی', c:['#b98a5c','#96683c'], desc:'برشتهٔ کوتاه؛ اسیدیته، عطر و نت‌های گلی و میوه‌ای سرِ جایشان هستند.', brews:['فیلتری','V60','شیمی'] },
  { fa:'روشن–متوسط', sub:'لایت سیتی', c:['#a5713f','#7c522c'], desc:'تعادل عطر و شیرینی؛ همه‌فن‌حریفِ فیلتری و اسپرسوی ملایم.', brews:['V60','موکاپات','اسپرسو'] },
  { fa:'متوسط', sub:'سیتی', c:['#8a5a33','#5f3c1e'], desc:'شیرینی کارامل و بدنهٔ متعادل؛ نقطهٔ طلای اسپرسو.', brews:['اسپرسو','موکاپات','فرنچ‌پرس'] },
  { fa:'متوسط–تیره', sub:'فول‌سیتی', c:['#6b4426','#422913'], desc:'تلخیِ مهربان و بدنهٔ سنگین؛ برای شیر و دم‌کرده‌های غلیظ.', brews:['اسپرسو','قهوه‌جوش','فرنچ‌پرس'] },
  { fa:'تیره', sub:'فرانسوی', c:['#4a2c15','#241407'], desc:'دودی، قوی و کلاسیک؛ قهوهٔ صبحانه به سبک قدیمی.', brews:['قهوه‌جوش','اسپرسو','فرنچ‌پرس'] }
];

/* ---------------- Data: products ---------------- */
const PRODUCTS = [
  { id:'eth-yirg', name:'اتیوپی ییرگاچفه گ۱', short:'ییرگاچفه گ۱', en:'YIRGACHEFFE G1', cat:'single', origin:'eth', originFa:'اتیوپی — ییرگاچفه', process:'شسته', altitude:'۲٬۰۰۰ متر', variety:'هایرلوم بومی', roast:1, score:88,
    price:329000, old:369000, rating:4.9, reviews:128, featured:true, order:12,
    notes:['گل بهاری','برگاموت','هلو'], tags:['پرفروش'],
    desc:'گل بهاری و برگاموت با ترشِ هلو؛ ییرگاچفهٔ درجه‌یک برای دم‌آوری فیلتری. هر فنجان، یک باغچهٔ بهاری.',
    bag:{base:'#efe4c8',deep:'#d0ba8c',label:'#fbf6ea',ink:'#3a2717',pattern:'waves',motif:'leaf'} },
  { id:'ken-aa', name:'کنیا کاراتینا AA', short:'کنیا AA', en:'KENYA AA', cat:'single', origin:'ken', originFa:'کنیا — نیِیری', process:'شسته', altitude:'۱٬۸۰۰ متر', variety:'SL28', roast:2, score:87,
    price:359000, old:null, rating:4.8, reviews:94, featured:false, order:11,
    notes:['تمشک','انار','شکر قهوه‌ای'], tags:[],
    desc:'تمشک و انار با اسیدیتهٔ درخشان؛ پرطمطراق‌ترین فنجان این قفسه.',
    bag:{base:'#b4643c',deep:'#8d4a26',label:'#f8efdd',ink:'#33200f',pattern:'dots',motif:'berry'} },
  { id:'col-huila', name:'کلمبیا هویلا سوپرمو', short:'هویلا', en:'HUILA SUPREMO', cat:'single', origin:'col', originFa:'کلمبیا — هویلا', process:'شسته', altitude:'۱٬۷۰۰ متر', variety:'کاستیلو', roast:2, score:86,
    price:289000, old:null, rating:4.8, reviews:212, featured:false, order:10,
    notes:['کارامل','شکلات شیری','پرتقال'], tags:['پرفروش'],
    desc:'کارامل و شکلات شیری با تلخیِ مهربان؛ همه‌کارهٔ منو.',
    bag:{base:'#c8933f',deep:'#a1701f',label:'#fdf7e7',ink:'#33230d',pattern:'waves',motif:'peak'} },
  { id:'bra-santos', name:'برزیل سانتوس فاین‌کاپ', short:'سانتوس', en:'SANTOS FINE CUP', cat:'single', origin:'bra', originFa:'برزیل — میناس ژرایس', process:'طبیعی', altitude:'۱٬۱۰۰ متر', variety:'موندو نوو', roast:3, score:84,
    price:239000, old:null, rating:4.6, reviews:341, featured:false, order:9,
    notes:['فندک','شکلات تلخ','عسل'], tags:[],
    desc:'بدنهٔ چرب، فندک و عسل؛ پایهٔ هر بلند اسپرسوی خوب.',
    bag:{base:'#6d7040',deep:'#53562b',label:'#f5efd9',ink:'#2b2b12',pattern:'dots',motif:'sun'} },
  { id:'gtm-antigua', name:'گواتمالا آنتیگوا', short:'آنتیگوا', en:'ANTIGUA', cat:'single', origin:'gtm', originFa:'گواتمالا — آنتیگوا', process:'شسته', altitude:'۱٬۶۰۰ متر', variety:'بوربون', roast:3, score:85,
    price:279000, old:null, rating:4.7, reviews:77, featured:false, order:8,
    notes:['شکلات تلخ','ادویه','سیب سرخ'], tags:[],
    desc:'ادویهٔ گرم و شکلات تلخ؛ قهوه‌ای جدی برای فنجان‌های جدی.',
    bag:{base:'#4a3120',deep:'#32200f',label:'#f6eeda',ink:'#32200f',pattern:'diag',motif:'volcano'} },
  { id:'idn-mandh', name:'سوماترا مانده‌لینگ', short:'مانده‌لینگ', en:'MANDHELING', cat:'single', origin:'idn', originFa:'اندونزی — سوماترا', process:'نیمه‌شسته', altitude:'۱٬۳۰۰ متر', variety:'اتانگا', roast:4, score:83,
    price:269000, old:null, rating:4.5, reviews:58, featured:false, order:7, isNew:true,
    notes:['خاک چوب','گیلاس سیاه','ادویه'], tags:['جدید'],
    desc:'خاکی و چوبی با گیلاس سیاه؛ سنگین و ماندگار.',
    bag:{base:'#2f251b',deep:'#1c140c',label:'#efe6d0',ink:'#2f251b',pattern:'waves',motif:'wave'} },
  { id:'esp-house', name:'اسپرسو بلندِ «خانه»', short:'بلند خانه', en:'HOUSE ESPRESSO', cat:'espresso', origin:'blend', originFa:'ترکیب ۸۰/۲۰ عربیکا/روبوستا', process:'ترکیبی', altitude:'—', variety:'برزیل + هندوراس + روبوستای هند', roast:3, score:85,
    price:249000, old:null, rating:4.8, reviews:406, featured:true, order:6,
    notes:['شکلات شیری','فندک','کارامل'], tags:['پرفروش'],
    desc:'بلند خانه؛ شکلات شیری، فندک و کارامل — ثابت، خوش‌کرم و کف‌دار. ترکیب ۸۰/۲۰.',
    bag:{base:'#b06a33',deep:'#87491b',label:'#fbf3e2',ink:'#331c0a',pattern:'diag',motif:'cup'} },
  { id:'esp-bar', name:'اسپرسو تک‌خاستگاه «بار»', short:'اسپرسو بار', en:'SINGLE ORIGIN BAR', cat:'espresso', origin:'col', originFa:'کلمبیا — هویلا', process:'شسته', altitude:'۱٬۷۰۰ متر', variety:'کاستیلو', roast:2, score:87,
    price:319000, old:null, rating:4.7, reviews:89, featured:false, order:5,
    notes:['گیلاس','کاکائو','شیرینی قند'], tags:[],
    desc:'اسپرسوی تک‌خاستگاه از هویلا؛ گیلاس و کاکائو با شیرینی قند.',
    bag:{base:'#8a5a33',deep:'#663f1e',label:'#f9f1de',ink:'#33210f',pattern:'waves',motif:'peak'} },
  { id:'flt-mornings', name:'بلند فیلتری «صبح‌ها»', short:'صبح‌ها', en:'MORNINGS FILTER', cat:'blend', origin:'blend', originFa:'ترکیب سه خاستگاه فصل', process:'ترکیبی', altitude:'—', variety:'اتیوپی + کلمبیا + گواتمالا', roast:2, score:84,
    price:239000, old:null, rating:4.6, reviews:153, featured:false, order:4, isNew:true,
    notes:['هلو','چای سیاه','عسل'], tags:['جدید'],
    desc:'بلند فیلتری صبح‌ها؛ هلو، چای سیاه و عسل — ملایم و بیدارکننده.',
    bag:{base:'#e5d5ae',deep:'#c4ae7c',label:'#fbf6ea',ink:'#3a2c12',pattern:'dots',motif:'sun'} },
  { id:'dec-col', name:'دکافئین کلمبیا — فرآوری آب', short:'دکافئین', en:'SWISS WATER DECAF', cat:'decaf', origin:'col', originFa:'کلمبیا', process:'فرآوری آب', altitude:'۱٬۶۰۰ متر', variety:'کاستیلو', roast:3, score:86,
    price:299000, old:null, rating:4.7, reviews:64, featured:false, order:3,
    notes:['شکلات','کارامل','پوست پرتقال'], tags:[],
    desc:'کلمبیای بدون کافئین با فرآوری آب؛ بدون بی‌حوصلگی، با تمام طعم.',
    bag:{base:'#7b6a54',deep:'#5d4f3c',label:'#f4eee0',ink:'#332b1f',pattern:'waves',motif:'cup'} },
  { id:'mic-guji', name:'میکرولات اتیوپی گوجی', short:'گوجی', en:'GUJI MICROLOT', cat:'micro', origin:'eth', originFa:'اتیوپی — گوجی', process:'بی‌هوازی (آنائروبیک)', altitude:'۲٬۱۰۰ متر', variety:'۷۴۱۵۸', roast:1, score:90,
    price:449000, old:499000, rating:5.0, reviews:41, featured:true, order:2,
    notes:['یاس','آنانه','شکلات سفید'], tags:['محدود'], stockNote:'فقط ۶۰ کیلو برشته شد',
    desc:'میکرولات محدود گوجی؛ فرآوری بی‌هوازی با عطر یاس و آنانه. فقط ۶۰ کیلو رسید.',
    bag:{base:'#5d3344',deep:'#402231',label:'#f9efe4',ink:'#402231',pattern:'dots',motif:'berry'} },
  { id:'cafe-blend', name:'بلند عمدهٔ «کافه»', short:'بلند کافه', en:'CAFÉ BLEND', cat:'espresso', origin:'blend', originFa:'ترکیب ۷۰/۳۰ عربیکا/روبوستا', process:'ترکیبی', altitude:'—', variety:'برزیل + ویتنام', roast:4, score:82,
    price:189000, old:null, rating:4.5, reviews:238, featured:false, order:1,
    notes:['شکلات تلخ','کرهٔ فندکی','دود ملایم'], tags:['ویژهٔ کافه‌ها'], wholesale:640000,
    desc:'بلند اقتصادی کافه‌ها؛ تلخِ خوش‌عطر با بدنهٔ پایدار در شیر و یخ. مناسب حجم بالای سرو.',
    bag:{base:'#332416',deep:'#1f1409',label:'#efe5cd',ink:'#1f1409',pattern:'diag',motif:'cup'} }
];
PRODUCTS.forEach(p => { p.wholesale = p.wholesale || Math.round(kgPrice(p) * 0.92 / 10000) * 10000; });
const byId = id => PRODUCTS.find(p => p.id === id);

/* ---------------- Data: brews / faq / quotes / misc ---------------- */
const BREWS = [
  { id:'espresso', fa:'اسپرسو', en:'ESPRESSO', specs:[['دوز','۱۸ گرم'],['خروجی','۳۶ گرم'],['دما','۹۲–۹۴ درجه'],['زمان','۲۵ تا ۳۰ ثانیه'],['آسیاب','ریز — مثل نمک نرم'],['نسبت','۱:۲']],
    calc:{label:'تعداد شات دوبل', min:1, max:4, dose:18, water:36, waterLabel:'خروجی (گرم)', unit:'شات'},
    steps:['۱۸ گرم قهوه را با توزیع یکنواخت در سبد بریزید.','با فشار ثابت (حدود ۱۵ کیلوگرم) تمپ کنید؛ سطح باید کاملاً تراز باشد.','شات را بگیرید: ۳۶ گرم خروجی در ۲۵ تا ۳۰ ثانیه.','اگر شات سریع بود آسیاب را ریزتر و اگر کند بود درشت‌تر کنید.'] },
  { id:'v60', fa:'وی‌شصت', en:'POUR OVER — V60', specs:[['دوز','۱۵ گرم'],['آب','۲۵۰ گرم'],['دما','۹۲–۹۶ درجه'],['زمان کل','حدود ۲:۴۵'],['آسیاب','متوسط‌ریز — مثل نمک دریا'],['نسبت','۱:۱۶']],
    calc:{label:'تعداد فنجان', min:1, max:6, dose:15, water:250, waterLabel:'آب (گرم)', unit:'فنجان'},
    steps:['کاغذ را با آب داغ بشویید و فلاسک را گرم کنید؛ آبِ داخل را خالی کنید.','۱۵ گرم قهوه بریزید و ۴۵ گرم آب برای «بلوم» اضافه کنید؛ ۳۰ ثانیه صبر کنید.','مرحله‌ای و آرام، از مرکز به بیرون، تا ۱۵۰ گرم آب بریزید.','در همان سبک تا ۲۵۰ گرم کامل کنید و سطح قهوه را تراز نگه دارید.','وقتی آب کامل رفت، بریزید و میل کنید — کل فرآیند حدود ۲:۴۵ دقیقه.'] },
  { id:'frenchpress', fa:'فرنچ‌پرس', en:'FRENCH PRESS', specs:[['دوز','۳۰ گرم'],['آب','۵۰۰ گرم'],['دما','۹۳ درجه'],['زمان','۴ دقیقه'],['آسیاب','متوسط‌درشت'],['نسبت','۱:۱۶']],
    calc:{label:'تعداد فنجان', min:1, max:6, dose:30, water:500, waterLabel:'آب (گرم)', unit:'فنجان'},
    steps:['۳۰ گرم قهوهٔ درشت‌آسیاب بریزید و ۵۰۰ گرم آبِ ۹۳ درجه اضافه کنید.','۳ دقیقه صبر کنید؛ سپس با قاشق کفِ روی را با حرکت ملایم بشکنید.','درپوش را بگذارید و ۱ دقیقه دیگر صبر کنید تا رسوب‌ها ته‌نشین شوند.','پلانجر را خیلی آرام پایین ببرید و بلافاصله سرو کنید.'] },
  { id:'moka', fa:'موکاپات', en:'MOKA POT', specs:[['دوز','۱۷ گرم'],['آب','تا زیر شیر ایمنی'],['دما','شعلهٔ ملایم'],['زمان','۴ تا ۵ دقیقه'],['آسیاب','کمی درشت‌تر از اسپرسو'],['نسبت','۱:۱۰']],
    calc:{label:'تعداد فنجان', min:1, max:6, dose:7, water:70, waterLabel:'آب (میلی‌لیتر)', unit:'فنجان'},
    steps:['اتاقک پایین را تا زیر شیر ایمنی آب بریزید؛ سبد را با ۱۷ گرم قهوه پر کنید (بدون تمپ).','موکاپات را با درپوش باز روی شعلهٔ ملایم بگذارید.','وقتی قهوه به جریان افتاد و رنگش روشن شد، از روی شعله بردارید.','تهِ موکاپات را در آب سرد بگذارید تا جوشش متوقف شود؛ سپس سرو کنید.'] },
  { id:'cezve', fa:'قهوه‌جوش', en:'TURKISH — CEZVE', specs:[['دوز','۷ گرم برای هر فنجان'],['آب','۷۰ گرم برای هر فنجان'],['دما','آتش ملایم'],['زمان','۲ تا ۳ دقیقه'],['آسیاب','پودری — مثل آرد قند'],['شکر','قبل از جوشیدن اضافه کنید']],
    calc:{label:'تعداد فنجان', min:1, max:6, dose:7, water:70, waterLabel:'آب (گرم)', unit:'فنجان'},
    steps:['برای هر فنجان ۷ گرم قهوهٔ پودری و ۷۰ گرم آب سرد در جزوه بریزید.','در صورت تمایل شکر را همین حالا اضافه کنید و هم بزنید.','روی آتشِ ملایم، بدون هم‌زدنِ مجدد، دم کنید.','وقتی کف بالا آمد، کمی از کف را در فنجان بریزید و بقیه را یک جوشِ کوتاه بدهید و سرو کنید.'] }
];

const FAQS = [
  ['قهوه‌ها چقدر تازه هستند؟','هر بسته حداکثر ۷۲ ساعت پس از برشته‌کاری بسته‌بندی و ارسال می‌شود و تاریخ دقیق برشته روی پشتِ بسته چاپ شده است. ما انبارِ قهوهٔ کهنه نداریم؛ به همین دلیل بعضی قهوه‌های محدود ممکن است موقتاً ناموجود باشند.'],
  ['آیا قهوه را آسیاب هم می‌کنید؟','بله؛ هنگام افزودن به سبد می‌توانید نوع آسیاب را بر اساس روش دم‌آوری (اسپرسو، موکاپات، قهوه‌جوش، فیلتری، فرنچ‌پرس) انتخاب کنید. با این حال برای حفظ عطر، قهوهٔ دانه‌ای و آسیابِ نزدیک به دم‌آوری را توصیه می‌کنیم.'],
  ['حداقل سفارش عمده چقدر است؟','سفارش عمده از ۱۰ کیلو در ماه شروع می‌شود و قیمت به‌صورت پلکانی کاهش می‌یابد (تا ۱۵٪ برای ۵۰ کیلو و بیشتر). برای حجم‌های بالاتر، برشتهٔ اختصاصیِ بلند کافه‌تان را هم انجام می‌دهیم.'],
  ['ارسال چقدر طول می‌کشد؟','سفارش‌های تهران ۱ تا ۲ روز کاری و شهرستان‌ها ۲ تا ۴ روز کاری به دستتان می‌رسد. همهٔ بسته‌ها سوپاپ‌دارِ یک‌طرفه هستند و با پوشش ضدنور ارسال می‌شوند؛ سفارش‌های بالای ۱٬۵۰۰٬۰۰۰ تومان ارسال رایگان دارند.'],
  ['اشتراک قهوه را می‌توانم متوقف یا تغییر بدهم؟','بله؛ اشتراک هر زمان قابل توقف، تغییر دوره یا تغییر سلیقه است و هیچ جریمه‌ای ندارد. کافی است یک پیام بدهید.'],
  ['برشتهٔ اختصاصی برای کافه دارید؟','بله. ابتدا منو، دستگاه و آبِ کافه‌تان را بررسی می‌کنیم، بعد یک پروفایل برشتهٔ اختصاصی برایتان می‌سازیم و تا ثبات شدن شات‌ها، هفته‌ای چند بار کالیبره می‌کنیم. این خدمت برای مشتریان عمده رایگان است.']
];

const QUOTES = [
  { text:'از وقتی بلندِ اسپرسومان را رست‌خانه برشته می‌کند، شات‌ها ثابت شده و مشتری‌ها خودشان فرقش را گفته‌اند. کالیبرهٔ هفتگی‌شان هم طلاست.', name:'سارا محمدی', cafe:'کافه دیوار سوم', city:'تهران' },
  { text:'سفارش عمده همیشه سرِ وقت می‌رسد و بسته‌ها تاریخ برشتهٔ همان هفته را دارند. برای کافه یعنی خیالِ راحت؛ چیزی که بیشتر از تخفیف ارزش دارد.', name:'امیر رضایی', cafe:'کافه روف ۹', city:'اصفهان' },
  { text:'تک‌خاستگاه‌هایشان منوی فیلتری ما را عوض کرد. مشاورهٔ برشته‌کارشان دقیقاً سلیقهٔ مشتری‌های ما بود، نه لیست آمادهٔ فروش.', name:'نگار کریمی', cafe:'کافه لیمو و دارچین', city:'شیراز' }
];

const STATS = [
  { to:1200, suffix:'+', label:'کافهٔ همکار' },
  { to:38, suffix:'', label:'خاستگاه فعال' },
  { to:320, suffix:'', label:'تن برشته در سال' },
  { to:96, suffix:'٪', label:'رضایت مشتریان' }
];

const GRINDS = ['دانه‌ای','اسپرسو','موکاپات','فیلتری','فرنچ‌پرس','قهوه‌جوش'];

/* ---------------- Bag illustration system (SVG) ---------------- */
const MOTIFS = {
  leaf:'<path d="M-9 9C-9-1 1-10 10-10 10 0 1 10-9 9Z"/><path d="M-6 6C-2 2 2-2 6-6"/>',
  berry:'<circle cx="-6" cy="4" r="4.4"/><circle cx="5" cy="-4" r="4.4"/><circle cx="6" cy="7" r="3.2"/>',
  peak:'<path d="M-12 9-3-8l4 6 3-4 8 15"/><path d="M-12 9h24"/>',
  sun:'<circle cx="0" cy="0" r="5.2"/><path d="M0-11v3M0 8v3M-11 0h3M8 0h3M-7.8-7.8l2.1 2.1M5.7 5.7l2.1 2.1M7.8-7.8 5.7-5.7M-5.7 5.7l-2.1 2.1"/>',
  volcano:'<path d="M-11 9h22L6-4h-12Z"/><path d="M-2-7c0-2 1-3 2-4 1 1 2 2 2 4"/>',
  wave:'<path d="M-11-3c3-4 6-4 9 0s6 4 9 0"/><path d="M-11 5c3-4 6-4 9 0s6 4 9 0"/>',
  cup:'<path d="M-8-4h13v6a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6Z"/><path d="M5-2h2.6a3 3 0 0 1 0 6H5"/><path d="M-5-8v2M0-9v3"/>'
};
const PATTERNS = {
  waves:(c)=>'<path d="M0 7q4.5-7 9 0t9 0" stroke="'+c+'" stroke-width="2.2" fill="none"/>',
  dots:(c)=>'<circle cx="5" cy="4" r="2.1" fill="'+c+'"/><circle cx="14" cy="10" r="2.1" fill="'+c+'"/>',
  diag:(c)=>'<path d="M-2 14L14 -2" stroke="'+c+'" stroke-width="2.4"/>'
};
function bagSVG(p, cls) {
  const b = p.bag, uid = 'g' + p.id + (cls ? '-' + cls : '');
  const pat = (PATTERNS[b.pattern] || PATTERNS.dots)(b.deep);
  return '<svg class="bag' + (cls ? ' bag--' + cls : '') + '" viewBox="0 0 240 300" role="img" aria-label="بستهٔ قهوهٔ ' + esc(p.name) + '">' +
    '<defs>' +
    '<linearGradient id="' + uid + 'b" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0" stop-color="' + b.deep + '"/><stop offset=".16" stop-color="' + b.base + '"/><stop offset=".58" stop-color="' + b.base + '"/><stop offset="1" stop-color="' + b.deep + '"/>' +
    '</linearGradient>' +
    '<pattern id="' + uid + 'p" width="18" height="14" patternUnits="userSpaceOnUse">' + pat + '</pattern>' +
    '</defs>' +
    '<path d="M28 66h184v204a18 18 0 0 1-18 18H46a18 18 0 0 1-18-18Z" fill="url(#' + uid + 'b)"/>' +
    '<path d="M28 66 44 32h152l16 34Z" fill="' + b.deep + '"/>' +
    '<path d="M30 66h180" stroke="rgba(0,0,0,.28)" stroke-width="2" stroke-dasharray="6 5" fill="none"/>' +
    '<rect x="28" y="238" width="184" height="32" fill="url(#' + uid + 'p)" opacity=".55"/>' +
    '<rect x="56" y="102" width="128" height="114" rx="11" fill="' + b.label + '"/>' +
    '<circle cx="120" cy="133" r="15" fill="none" stroke="' + b.ink + '" stroke-width="2"/>' +
    '<g transform="rotate(24 120 133)"><ellipse cx="120" cy="133" rx="6.2" ry="9" fill="' + b.ink + '"/><path d="M120 124.8c-3 3.4-3 13 0 16.4" stroke="' + b.label + '" stroke-width="1.6" fill="none"/></g>' +
    '<text x="120" y="172" text-anchor="middle" font-size="16" font-weight="800" fill="' + b.ink + '" font-family="Vazirmatn,Tahoma,sans-serif">' + esc(p.short) + '</text>' +
    '<text x="120" y="192" text-anchor="middle" font-size="8.5" letter-spacing="2.6" fill="' + b.ink + '" opacity=".62" font-family="Fraunces,Georgia,serif">' + esc(p.en) + '</text>' +
    '<text x="120" y="216" text-anchor="middle" font-size="8" fill="' + b.ink + '" opacity=".5" font-family="Vazirmatn,Tahoma,sans-serif">۲۵۰ گرم — برشته‌کاری ' + SITE.brandFa + '</text>' +
    '<g transform="translate(120,254)" fill="none" stroke="' + b.label + '" stroke-width="2" opacity=".85">' + (MOTIFS[b.motif] || MOTIFS.cup) + '</g>' +
    '<path d="M40 70v212" stroke="rgba(255,255,255,.13)" stroke-width="3" fill="none"/>' +
    '</svg>';
}
const ringStain = (size, cls) =>
  '<svg class="stain ' + (cls || '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 200 200" aria-hidden="true">' +
  '<circle cx="100" cy="100" r="86" fill="none" stroke="currentColor" stroke-width="9" stroke-dasharray="70 14 90 20 40 12" opacity=".8"/>' +
  '<circle cx="104" cy="97" r="70" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="40 26 80 18" opacity=".7"/>' +
  '</svg>';
/* ============================================================
   CATALOG — فیلتر، جستجو، مرتب‌سازی، کارت محصول
   ============================================================ */
const state = {
  filters: { q: '', cat: 'all', origin: 'all', roast: 'all', sort: 'featured' },
  cart: store.get('rk.cart', []),
  wish: new Set(store.get('rk.wish', [])),
  qv: { id: null, weight: '250', grind: GRINDS[0], qty: 1 }
};

function haystack(p) {
  return (p.name + ' ' + p.en + ' ' + p.originFa + ' ' + p.notes.join(' ') + ' ' + p.tags.join(' ') + ' ' + p.desc).toLowerCase();
}
function filteredProducts() {
  const f = state.filters;
  let list = PRODUCTS.filter(p => {
    if (f.cat !== 'all' && p.cat !== f.cat) return false;
    if (f.origin !== 'all' && p.origin !== f.origin) return false;
    if (f.roast !== 'all') {
      if (f.roast === 'light' && p.roast > 2) return false;
      if (f.roast === 'medium' && p.roast !== 3) return false;
      if (f.roast === 'dark' && p.roast < 4) return false;
    }
    if (f.q && !haystack(p).includes(f.q.trim().toLowerCase())) return false;
    return true;
  });
  const sorters = {
    featured: (a, b) => (b.featured - a.featured) || (b.rating - a.rating),
    rating:   (a, b) => (b.rating - a.rating) || (b.reviews - a.reviews),
    newest:   (a, b) => b.order - a.order,
    cheap:    (a, b) => priceFor(a, '250') - priceFor(b, '250'),
    expensive:(a, b) => priceFor(b, '250') - priceFor(a, '250'),
    off:      (a, b) => discountPct(b) - discountPct(a)
  };
  return list.sort(sorters[f.sort] || sorters.featured);
}

function flagHTML(p) {
  let h = '';
  const off = discountPct(p);
  if (off) h += '<span class="f-off">−' + faNum(off) + '٪</span>';
  if (p.isNew) h += '<span class="f-new">جدید</span>';
  else if (p.tags[0]) h += '<span class="f-tag">' + esc(p.tags[0]) + '</span>';
  return h ? '<div class="flag">' + h + '</div>' : '';
}

function cardHTML(p, i) {
  const off = discountPct(p);
  const inWish = state.wish.has(p.id);
  const wide = i === 0 && p.featured && state.filters.sort === 'featured' && !state.filters.q && state.filters.cat === 'all' && state.filters.origin === 'all';
  return '<article class="p-card' + (wide ? ' p-card--wide' : '') + '" style="--i:' + i + ';--tint:' + p.bag.base + '26" data-id="' + p.id + '">' +
    flagHTML(p) +
    '<button class="wish' + (inWish ? ' is-active' : '') + '" data-action="wish" data-id="' + p.id + '" aria-label="افزودن ' + esc(p.name) + ' به علاقه‌مندی‌ها" aria-pressed="' + inWish + '"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-heart"/></svg></button>' +
    '<div class="p-card__media">' + bagSVG(p) + '</div>' +
    '<div class="p-card__body">' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<p class="p-origin"><svg class="icon" aria-hidden="true"><use href="#i-pin"/></svg>' + esc(p.originFa) + ' · ' + esc(p.process) + '</p>' +
      (p.featured ? '<p class="p-desc" hidden>' + esc(p.desc) + '</p>' : '') +
      '<div class="notes">' + p.notes.map(n => '<span class="chip--mini">' + esc(n) + '</span>').join('') + '</div>' +
      '<p class="p-rate"><svg class="icon" aria-hidden="true"><use href="#i-star"/></svg><b>' + faNum(p.rating) + '</b>(' + faNum(p.reviews) + ' نظر)' + (p.stockNote ? ' · <span class="stock-note">' + esc(p.stockNote) + '</span>' : '') + '</p>' +
      '<div class="p-foot">' +
        '<div class="price-row">' +
          '<span class="price" data-price>' + money(priceFor(p, '250')) + ' <i>تومان</i></span>' +
          (p.old ? '<span class="price-old">' + money(p.old) + '</span>' : '') +
        '</div>' +
        '<div class="wt" role="group" aria-label="وزن بسته">' +
          '<button class="is-active" data-action="wt" data-w="250">۲۵۰ گرم</button>' +
          '<button data-action="wt" data-w="1000">۱ کیلوگرم</button>' +
        '</div>' +
        '<div class="actions-row">' +
          '<button class="add-btn" data-action="add" data-id="' + p.id + '"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-cart"/></svg>افزودن به سبد</button>' +
          '<button class="qv-btn" data-action="qv" data-id="' + p.id + '" aria-label="مشاهدهٔ سریع ' + esc(p.name) + '"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-eye"/></svg></button>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</article>';
}

function renderCatalog() {
  const grid = $('#shopGrid');
  if (!grid) return;
  const list = filteredProducts();
  $('#shopCount').innerHTML = list.length
    ? '<b>' + faNum(list.length) + '</b> قهوه ' + (state.filters.q || state.filters.cat !== 'all' || state.filters.origin !== 'all' || state.filters.roast !== 'all' ? 'پیدا شد' : 'تازه‌برشته روی قفسه')
    : '';
  if (!list.length) {
    grid.innerHTML = '<div class="shop-empty"><svg class="icon" aria-hidden="true"><use href="#i-search"/></svg><p>با این فیلترها چیزی پیدا نشد.<br>شاید کمی ساده‌ترش کنیم؟</p><button class="btn btn--outline btn--sm" data-action="reset-filters">حذف همهٔ فیلترها</button></div>';
    return;
  }
  let html = list.map(cardHTML).join('');
  if (!state.filters.q && state.filters.cat === 'all' && state.filters.origin === 'all' && list.length >= 11 && state.filters.sort === 'featured') {
    html += '<aside class="p-card p-card--promo" style="--i:' + list.length + '">' +
      '<svg class="icon" aria-hidden="true"><use href="#i-flame"/></svg>' +
      '<h3>بلند اختصاصی کافه‌تان را با ما بسازید</h3>' +
      '<p>از ۱۰ کیلو در ماه؛ با پروفایل برشتهٔ مخصوص منوی شما و کالیبرهٔ هفتگی.</p>' +
      '<div><button class="btn btn--light btn--sm" data-action="scroll" data-target="#wholesale">خرید عمده<svg class="icon icon--sm" aria-hidden="true"><use href="#i-arrow"/></svg></button></div>' +
    '</aside>';
  }
  grid.innerHTML = html;
}

function setFilter(patch) {
  Object.assign(state.filters, patch);
  if ('cat' in patch) $$('#catChips .chip').forEach(c => c.classList.toggle('is-active', c.dataset.cat === patch.cat));
  if ('origin' in patch) $('#originSel').value = patch.origin;
  if ('roast' in patch) $('#roastSel').value = patch.roast;
  renderCatalog();
}

/* ---------------- Quick view ---------------- */
function openQV(id) {
  const p = byId(id);
  if (!p) return;
  state.qv = { id, weight: '250', grind: GRINDS[0], qty: 1 };
  renderQV(p);
  openModal($('#quickView'));
}
function renderQV(p) {
  const q = state.qv;
  const price = priceFor(p, q.weight);
  $('#qvBody').innerHTML =
    '<div class="qv__media" style="--tint:' + p.bag.base + '26">' + flagHTML(p) + bagSVG(p) + '</div>' +
    '<div class="qv__body">' +
      '<div><h3>' + esc(p.name) + '</h3>' +
      '<p class="p-origin" style="margin-top:6px"><svg class="icon" aria-hidden="true"><use href="#i-pin"/></svg>' + esc(p.originFa) + '</p></div>' +
      '<p class="p-rate"><svg class="icon" aria-hidden="true"><use href="#i-star"/></svg><b>' + faNum(p.rating) + '</b> از ۵ · ' + faNum(p.reviews) + ' نظر' + (p.score ? ' · امتیاز کیپینگ ' + faNum(p.score) : '') + '</p>' +
      '<p class="p-desc">' + esc(p.desc) + '</p>' +
      '<dl class="qv-specs">' +
        '<div><dt>فرآوری</dt><dd>' + esc(p.process) + '</dd></div>' +
        '<div><dt>ارتفاع</dt><dd>' + esc(p.altitude) + '</dd></div>' +
        '<div><dt>واریته</dt><dd>' + esc(p.variety) + '</dd></div>' +
        '<div><dt>درجهٔ برشته</dt><dd>' + ROASTS[p.roast - 1].fa + '</dd></div>' +
        '<div style="grid-column:1/-1"><dt style="display:inline">نت‌های طعمی:</dt> <dd style="display:inline;font-weight:800">' + p.notes.join(' · ') + '</dd></div>' +
      '</dl>' +
      '<div class="qv-controls">' +
        '<div class="qv-row">' +
          '<div class="wt" role="group" aria-label="وزن">' +
            '<button data-action="qv-wt" data-w="250"' + (q.weight === '250' ? ' class="is-active"' : '') + '>۲۵۰ گرم</button>' +
            '<button data-action="qv-wt" data-w="1000"' + (q.weight === '1000' ? ' class="is-active"' : '') + '>۱ کیلوگرم</button>' +
          '</div>' +
          '<div class="field" style="flex:1;min-width:170px"><label for="qvGrind">آسیاب (اختیاری)</label>' +
            '<select id="qvGrind" class="select">' + GRINDS.map(g => '<option' + (g === q.grind ? ' selected' : '') + '>' + g + '</option>').join('') + '</select>' +
          '</div>' +
        '</div>' +
        '<div class="qv-buy">' +
          '<div class="stepper"><button data-action="qv-qty" data-d="-1" aria-label="کاهش"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-minus"/></svg></button><b>' + faNum(q.qty) + '</b><button data-action="qv-qty" data-d="1" aria-label="افزایش"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-plus"/></svg></button></div>' +
          '<button class="add-btn" data-action="qv-add"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-cart"/></svg>افزودن ' + money(price * q.qty) + ' تومان</button>' +
          '<button class="qv-btn" data-action="wish" data-id="' + p.id + '" style="width:50px;height:50px' + (state.wish.has(p.id) ? ';color:#b3492c' : '') + '" aria-label="علاقه‌مندی"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-heart"/></svg></button>' +
        '</div>' +
        '<p class="drawer-note">برشتهٔ ' + faNum(2) + ' تا ' + faNum(3) + ' روز گذشته · بستهٔ سوپاپ‌دار</p>' +
      '</div>' +
    '</div>';
}

/* ---------------- Cart ---------------- */
function cartLine(item) {
  const p = byId(item.id);
  if (!p) return '';
  const unit = item.custom ? item.price : priceFor(p, item.weight);
  const meta = [item.weight === '1000' ? '۱ کیلوگرم' : '۲۵۰ گرم'];
  if (item.grind && item.grind !== 'دانه‌ای') meta.push('آسیاب: ' + item.grind);
  if (item.meta) meta.push(item.meta);
  return '<div class="cart-line" data-key="' + esc(item.key) + '">' +
    bagSVG(p, 'mini') +
    '<div><b>' + esc(p.name) + '</b><div class="cl-meta">' + meta.join(' · ') + '</div>' +
    '<div class="cl-price">' + money(unit) + ' <i>تومان</i></div></div>' +
    '<div class="cart-tools">' +
      '<div class="stepper"><button data-action="cart-qty" data-d="-1" aria-label="کاهش"><svg class="icon icon--xs" aria-hidden="true"><use href="#i-minus"/></svg></button><b>' + faNum(item.qty) + '</b><button data-action="cart-qty" data-d="1" aria-label="افزایش"><svg class="icon icon--xs" aria-hidden="true"><use href="#i-plus"/></svg></button></div>' +
      '<button class="cl-remove" data-action="cart-remove" aria-label="حذف از سبد"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-trash"/></svg></button>' +
    '</div></div>';
}
function cartTotal() {
  return state.cart.reduce((s, it) => {
    const p = byId(it.id);
    if (!p) return s;
    return s + (it.custom ? it.price : priceFor(p, it.weight)) * it.qty;
  }, 0);
}
function renderCart() {
  const box = $('#cartItems');
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  $$('.js-cart-count').forEach(el => { el.textContent = faNum(count); el.style.display = count ? 'grid' : 'none'; });
  if (!state.cart.length) {
    box.innerHTML = '<div class="cart-empty">' + bagSVG(byId('esp-house'), 'mini') + '<p>سبدتان هنوز خالی است.</p><button class="btn btn--primary btn--sm" data-action="close-cart" data-goto="#shop">مشاهدهٔ قهوه‌ها</button></div>';
  } else {
    box.innerHTML = state.cart.map(cartLine).join('');
  }
  const total = cartTotal();
  $('#cartSubtotal').innerHTML = money(total) + ' <i style="font-style:normal;font-size:.8rem;font-weight:600;color:var(--color-muted)">تومان</i>';
  const th = SITE.shipping.freeThreshold;
  if (total >= th) {
    $('#shipText').innerHTML = '<b>ارسال این سفارش رایگان است. ✓</b>';
    $('#shipBar').style.width = '100%';
  } else {
    $('#shipText').innerHTML = 'تا ارسال رایگان <b>' + money(th - total) + ' تومان</b> باقی مانده.';
    $('#shipBar').style.width = Math.min(100, total / th * 100) + '%';
  }
  store.set('rk.cart', state.cart);
}
function addToCart(payload) {
  const key = payload.id + ':' + (payload.weight || '250') + ':' + (payload.grind || GRINDS[0]) + (payload.meta ? ':' + payload.meta : '');
  const ex = state.cart.find(i => i.key === key);
  if (ex) ex.qty = Math.min(99, ex.qty + (payload.qty || 1));
  else state.cart.push({ key, id: payload.id, weight: payload.weight || '250', grind: payload.grind || GRINDS[0], qty: payload.qty || 1, custom: payload.custom || false, price: payload.price || 0, meta: payload.meta || '' });
  renderCart();
  $$('.js-cart-count').forEach(el => { el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); });
  toast('به سبد خرید اضافه شد.', 'success');
}
function updateCartQty(key, d) {
  const it = state.cart.find(i => i.key === key);
  if (!it) return;
  it.qty += d;
  if (it.qty <= 0) state.cart = state.cart.filter(i => i.key !== key);
  renderCart();
}

/* ---------------- Wishlist ---------------- */
function toggleWish(id, btn) {
  const p = byId(id);
  if (!p) return;
  if (state.wish.has(id)) { state.wish.delete(id); toast('«' + p.short + '» از علاقه‌مندی‌ها حذف شد.'); }
  else { state.wish.add(id); toast('«' + p.short + '» به علاقه‌مندی‌ها اضافه شد.', 'success'); }
  store.set('rk.wish', [...state.wish]);
  $$('[data-action="wish"][data-id="' + id + '"]').forEach(b => {
    const on = state.wish.has(id);
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', on);
  });
  if (state.qv.id === id) renderQV(p);
}

/* ---------------- Search overlay ---------------- */
function renderSearch(q) {
  const box = $('#searchResults');
  const query = (q || '').trim().toLowerCase();
  if (!query) {
    box.innerHTML = '';
    return;
  }
  const hits = PRODUCTS.filter(p => haystack(p).includes(query)).slice(0, 6);
  box.innerHTML = hits.length
    ? hits.map(p => '<button class="sr-item" data-action="sr-open" data-id="' + p.id + '">' + bagSVG(p, 'mini') + '<span><b>' + esc(p.name) + '</b><small>' + esc(p.originFa) + '</small></span><span class="sr-price">' + money(priceFor(p, '250')) + ' تومان</span></button>').join('')
    : '<p class="sr-empty">چیزی با این نام پیدا نشد؛ شاید «اتیوپی» یا «اسپرسو» را امتحان کنید.</p>';
}
/* ============================================================
   ORIGIN EXPLORER — کاوشگر خاستگاه و برشته (تعامل امضای سایت)
   ============================================================ */
let activeOrigin = 'eth';
function renderOriginNav() {
  $('#originNav').innerHTML = ORIGINS.map(o =>
    '<button class="origin-item' + (o.id === activeOrigin ? ' is-active' : '') + '" data-action="origin" data-id="' + o.id + '" aria-pressed="' + (o.id === activeOrigin) + '">' +
    '<span><b>' + o.fa + '</b><small>' + o.region + '</small></span>' +
    '<span class="score">' + faNum(o.score) + '</span></button>'
  ).join('');
}
function renderOriginPanel() {
  const o = ORIGINS.find(x => x.id === activeOrigin);
  const r = ROASTS[o.roast - 1];
  $('#originPanel').innerHTML =
    '<div class="op-head"><div>' +
      '<h3>قهوهٔ ' + o.fa + '</h3><span class="op-en">' + o.en + '</span>' +
      '<p class="op-region"><svg class="icon" aria-hidden="true"><use href="#i-pin"/></svg>' + o.region + '</p>' +
    '</div>' +
    '<div class="op-badge"><b>' + faNum(o.score) + '</b><span>امتیاز کیپینگ SCA</span></div></div>' +
    '<p class="op-desc">' + o.desc + '</p>' +
    '<div class="op-specs">' +
      '<div class="op-spec"><span>فرآوری</span><b>' + o.process + '</b></div>' +
      '<div class="op-spec"><span>ارتفاع کشت</span><b>' + o.altitude + '</b></div>' +
      '<div class="op-spec"><span>واریته</span><b>' + o.variety + '</b></div>' +
      '<div class="op-spec"><span>نت‌های شاخص</span><b>' + o.notes[0] + '</b></div>' +
    '</div>' +
    '<div class="op-flavors"><h4><svg class="icon" aria-hidden="true"><use href="#i-leaf"/></svg>پروفایل طعم</h4>' +
      FLAVORS.map(f => '<div class="fbar"><span>' + f[1] + '</span><span class="fbar__track"><i class="fbar__fill" data-w="' + o.flavor[f[0]] + '"></i></span><b>' + faNum(o.flavor[f[0]]) + '</b></div>').join('') +
    '</div>' +
    '<div class="op-roast"><h4><svg class="icon" aria-hidden="true"><use href="#i-flame"/></svg>درجهٔ برشته را امتحان کنید</h4>' +
      '<div class="roast-row">' +
        '<div class="roast-bean" id="roastBean" style="--rb1:' + r.c[0] + ';--rb2:' + r.c[1] + '"></div>' +
        '<div class="roast-labels"><b id="roastName">' + r.fa + '</b><small id="roastSub">' + r.sub + '</small></div>' +
        '<input type="range" class="range" id="roastRange" min="1" max="5" step="1" value="' + o.roast + '" aria-label="درجهٔ برشته">' +
      '</div>' +
      '<div class="roast-meta"><span class="desc" id="roastDesc">' + r.desc + '</span>' +
      '<span class="desc" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">روش پیشنهادی:' + r.brews.map(b => '<span class="chip--mini">' + b + '</span>').join('') + '</span></div>' +
    '</div>' +
    '<div class="op-foot"><div class="op-price"><small>شروع قیمت — بستهٔ ۲۵۰ گرمی</small><b>' + money(o.price) + ' <i>تومان</i></b></div>' +
    '<button class="btn btn--light btn--sm" data-action="origin-to-shop" data-id="' + o.id + '">مشاهده در فروشگاه<svg class="icon icon--sm" aria-hidden="true"><use href="#i-arrow"/></svg></button></div>';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    $$('#originPanel .fbar__fill').forEach(el => { el.style.width = el.dataset.w + '%'; });
  }));
  $('#roastRange').addEventListener('input', e => {
    const rr = ROASTS[+e.target.value - 1];
    $('#roastBean').style.setProperty('--rb1', rr.c[0]);
    $('#roastBean').style.setProperty('--rb2', rr.c[1]);
    $('#roastName').textContent = rr.fa;
    $('#roastSub').textContent = rr.sub;
    $('#roastDesc').textContent = rr.desc;
  });
}

/* ============================================================
   WHOLESALE — محاسبه‌گر قیمت عمده + فرم پیش‌فاکتور
   ============================================================ */
const W_TIERS = [
  { min: 10, max: 24, off: 0,  label: '۱۰ تا ۲۴ کیلو' },
  { min: 25, max: 49, off: 8,  label: '۲۵ تا ۴۹ کیلو' },
  { min: 50, max: 100, off: 15, label: '۵۰ کیلو و بیشتر' }
];
let wKg = 25;
function tierOf(kg) { return W_TIERS.find(t => kg >= t.min && kg <= t.max) || W_TIERS[W_TIERS.length - 1]; }
function renderCalc() {
  const p = byId($('#calcProduct').value);
  const t = tierOf(wKg);
  const perKg = Math.round(p.wholesale * (100 - t.off) / 100 / 1000) * 1000;
  $('#calcKgVal').textContent = faNum(wKg);
  $('#tierBox').innerHTML = W_TIERS.map(x => '<div class="tier' + (x === t ? ' is-active' : '') + '"><b>' + (x.off ? '−' + faNum(x.off) + '٪' : 'پایه') + '</b>' + x.label + '</div>').join('');
  $('#calcPerKg').textContent = money(perKg);
  $('#calcOffVal').textContent = t.off ? faNum(t.off) + '٪' : '—';
  $('#calcTotal').innerHTML = money(perKg * wKg) + ' <i>تومان در ماه</i>';
}
function quoteSummaryText() {
  const p = byId($('#calcProduct').value);
  return p.name + ' — ' + faNum(wKg) + ' کیلو در ماه';
}

/* ============================================================
   SUBSCRIPTION — اشتراک قهوه
   ============================================================ */
const SUBS = {
  interval: [{ id: 'w', fa: 'هفته‌ای', cycles: 4 }, { id: 'b', fa: 'دوهفته‌ای', cycles: 2 }, { id: 'm', fa: 'ماهانه', cycles: 1 }],
  house: [{ id: 's', fa: '۱ نفر', bags: 1 }, { id: 'd', fa: '۲–۳ نفر', bags: 2 }, { id: 'f', fa: '۴ نفر و بیشتر', bags: 3 }],
  taste: [{ id: 'fruity', fa: 'میوه‌ای و گلی', pid: 'eth-yirg', desc: 'تک‌خاستگاه‌های پرآسید' }, { id: 'choco', fa: 'شکلاتی و گردویی', pid: 'esp-house', desc: 'بلندهای شیرین و بدنه‌دار' }, { id: 'tour', fa: 'سفرِ خاستگاه‌ها', pid: 'ken-aa', desc: 'هر ارسال، یک خاستگاه تازه' }]
};
const subState = { interval: 'b', house: 'd', taste: 'choco' };
const pill = (x, group, activeId) => '<button class="pill' + (x.id === activeId ? ' is-active' : '') + '" data-action="sub-pill" data-group="' + group + '" data-val="' + x.id + '" aria-pressed="' + (x.id === activeId) + '">' + x.fa + '</button>';
function renderSub() {
  const iv = SUBS.interval.find(x => x.id === subState.interval);
  const hs = SUBS.house.find(x => x.id === subState.house);
  const ts = SUBS.taste.find(x => x.id === subState.taste);
  const p = byId(ts.pid);
  const perSend = Math.round(SITE.subscription.bagPrice * hs.bags * (100 - SITE.subscription.discount) / 100);
  $('#subPills-interval').innerHTML = SUBS.interval.map(x => pill(x, 'interval', subState.interval)).join('');
  $('#subPills-house').innerHTML = SUBS.house.map(x => pill(x, 'house', subState.house)).join('');
  $('#subPills-taste').innerHTML = SUBS.taste.map(x => pill(x, 'taste', subState.taste)).join('');
  $('#subPreview').innerHTML = bagSVG(p, 'sub');
  $('#subTitle').textContent = 'اشتراک ' + ts.fa;
  $('#subDesc').textContent = ts.desc + ' · ' + faNum(hs.bags) + ' بستهٔ ۲۵۰ گرمی در هر ارسال';
  $('#subBags').textContent = faNum(hs.bags) + ' بسته × ' + faNum(iv.cycles) + ' ارسال در ماه';
  $('#subPer').innerHTML = money(perSend) + ' <i style="font-style:normal;font-size:.75rem;color:var(--cream-dim);font-weight:600">تومان / هر ارسال</i>';
  $('#subMonthly').innerHTML = money(perSend * iv.cycles) + ' <i>تومان در ماه</i>';
  $('#subAdd').dataset.payload = JSON.stringify({ id: p.id, weight: '250', grind: GRINDS[0], qty: hs.bags, meta: 'اشتراک ' + iv.fa + ' — ' + ts.fa, custom: true, price: perSend });
}

/* ============================================================
   BREW GUIDE — راهنمای دم‌آوری
   ============================================================ */
let activeBrew = 'v60';
let brewCups = 2;
function renderBrew() {
  const b = BREWS.find(x => x.id === activeBrew);
  $('#brewTabs').innerHTML = BREWS.map(x =>
    '<button class="brew-tab' + (x.id === activeBrew ? ' is-active' : '') + '" data-action="brew-tab" data-id="' + x.id + '" aria-pressed="' + (x.id === activeBrew) + '">' + x.fa + '<small>' + x.en + '</small></button>'
  ).join('');
  $('#brewGhost').textContent = b.en.split('—')[0].trim();
  $('#brewPanel').innerHTML =
    '<div class="brew-spec">' +
      b.specs.map(s => '<div class="bs-row"><span>' + s[0] + '</span><b>' + s[1] + '</b></div>').join('') +
      '<div class="brew-calc"><label for="brewCups">' + b.calc.label + '</label>' +
      '<input type="range" class="range" id="brewCups" min="' + b.calc.min + '" max="' + b.calc.max + '" step="1" value="' + brewCups + '" aria-label="' + b.calc.label + '">' +
      '<div class="bc-out">' +
        '<div class="bc-box"><b id="bcCups">' + faNum(brewCups) + '</b><small>' + b.calc.unit + '</small></div>' +
        '<div class="bc-box"><b id="bcDose">' + faNum(b.calc.dose * brewCups) + '</b><small>گرم قهوه</small></div>' +
        '<div class="bc-box"><b id="bcWater">' + faNum(b.calc.water * brewCups) + '</b><small>' + b.calc.waterLabel + '</small></div>' +
      '</div></div>' +
    '</div>' +
    '<ol class="brew-steps">' + b.steps.map(s => '<li><p>' + s + '</p></li>').join('') + '</ol>';
  $('#brewCups').addEventListener('input', e => {
    brewCups = +e.target.value;
    $('#bcCups').textContent = faNum(brewCups);
    $('#bcDose').textContent = faNum(b.calc.dose * brewCups);
    $('#bcWater').textContent = faNum(b.calc.water * brewCups);
  });
}

/* ============================================================
   FAQ + TESTIMONIALS
   ============================================================ */
function renderFaq() {
  $('#faqList').innerHTML = FAQS.map((f, i) =>
    '<div class="acc' + (i === 0 ? ' is-open' : '') + '"><h3>' +
    '<button class="acc__btn" data-action="acc" aria-expanded="' + (i === 0) + '">' + f[0] + '<svg class="icon icon--sm" aria-hidden="true"><use href="#i-plus"/></svg></button></h3>' +
    '<div class="acc__panel"' + (i === 0 ? ' style="max-height:400px"' : '') + '><p>' + f[1] + '</p></div></div>'
  ).join('');
}
let qIndex = 0, qTimer = null;
function renderQuotes() {
  $('#quoteTrack').innerHTML = QUOTES.map(q =>
    '<div class="q-slide"><div class="stars">' + '<svg class="icon" aria-hidden="true"><use href="#i-star"/></svg>'.repeat(5) + '</div>' +
    '<blockquote>«' + q.text + '»</blockquote>' +
    '<cite><b>' + q.name + '</b> — ' + q.cafe + '، ' + q.city + '</cite></div>'
  ).join('');
  $('#quoteDots').innerHTML = QUOTES.map((_, i) => '<button class="q-dot' + (i === 0 ? ' is-active' : '') + '" data-action="dot" data-i="' + i + '" aria-label="نظر ' + faNum(i + 1) + '"></button>').join('');
  goToQuote(0);
}
function goToQuote(i) {
  qIndex = (i + QUOTES.length) % QUOTES.length;
  $('#quoteTrack').style.transform = 'translateX(-' + qIndex * 100 + '%)';
  $$('#quoteDots .q-dot').forEach((d, j) => d.classList.toggle('is-active', j === qIndex));
}
function quoteAuto() {
  clearInterval(qTimer);
  if (!prefersReduced) qTimer = setInterval(() => goToQuote(qIndex + 1), 6500);
}

/* ============================================================
   UI CORE — مودال، توست، منو، اسکرول
   ============================================================ */
const overlayStack = [];
function lockScroll(on) { document.documentElement.classList.toggle('lock', on); }
function anyOverlayOpen() {
  return overlayStack.length
    || $('#searchOverlay').classList.contains('is-open')
    || $('#cartDrawer').classList.contains('is-open')
    || $('#mobileMenu').classList.contains('is-open');
}
function openModal(el) {
  if (!el) return;
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  overlayStack.push(el);
  lockScroll(true);
  const target = el.querySelector('.modal__close,[data-autofocus]') || el;
  setTimeout(() => { try { target.focus(); } catch (e) {} }, 60);
}
function closeModal(el) {
  el = el || overlayStack[overlayStack.length - 1];
  if (!el) return;
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  const idx = overlayStack.indexOf(el);
  if (idx > -1) overlayStack.splice(idx, 1);
  if (!anyOverlayOpen()) lockScroll(false);
  if (window.__lastFocus && document.contains(window.__lastFocus)) { try { window.__lastFocus.focus(); } catch (e) {} }
}
function toggleDrawer(open) {
  $('#cartDrawer').classList.toggle('is-open', open);
  $('#scrim').classList.toggle('is-open', open);
  lockScroll(open || anyOverlayOpen());
  if (open) setTimeout(() => { const c = $('#cartClose'); c && c.focus(); }, 60);
}
function toggleSearch(open) {
  $('#searchOverlay').classList.toggle('is-open', open);
  lockScroll(open || anyOverlayOpen());
  if (open) { renderSearch(''); setTimeout(() => $('#searchInput').focus(), 80); }
}
function toggleMenu(open) {
  $('#mobileMenu').classList.toggle('is-open', open);
  lockScroll(open);
}
function toast(msg, type) {
  const box = $('#toasts');
  const t = document.createElement('div');
  t.className = 'toast' + (type === 'success' ? ' toast--success' : type === 'error' ? ' toast--error' : '');
  const icon = type === 'error' ? 'i-close' : type === 'success' ? 'i-check' : 'i-bean';
  t.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#' + icon + '"/></svg><span>' + msg + '</span>';
  box.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 3400);
}

/* reveals + counters + scrollspy */
function setupReveals() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window) || prefersReduced) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(e => io.observe(e));
}
function setupCounters() {
  const els = $$('.count');
  if (!els.length) return;
  const run = el => {
    const to = +el.dataset.to, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1400;
    const tick = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = faNum(Math.round(to * e)) + suf;
      if (k < 1) requestAnimationFrame(tick);
    };
    if (prefersReduced) { el.textContent = faNum(to) + suf; return; }
    requestAnimationFrame(tick);
  };
  if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
  }, { threshold: .5 });
  els.forEach(e => io.observe(e));
}
function setupScrollSpy() {
  const links = $$('.main-nav a[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;
  const map = {};
  links.forEach(a => map[a.getAttribute('href').slice(1)] = a);
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting && map[en.target.id]) {
        links.forEach(a => a.classList.remove('is-active'));
        map[en.target.id].classList.add('is-active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(map).forEach(id => { const s = document.getElementById(id); s && io.observe(s); });
}

/* contact binder from SITE config */
function bindSite() {
  $$('[data-bind]').forEach(el => {
    const [a, b] = el.dataset.bind.split('.');
    const v = (SITE[a] || {})[b];
    if (!v) return;
    el.textContent = v;
  });
  const ig = SITE.contact.instagram;
  $$('[data-ig]').forEach(el => el.href = 'https://instagram.com/' + ig);
  const wa = SITE.contact.whatsapp;
  $$('[data-wa]').forEach(el => el.href = 'https://wa.me/' + wa);
}

/* ============================================================
   EVENTS
   ============================================================ */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-action]');
  if (!t) return;
  const a = t.dataset.action;
  window.__lastFocus = document.activeElement;
  switch (a) {
    case 'open-search': toggleSearch(true); break;
    case 'close-search': toggleSearch(false); break;
    case 'open-menu': toggleMenu(true); break;
    case 'close-menu': toggleMenu(false); break;
    case 'open-cart': toggleDrawer(true); break;
    case 'close-cart': toggleDrawer(false); if (t.dataset.goto) location.hash = t.dataset.goto; break;
    case 'open-quote': openQuote(); break;
    case 'open-demo': openModal($('#demoModal')); break;
    case 'close-modal': closeModal(t.closest('.modal')); break;
    case 'add': addToCart({ id: t.dataset.id, weight: t.closest('.p-card').querySelector('.wt .is-active').dataset.w }); break;
    case 'qv': openQV(t.dataset.id); break;
    case 'wish': toggleWish(t.dataset.id, t); break;
    case 'cat': setFilter({ cat: t.dataset.cat }); break;
    case 'tag': { const si = $('#searchInput'); si.value = t.dataset.q; renderSearch(si.value); si.focus(); break; }
    case 'wt': {
      const card = t.closest('.p-card');
      card.querySelectorAll('.wt button').forEach(b => b.classList.toggle('is-active', b === t));
      const p = byId(card.dataset.id);
      card.querySelector('[data-price]').innerHTML = money(priceFor(p, t.dataset.w)) + ' <i>تومان</i>';
      break;
    }
    case 'qv-wt': {
      state.qv.weight = t.dataset.w;
      t.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('is-active', b === t));
      const p = byId(state.qv.id);
      $('#qvBody .add-btn').innerHTML = '<svg class="icon icon--sm" aria-hidden="true"><use href="#i-cart"/></svg>افزودن ' + money(priceFor(p, state.qv.weight) * state.qv.qty) + ' تومان';
      break;
    }
    case 'qv-qty': {
      state.qv.qty = Math.max(1, Math.min(99, state.qv.qty + (+t.dataset.d)));
      const p = byId(state.qv.id);
      $('#qvBody .stepper b').textContent = faNum(state.qv.qty);
      $('#qvBody .add-btn').innerHTML = '<svg class="icon icon--sm" aria-hidden="true"><use href="#i-cart"/></svg>افزودن ' + money(priceFor(p, state.qv.weight) * state.qv.qty) + ' تومان';
      break;
    }
    case 'qv-add': {
      addToCart({ id: state.qv.id, weight: state.qv.weight, grind: state.qv.grind, qty: state.qv.qty });
      closeModal($('#quickView'));
      break;
    }
    case 'cart-qty': updateCartQty(t.closest('.cart-line').dataset.key, +t.dataset.d); break;
    case 'cart-remove': state.cart = state.cart.filter(i => i.key !== t.closest('.cart-line').dataset.key); renderCart(); toast('از سبد حذف شد.'); break;
    case 'sr-open': toggleSearch(false); openQV(t.dataset.id); break;
    case 'origin': activeOrigin = t.dataset.id; renderOriginNav(); renderOriginPanel(); break;
    case 'origin-to-shop': setFilter({ cat: 'single', origin: t.dataset.id, q: '' }); $('#shopSearch').value = ''; location.hash = '#shop'; break;
    case 'brew-tab': activeBrew = t.dataset.id; renderBrew(); break;
    case 'acc': {
      const acc = t.closest('.acc');
      const open = acc.classList.toggle('is-open');
      t.setAttribute('aria-expanded', open);
      const pan = acc.querySelector('.acc__panel');
      pan.style.maxHeight = open ? pan.scrollHeight + 'px' : '0px';
      $$('#faqList .acc').forEach(o => {
        if (o !== acc && o.classList.contains('is-open')) {
          o.classList.remove('is-open');
          o.querySelector('.acc__btn').setAttribute('aria-expanded', 'false');
          o.querySelector('.acc__panel').style.maxHeight = '0px';
        }
      });
      break;
    }
    case 'dot': goToQuote(+t.dataset.i); quoteAuto(); break;
    case 'quote-prev': goToQuote(qIndex - 1); quoteAuto(); break;
    case 'quote-next': goToQuote(qIndex + 1); quoteAuto(); break;
    case 'sub-pill': subState[t.dataset.group] = t.dataset.val; renderSub(); break;
    case 'sub-add': {
      const pl = JSON.parse($('#subAdd').dataset.payload);
      addToCart(pl);
      toggleDrawer(true);
      break;
    }
    case 'scroll': { const s = $(t.dataset.target); s && s.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' }); break; }
    case 'reset-filters': setFilter({ q: '', cat: 'all', origin: 'all', roast: 'all', sort: 'featured' }); $('#shopSearch').value = ''; $('#sortSel').value = 'featured'; break;
    case 'goto-cat': setFilter({ cat: t.dataset.cat || 'all', q: '' }); $('#shopSearch').value = ''; location.hash = '#shop'; break;
  }
});

/* inputs */
document.addEventListener('input', e => {
  if (e.target.id === 'shopSearch') { state.filters.q = e.target.value; renderCatalog(); }
  if (e.target.id === 'searchInput') renderSearch(e.target.value);
  if (e.target.id === 'calcKg') { wKg = +e.target.value; renderCalc(); }
  if (e.target.id === 'roastRange') {
    const rr = ROASTS[+e.target.value - 1];
    $('#roastBean').style.setProperty('--rb1', rr.c[0]);
    $('#roastBean').style.setProperty('--rb2', rr.c[1]);
    $('#roastName').textContent = rr.fa;
    $('#roastSub').textContent = rr.sub;
    $('#roastDesc').textContent = rr.desc;
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'originSel') setFilter({ origin: e.target.value });
  if (e.target.id === 'roastSel') setFilter({ roast: e.target.value });
  if (e.target.id === 'sortSel') setFilter({ sort: e.target.value });
  if (e.target.id === 'calcProduct') renderCalc();
  if (e.target.id === 'qvGrind') state.qv.grind = e.target.value;
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const top = overlayStack[overlayStack.length - 1];
    if (top) { closeModal(top); return; }
    if ($('#searchOverlay').classList.contains('is-open')) return toggleSearch(false);
    if ($('#cartDrawer').classList.contains('is-open')) return toggleDrawer(false);
    if ($('#mobileMenu').classList.contains('is-open')) return toggleMenu(false);
  }
  if (e.key === 'Enter' && e.target.id === 'searchInput') {
    e.preventDefault();
    state.filters.q = e.target.value;
    renderCatalog();
    toggleSearch(false);
    location.hash = '#shop';
  }
  if (e.key === 'Tab' && overlayStack.length) {
    const el = overlayStack[overlayStack.length - 1];
    const f = $$('a[href],button:not([disabled]),input:not([disabled]),select,textarea', el).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* header / bottom bar / parallax */
function setupScrollUI() {
  const header = $('#siteHeader');
  const bar = $('#bottomBar');
  let lastY = -1;
  const onScroll = () => {
    const y = scrollY;
    if (y === lastY) return;
    lastY = y;
    header.classList.toggle('is-scrolled', y > 24);
    bar.classList.toggle('is-visible', y > 480);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
function setupParallax() {
  const hero = $('.hero');
  if (!hero || prefersReduced || !matchMedia('(pointer:fine)').matches) return;
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
    hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3));
  }, { passive: true });
  hero.addEventListener('mouseleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
}

/* forms */
function openQuote() {
  $('#quoteBody').innerHTML = QUOTE_FORM_HTML;
  fillQuoteSummary();
  bindQuoteForm();
  openModal($('#quoteModal'));
}
function fillQuoteSummary() {
  $('#quoteSummary').innerHTML = '<span>سفارش شما:</span><b>' + quoteSummaryText() + '</b>';
}
const QUOTE_FORM_HTML = [
  '<h3 style="font-size:1.3rem;font-weight:900">درخواست پیش‌فاکتور عمده</h3>',
  '<p style="color:var(--color-muted);font-size:.9rem;margin:6px 0 18px">اطلاعاتتان را بگذارید؛ حداکثر تا ۲۴ ساعت کاری با شما تماس می‌گیریم.</p>',
  '<div class="quote-summary" id="quoteSummary" style="margin-bottom:18px"></div>',
  '<form class="form-grid" id="quoteForm" novalidate>',
  '<div class="form-2col">',
  '<div class="field"><label for="qName">نام و نام خانوادگی</label><input class="input" id="qName" type="text" autocomplete="name"><span class="err">نام را کامل وارد کنید.</span></div>',
  '<div class="field"><label for="qCafe">نام کافه / کسب‌وکار</label><input class="input" id="qCafe" type="text" autocomplete="organization"><span class="err">نام کسب‌وکار را وارد کنید.</span></div>',
  '</div>',
  '<div class="field"><label for="qPhone">شمارهٔ موبایل</label><input class="input ltr" id="qPhone" type="tel" inputmode="tel" placeholder="0912 000 0000" autocomplete="tel"><span class="err">شمارهٔ موبایل معتبر وارد کنید.</span></div>',
  '<div class="field"><label for="qNote">توضیحات (اختیاری)</label><textarea class="input" id="qNote" rows="3" placeholder="مثلاً: دستگاه اسپرسو دومرحله‌ای داریم؛ دنبال بلند شکلاتی هستیم."></textarea></div>',
  '<button class="btn btn--primary btn--block" type="submit">ارسال درخواست<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></button>',
  '</form>'
].join('');
function bindQuoteForm() {
  $('#quoteForm').addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    const check = (id, test) => {
      const el = $(id), field = el.closest('.field');
      const bad = !test(normDigits(el.value).trim());
      field.classList.toggle('has-error', bad);
      if (bad) ok = false;
    };
    check('#qName', v => v.length >= 3);
    check('#qCafe', v => v.length >= 2);
    check('#qPhone', v => /^(\+98|0)?9\d{9}$/.test(v.replace(/[\s-]/g, '')));
    if (!ok) { toast('لطفاً فیلدهای مشخص‌شده را بررسی کنید.', 'error'); return; }
    $('#quoteBody').innerHTML =
      '<div class="success"><svg viewBox="0 0 72 72" aria-hidden="true"><circle class="ck-circle" cx="36" cy="36" r="34"/><path class="ck-mark" d="M22 37.5 32 47l19-22"/></svg>' +
      '<h4>درخواست شما ثبت شد ☕</h4>' +
      '<p>همکاران ما حداکثر تا ۲۴ ساعت کاری آینده برای ارسال پیش‌فاکتور و هماهنگی نمونهٔ برشته با شما تماس می‌گیرند.</p>' +
      '<button class="btn btn--primary" data-action="close-modal" data-autofocus>بستن</button></div>';
    toast('درخواست پیش‌فاکتور ثبت شد.', 'success');
  });
}
function setupForms() {
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#newsEmail');
    const v = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { toast('ایمیل معتبر وارد کنید.', 'error'); input.focus(); return; }
    toast('عضویت شما در خبرنامه ثبت شد؛ قهوهٔ تازه در راه است.', 'success');
    input.value = '';
  });
}

/* ---------------- INIT ---------------- */
function init() {
  bindSite();
  ['eth-yirg', 'esp-house', 'mic-guji'].forEach((id, i) => {
    const el = $('#heroBag' + (i + 1));
    if (el) el.innerHTML = bagSVG(byId(id));
  });
  renderOriginNav();
  renderOriginPanel();
  renderCatalog();
  renderBrew();
  renderFaq();
  renderQuotes();
  renderSub();
  renderCalc();
  renderCart();
  setupReveals();
  setupCounters();
  setupScrollSpy();
  setupScrollUI();
  setupParallax();
  setupForms();
  quoteAuto();
  $('#scrim').addEventListener('click', () => toggleDrawer(false));
  $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModal(m); }));
  const qw = $('.quotes-wrap');
  if (qw) { qw.addEventListener('mouseenter', () => clearInterval(qTimer)); qw.addEventListener('mouseleave', quoteAuto); }
}
init();
