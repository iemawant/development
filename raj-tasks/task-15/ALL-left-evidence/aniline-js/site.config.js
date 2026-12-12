/* ==========================================================================
   ANILINE — central, replaceable site configuration
   همه‌ی اطلاعات قابل‌جای‌گذاری این کسب‌وکار در همین فایل نگه‌داری می‌شود:
   برند، تم رنگ، تماس، متن‌های سئو و ویژگی‌های روشن/خاموش.
   ========================================================================== */
window.SITE = {
  businessType: 'فروشگاه چرم — نمایش سه‌بعدی بافت پوست‌ها',
  brandFa: 'آنیلین',
  brandEn: 'ANILINE',
  brandSubFa: 'خانه‌ی چرم ایران',
  tagline: 'چرم را همان‌طور که هست ببین.',
  taglineEn: 'Touch the grain before you buy.',

  /* پالت برند — از رنگ خودِ پوست‌ها بیرون کشیده شده است */
  theme: {
    ochre: '#C8893F',   // برنج، رنگ اصلی
    cognac: '#8A4B24',  // کنیاک، رنگ ثانویه
    vegtan: '#B06A33',
    ink: '#100C09',
    bone: '#F2E9DD'
  },

  contact: {
    phone: '۰۲۱-۹۱۰۰۲۲۳۳',
    phoneRaw: '+982191002233',
    whatsapp: '989120000000',
    instagram: 'aniline.leather',
    email: 'hello@aniline-demo.ir',
    addressFa: 'تهران، کریم‌خان زند، پلاک ۴۲ — گالری چرم آنیلین',
    addressEn: 'Tehran, Karimkhan Zand St., No. 42',
    hoursFa: 'شنبه تا چهارشنبه ۱۱ تا ۲۰ · پنجشنبه ۱۱ تا ۱۷'
  },

  seo: {
    title: 'آنیلین | فروشگاه چرم؛ بافت پوست‌ها را سه‌بعدی ببین و انتخاب کن',
    description: 'آنیلین، خانه‌ی چرم ایران: گاو، بز، گوسفند، گوزن، بوفالو، شترمرغ و کروکودیل. بافت هر پوست را به‌صورت سه‌بعدی بچرخان، مشخصات فنی را مقایسه کن و به تفکیک فوت مربع سفارش بده.',
    url: 'https://rajtm.ir/demos/aniline/',
    ogImage: 'assets/img/hero.webp',
    locale: 'fa_IR'
  },

  /* شمارنده‌ها و شواهد اعتماد — اعداد دموی مفهومی */
  stats: [
    { value: 8,   suffix: ' بافت', label: 'پوستِ دباغی‌شده در انبار' },
    { value: 5,   suffix: ' خاستگاه', label: 'از توسکانی تا آفریقا' },
    { value: 24,  suffix: ' ساعت', label: 'پاسخ‌دهی به سفارش عمده' },
    { value: 12,  suffix: ' سال', label: 'تجربه‌ی برش و پرداخت' }
  ],

  features: {
    hero3d: true,        // صحنه‌ی بافت سه‌بعدی روی canvas
    compare: true,       // سبد مقایسه‌ی چرم‌ها
    advisor: true,       // مشاور انتخاب چرم
    cart: true
  },

  demo: {
    noticeFa: 'نمونه‌ی نمایشی — تمام نام‌ها، قیمت‌ها و اطلاعات تماس، فرضی هستند.',
    credentials: { email: 'demo@demo.com', pass: '123456' },
    host: 'rajtm.ir/demos'
  }
};
