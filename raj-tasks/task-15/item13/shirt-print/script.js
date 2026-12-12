/* ============================================================
   CHAPINO — replaceable site config (edit this block to rebrand)
============================================================ */
const SITE = {
  businessType: 'چاپ عکس و طرح دلخواه روی ماگ، کیف و پوشاک',
  brandFa: 'چاپینو', brandEn: 'CHAPINO',
  tagline: 'طرحت را بفرست، پیش‌نمایش ببین، بعد سفارش بده',
  theme: { primary:'#0a2456', secondary:'#2563eb', accent:'#ffb020', background:'#f4f7ff' },
  contact: { phone:'۰۲۱-۹۱۰۰۰۰۰۰', instagram:'chapino.demo' },
  seo: { title:'چاپینو | چاپ عکس دلخواه روی ماگ و کیف' }
};

/* ---------------- data ---------------- */
const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const faNum = n => String(n).replace(/\d/g, d => FA_DIGITS[d]);
const faPrice = n => faNum(n.toLocaleString('en-US')) + ' تومان';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const DESIGNS = [
  {id:1, title:'غروبِ سفر', file:'design-01', product:'mug', cats:['طبیعت','عکس و خاطره'], tags:['کوه','سفر','غروب'], rating:4.9, uses:412},
  {id:2, title:'گربه‌ی فضایی', file:'design-02', product:'mug', cats:['حیوانات','فانتزی'], tags:['گربه','بامزه','فضا'], rating:5.0, uses:689},
  {id:3, title:'اول قهوه', file:'design-03', product:'mug', cats:['قهوه و کافه','مینیمال'], tags:['قهوه','کافه','صبح'], rating:4.8, uses:530},
  {id:4, title:'باغِ صورتی', file:'design-04', product:'bag', cats:['گل و طبیعت','دخترانه'], tags:['گل','صورتی','بهار'], rating:4.9, uses:377},
  {id:5, title:'کهکشان من', file:'design-05', product:'mug', cats:['فانتزی','طبیعت'], tags:['فضا','ستاره','رؤیا'], rating:4.8, uses:455},
  {id:6, title:'حالِ خوب', file:'design-06', product:'bag', cats:['مینیمال','انگیزشی'], tags:['رنگین‌کمان','شاد','ساده'], rating:4.7, uses:298},
  {id:7, title:'پرواز کن', file:'design-07', product:'bag', cats:['فانتزی','دخترانه'], tags:['پروانه','آزادی','رنگی'], rating:5.0, uses:640},
  {id:8, title:'لحظه را نگه دار', file:'design-08', product:'mug', cats:['عکس و خاطره','مینیمال'], tags:['دوربین','عکاسی','خاطره'], rating:4.8, uses:356},
  {id:9, title:'دوستت دارم', file:'design-09', product:'mug', cats:['مناسبتی','عاشقانه'], tags:['قلب','عشق','هدیه'], rating:4.9, uses:812},
  {id:10, title:'تولدت مبارک', file:'design-10', product:'mug', cats:['مناسبتی'], tags:['تولد','جشن','بادکنک'], rating:5.0, uses:905},
  {id:11, title:'عاشقِ حیوانات', file:'design-11', product:'bag', cats:['حیوانات'], tags:['سگ','پنجه','حیوان خانگی'], rating:4.8, uses:433},
  {id:12, title:'موجِ آرامش', file:'design-12', product:'bag', cats:['طبیعت','مینیمال'], tags:['دریا','موج','تابستان'], rating:4.7, uses:280},
  {id:13, title:'موزیک روشنه', file:'design-13', product:'mug', cats:['موسیقی','فانتزی'], tags:['هدفون','آهنگ','جوانانه'], rating:4.8, uses:391},
  {id:14, title:'نفسِ سبز', file:'design-14', product:'bag', cats:['گل و طبیعت','مینیمال'], tags:['برگ','گیاه','طبیعت'], rating:4.9, uses:467},
  {id:15, title:'فرم و رنگ', file:'design-15', product:'bag', cats:['مینیمال','هنری'], tags:['انتزاعی','مدرن','رنگ'], rating:4.6, uses:214},
  {id:16, title:'دنیا منتظرته', file:'design-16', product:'bag', cats:['طبیعت','انگیزشی'], tags:['سفر','هواپیما','ماجراجویی'], rating:4.8, uses:339},
  {id:17, title:'کتاب‌باز', file:'design-17', product:'mug', cats:['کتاب و مطالعه','مینیمال'], tags:['کتاب','مطالعه','آرامش'], rating:4.9, uses:302},
  {id:18, title:'مینیمالِ من', file:'design-18', product:'bag', cats:['مینیمال','هنری'], tags:['چهره','خطی','ساده'], rating:4.7, uses:256},
  {id:19, title:'قهرمانِ زمین', file:'design-19', product:'mug', cats:['ورزشی'], tags:['فوتبال','ورزش','قهرمان'], rating:4.8, uses:371},
  {id:20, title:'تازه و بامزه', file:'design-20', product:'bag', cats:['فانتزی','غذا'], tags:['آووکادو','بامزه','رنگی'], rating:4.7, uses:229},
  {id:21, title:'زمستانِ سفید', file:'design-21', product:'mug', cats:['طبیعت','مناسبتی'], tags:['برف','کوه','زمستان'], rating:4.8, uses:268},
  {id:22, title:'شکوفه', file:'design-22', product:'bag', cats:['گل و طبیعت','دخترانه'], tags:['شکوفه','بهار','لطیف'], rating:4.9, uses:384},
  {id:23, title:'ادامه بده', file:'design-23', product:'mug', cats:['انگیزشی','مینیمال'], tags:['انگیزه','هدف','تیره'], rating:5.0, uses:548},
  {id:24, title:'برای همیشه', file:'design-24', product:'mug', cats:['مناسبتی','عاشقانه'], tags:['ازدواج','حلقه','عشق'], rating:4.9, uses:497},
  {id:25, title:'تی‌شرت سفید کلاسیک', photo:'assets/photos/tee-white.jpg', product:'apparel', cats:['پوشاک','سبک زندگی'], tags:['تی‌شرت','سفید','مینیمال'], rating:4.9, uses:520, inspire:true, studioType:'tee', artId:18},
  {id:26, title:'تی‌شرت اورسایز ذغالی', photo:'assets/photos/tee-oversized.jpg', product:'apparel', cats:['پوشاک','سبک زندگی'], tags:['اورسایز','استریت','ذغالی'], rating:5.0, uses:610, inspire:true, studioType:'tee-oversized', artId:15},
  {id:27, title:'هودی روشن دونفره', photo:'assets/photos/hoodie-duo.jpg', product:'apparel', cats:['پوشاک','سبک زندگی'], tags:['هودی','ست','روشن'], rating:4.8, uses:388, inspire:true, studioType:'hoodie', artId:5},
  {id:28, title:'هودی مشکی و سفید', photo:'assets/photos/hoodie-women.jpg', product:'apparel', cats:['پوشاک','سبک زندگی'], tags:['هودی','مشکی','سفید'], rating:4.9, uses:402, inspire:true, studioType:'hoodie', artId:23},
  {id:29, title:'هودی صورتی', photo:'assets/photos/hoodie-pink.jpg', product:'apparel', cats:['پوشاک','سبک زندگی'], tags:['هودی','صورتی','استودیویی'], rating:4.8, uses:296, inspire:true, studioType:'hoodie', artId:4},
  {id:30, title:'سویشرت خنثی', photo:'assets/photos/sweatshirt-neutral.jpg', product:'apparel', cats:['پوشاک','سبک زندگی'], tags:['سویشرت','خنثی','روزمره'], rating:4.7, uses:233, inspire:true, studioType:'sweatshirt', artId:6},
  {id:31, title:'هودی سبز شهری', photo:'assets/photos/hoodie-green.jpg', product:'apparel', cats:['پوشاک','سبک زندگی'], tags:['هودی','سبز','شهری'], rating:4.8, uses:264, inspire:true, studioType:'hoodie', artId:14},
  {id:32, title:'تی‌شرت استریت سفید', photo:'assets/photos/tee-street.jpg', product:'apparel', cats:['پوشاک','سبک زندگی'], tags:['تی‌شرت','خیابانی','سفید'], rating:4.8, uses:341, inspire:true, studioType:'tee', artId:13},
  {id:33, title:'ماگ تایپوگرافی مشکی', photo:'assets/photos/mug-leadwin.jpg', product:'mug', cats:['سبک زندگی','مینیمال'], tags:['ماگ','تایپوگرافی','مشکی'], rating:4.9, uses:458, inspire:true, studioType:'mug-color', artId:23},
  {id:34, title:'تت‌بگ چاپ‌دار', photo:'assets/photos/tote-yarn.jpg', product:'bag', cats:['سبک زندگی','گل و طبیعت'], tags:['تت‌بگ','چاپ‌دار','واقعی'], rating:4.9, uses:377, inspire:true, studioType:'tote', artId:14},
  {id:35, title:'تت‌بگ در شهر', photo:'assets/photos/tote-city.jpg', product:'bag', cats:['سبک زندگی'], tags:['تت‌بگ','شهری','روزمره'], rating:4.7, uses:219, inspire:true, studioType:'tote', artId:12},
];

const PRODUCT_TYPES = [
  {id:'mug-white', kind:'mug', name:'ماگ سرامیکی سفید', desc:'کلاسیک و پرفروش — ۳۳۰ میلی‌لیتر', price:289000, theme:''},
  {id:'mug-magic', kind:'mug', name:'ماگ جادویی حرارتی', desc:'با آب داغ، طرح ظاهر می‌شود!', price:449000, theme:'tint-magic'},
  {id:'mug-color', kind:'mug', name:'ماگ رنگی آبی', desc:'بدنه آبی سورمه‌ای، چاپ سفید و رنگی', price:329000, theme:'tint-color'},
  {id:'tote', kind:'bag', name:'تت‌بگ پارچه‌ای', desc:'سبک و جادار برای هر روز', price:379000, theme:''},
  {id:'shopper', kind:'bag', name:'ساک خرید کتان مشکی', desc:'ضخیم‌تر، مناسب خرید سنگین', price:429000, theme:'tint-black'},
  {id:'tee', kind:'apparel', form:'tee', name:'تی‌شرت کلاسیک', desc:'سایز XS تا XXL — چاپ جلو، پشت یا آستین', price:449000, theme:''},
  {id:'tee-oversized', kind:'apparel', form:'oversized', name:'تی‌شرت اورسایز', desc:'فرم آزاد و ترند — سایز XS تا XXL', price:549000, theme:''},
  {id:'hoodie', kind:'apparel', form:'hoodie', name:'هودی کلاه‌دار', desc:'جیب کانگورویی — چاپ روی سینه یا پشت', price:899000, theme:''},
  {id:'sweatshirt', kind:'apparel', form:'long', name:'سویشرت دورس', desc:'بدون کلاه، گرم و روزمره', price:749000, theme:''},
  {id:'zip-hoodie', kind:'apparel', form:'zip', name:'هودی / سویشرت زیپ‌دار', desc:'زیپ کامل — چاپ کوچک روی سینه یا پشت بزرگ', price:949000, theme:''},
  {id:'long-sleeve', kind:'apparel', form:'long', name:'تی‌شرت آستین‌بلند', desc:'مناسب پاییز — چاپ جلو یا روی آستین', price:499000, theme:''},
];

const PRODUCTS = [
  {id:101, name:'ماگ سرامیکی سفید + چاپ طرح تو', type:'ماگ', price:289000, old:340000, rating:4.9, reviews:231, design:10, photo:'assets/photos/mug-pixabay.jpg', badge:'پرفروش‌ترین', desc:'چاپ تمام‌رنگی یک‌طرفه یا دور ماگ، مناسب هدیه تولد و عکس شخصی.'},
  {id:102, name:'ماگ جادویی حرارتی', type:'ماگ', price:449000, old:520000, rating:5.0, reviews:318, design:9, photo:'assets/photos/mug-leadwin.jpg', badge:'سورپرایزی', desc:'در حالت عادی مشکی است؛ با نوشیدنی داغ طرح و عکس تو ظاهر می‌شود.'},
  {id:103, name:'ماگ رنگی آبی سورمه‌ای', type:'ماگ', price:329000, old:0, rating:4.8, reviews:140, design:23, badge:'', desc:'بدنه آبی عمیق هماهنگ با تم چاپینو؛ برای طرح‌های روشن فوق‌العاده است.'},
  {id:104, name:'ماگ سفری با چاپ اختصاصی', type:'ماگ', price:699000, old:790000, rating:4.7, reviews:96, design:16, badge:'جدید', desc:'بدنه مقاوم مناسب ماشین و محل کار، با درپوش ضدریزش.'},
  {id:105, name:'تت‌بگ پارچه‌ای روزمره', type:'کیف', price:379000, old:430000, rating:4.9, reviews:205, design:7, photo:'assets/photos/tote-yarn.jpg', badge:'پرفروش‌ترین', desc:'پارچه سبک و قابل شست‌وشو؛ کتاب، لپ‌تاپ سبک و خرید روزانه جا می‌شود.'},
  {id:106, name:'ساک خرید کتان ضخیم', type:'کیف', price:429000, old:0, rating:4.8, reviews:118, design:14, badge:'', desc:'دوخت محکم و بند پهن؛ جایگزین شیک کیسه‌های پلاستیکی.'},
  {id:107, name:'ست هدیه ماگ + تت‌بگ هم‌طرح', type:'ست', price:629000, old:760000, rating:5.0, reviews:87, design:2, badge:'پیشنهاد هدیه', desc:'یک طرح، دو محصول؛ با جعبه هدیه و کارت تبریک دست‌نویس.'},
  {id:108, name:'ست دونفره ماگ عاشقانه', type:'ست', price:559000, old:640000, rating:4.9, reviews:154, design:24, badge:'', desc:'دو ماگ مکمل برای زوج‌ها؛ اسم و تاریخ‌تان را هم رویش می‌نویسیم.'},
  {id:109, name:'تی‌شرت کلاسیک + چاپ طرح تو', type:'پوشاک', price:449000, old:520000, rating:4.9, reviews:176, design:13, photo:'assets/photos/tee-white.jpg', badge:'جدید', desc:'تی‌شرت روزمره با چاپ جلو، پشت یا آستین؛ در استودیو سایز و رنگ را انتخاب کن.', options:'سایز XS تا XXL • رنگ‌بندی • چاپ جلو/پشت/آستین'},
  {id:110, name:'تی‌شرت اورسایز + چاپ طرح تو', type:'پوشاک', price:549000, old:630000, rating:5.0, reviews:203, design:15, photo:'assets/photos/tee-oversized.jpg', badge:'ترند', desc:'فرم آزاد خیابانی؛ برای طرح‌های بزرگ و استریت عالی است.', options:'سایز XS تا XXL • رنگ‌بندی • چاپ جلو/پشت'},
  {id:111, name:'هودی کلاه‌دار + چاپ طرح تو', type:'پوشاک', price:899000, old:990000, rating:4.9, reviews:158, design:5, photo:'assets/photos/hoodie-pink.jpg', badge:'جدید', desc:'هودی گرم با جیب کانگورویی؛ طرح روی سینه یا پشت، با پیش‌نمایش قبل از چاپ.', options:'سایز XS تا XXL • رنگ‌بندی • چاپ سینه/پشت'},
  {id:112, name:'سویشرت دورس + چاپ طرح تو', type:'پوشاک', price:749000, old:0, rating:4.8, reviews:97, design:6, photo:'assets/photos/sweatshirt-neutral.jpg', badge:'', desc:'سویشرت بدون کلاه و مینیمال؛ برای تایپوگرافی و طرح‌های ساده فوق‌العاده است.', options:'سایز XS تا XXL • رنگ‌بندی • چاپ جلو/پشت'},
  {id:113, name:'هودی زیپ‌دار + چاپ طرح تو', type:'پوشاک', price:949000, old:1050000, rating:4.8, reviews:74, design:23, photo:'assets/photos/hoodie-women.jpg', badge:'', desc:'زیپ کامل؛ چاپ کوچک روی سینه یا طرح بزرگ پشت هودی.', options:'سایز XS تا XXL • مشکی/سفید • چاپ سینه/پشت'},
  {id:114, name:'تی‌شرت آستین‌بلند + چاپ طرح تو', type:'پوشاک', price:499000, old:560000, rating:4.7, reviews:63, design:17, photo:'assets/photos/tee-studio.jpg', badge:'', desc:'برای فصل سرد؛ امکان چاپ باریک و کشیده روی آستین هم هست.', options:'سایز XS تا XXL • رنگ‌بندی • چاپ جلو/آستین'},
  {id:115, name:'ست هودی دونفره هم‌طرح', type:'ست', price:1690000, old:1980000, rating:5.0, reviews:51, design:9, photo:'assets/photos/hoodie-duo.jpg', badge:'پیشنهاد هدیه', desc:'دو هودی با یک طرح مشترک؛ اسم یا تاریخ‌تان را هم اضافه می‌کنیم.', options:'سایز هر نفر جدا • رنگ‌بندی • چاپ سینه/پشت'},
  {id:116, name:'تی‌شرت استریت + چاپ طرح تو', type:'پوشاک', price:479000, old:0, rating:4.8, reviews:88, design:19, photo:'assets/photos/tee-street.jpg', badge:'', desc:'استایل خیابانی روزمره؛ در استودیو رنگ لباس و محل چاپ را خودت تعیین کن.', options:'سایز XS تا XXL • رنگ‌بندی • چاپ جلو/پشت/آستین'},
];

let REVIEWS = [
  {name:'سارا', product:'ماگ جادویی حرارتی', rating:5, text:'برای تولد دوستم عکس بچگی‌مون رو چاپ کردم. وقتی چای ریخت و عکس ظاهر شد، قشنگ جیغ زد! پیش‌نمایش دقیقاً همون چیزی بود که تحویل گرفتم.'},
  {name:'محمد', product:'تت‌بگ پارچه‌ای', rating:5, text:'اول فکر می‌کردم چاپ روی پارچه زود می‌ره، ولی بعد از چند بار شستن هنوز مثل روز اوله. طرح رو هم قبلش سه‌بعدی دیدم و یه بار عوضش کردم، بدون دردسر.'},
  {name:'نگار', product:'ماگ سرامیکی سفید', rating:4, text:'سایتش خیلی راحته؛ عکسمو آپلود کردم، اسم مامانم رو روش نوشتم و سفارش دادم. کاش فونت‌های فارسی بیشتری برای متن داشت، ولی نتیجه خیلی تمیز شد.'},
  {name:'رضا', product:'ماگ جادویی حرارتی', rating:5, text:'برای همکارم ماگ جادویی با لوگوی تیم‌مون گرفتم. کیفیت چاپ و بسته‌بندی عالی بود، ماگ نشکسته رسید. حتماً برای بقیه تیم هم سفارش می‌دم.'},
  {name:'مریم', product:'ساک خرید کتان', rating:5, text:'طرح شکوفه رو روی ساک مشکی زدم، همه جا ازم می‌پرسن از کجا خریدم! جنس پارچه‌اش هم از تت‌بگ‌های معمولی خیلی محکم‌تره.'},
  {name:'علی', product:'ماگ سرامیکی سفید', rating:4, text:'عکس پدرم رو برای روز پدر چاپ کردم. رنگ‌ها یکم از صفحه گوشی روشن‌تر بود ولی در کل خیلی راضی‌ام. پشتیبانی قبل چاپ دوباره طرح رو برام فرستاد.'},
];

/* ---------------- state ---------------- */
const state = {
  designFilter:'همه', designQuery:'', productFilter:'همه', productQuery:'', productSort:'popular',
  cart:[], wishlist:new Set(),
  studio:{ type:PRODUCT_TYPES[0], design:DESIGNS[1], customSrc:null, customName:'', text:'', textColor:'#071633', scale:88, rot:0, magicRevealed:false, size:'M', garmentColor:'#f8fafc', garmentColorName:'سفید', placement:'front' },
  reviewRating:5,
};
const designById = id => DESIGNS.find(d=>d.id===id);
const productTypeById = id => PRODUCT_TYPES.find(p=>p.id===id);

/* ---------------- toast ---------------- */
function toast(msg, ok=true){
  const t=document.createElement('div'); t.className='toast'+(ok?' success':''); t.textContent=(ok?'✓ ':'! ')+msg;
  $('#toastWrap').appendChild(t); setTimeout(()=>{t.style.opacity='0'; setTimeout(()=>t.remove(),300)},3600);
}

/* ---------------- mock html ---------------- */
function mockHTML(design, size=''){
  if(design.photo) return `<div class="photo-frame"><img loading="lazy" src="${design.photo}" alt="${design.title}"></div>`;
  const kind = design.product;
  if(kind==='mug') return `<div class="mock mug ${size}"><span class="handle"></span><span class="print"><img loading="lazy" src="assets/designs/${design.file}.svg" alt="طرح ${design.title} روی ماگ"></span><span class="shine"></span></div>`;
  return `<div class="mock bag ${size}"><span class="handles"></span><span class="print"><img loading="lazy" src="assets/designs/${design.file}.svg" alt="طرح ${design.title} روی کیف"></span><span class="shine"></span></div>`;
}
const productSceneHTML = (p, i) => p.photo
  ? `<div class="mock-scene has-photo"><div class="photo-frame"><img loading="lazy" src="${p.photo}" alt="${p.name}"></div></div>`
  : `<div class="mock-scene" style="${sceneBg(i+2)}">${mockHTML(designById(p.design))}</div>`;
const sceneBg = i => `background:linear-gradient(150deg,${['#dbeafe','#fce7f3','#fef3c7','#dcfce7','#ede9fe','#e0f2fe'][i%6]},${['#eff6ff','#fdf2f8','#fffbeb','#f0fdf4','#f5f3ff','#f0f9ff'][i%6]})`;

/* ---------------- marquee ---------------- */
(function(){
  const picked = [...DESIGNS.slice(0,8), ...DESIGNS.slice(24,32)];
  const items = picked.map(d=>`<span class="marquee-item"><img loading="lazy" src="${d.photo || `assets/designs/${d.file}.svg`}" alt="">${d.title} ✦ ${d.product==='mug'?'روی ماگ':d.product==='apparel'?'روی پوشاک':'روی کیف'}</span>`).join('');
  $('#marqueeTrack').innerHTML = items + items; // duplicate for seamless loop
})();

/* ---------------- designs gallery ---------------- */
const DESIGN_CATS = ['همه','پوشاک','سبک زندگی','مناسبتی','مینیمال','حیوانات','گل و طبیعت','طبیعت','انگیزشی','عاشقانه','فانتزی'];
function renderDesignChips(){
  $('#designChips').innerHTML = DESIGN_CATS.map(c=>`<button type="button" class="chip ${state.designFilter===c?'active':''}" data-cat="${c}">${c}</button>`).join('');
  $$('#designChips .chip').forEach(b=>b.addEventListener('click',()=>{state.designFilter=b.dataset.cat; renderDesignChips(); renderDesigns();}));
}
function filteredDesigns(){
  return DESIGNS.filter(d=>{
    const okCat = state.designFilter==='همه' || d.cats.includes(state.designFilter);
    const q = state.designQuery.trim();
    const okQ = !q || d.title.includes(q) || d.tags.some(t=>t.includes(q)) || d.cats.some(c=>c.includes(q));
    return okCat && okQ;
  });
}
function renderDesigns(){
  let list = filteredDesigns();
  if(state.designFilter==='همه' && !state.designQuery.trim()) list = [...list].sort((a,b)=>b.uses-a.uses);
  $('#designCount').textContent = `${faNum(list.length)} نمونه از ${faNum(DESIGNS.length)} نمونه`;
  $('#designEmpty').classList.toggle('hidden', list.length>0);
  $('#designGrid').innerHTML = list.map((d,i)=>`
    <article class="design-card">
      <div class="mock-scene ${d.photo?'has-photo':''}" ${d.photo?'':`style="${sceneBg(i)}"`}>${mockHTML(d)}<span class="cat-pill">${d.product==='mug'?'ماگ':d.product==='apparel'?'پوشاک':'کیف'}</span></div>
      <div class="design-body">
        <h3>${d.title}</h3>
        <div class="design-meta"><span class="stars" aria-label="امتیاز ${faNum(d.rating)}">★★★★★ ${faNum(d.rating)}</span><span>${faNum(d.uses)} بار انتخاب شده</span></div>
        <div class="tag-row">${d.tags.map(t=>`<span class="tag">${t}</span>`).join('')}<span class="tag">${d.product==='mug'?'پیشنهاد: ماگ':d.product==='apparel'?'پیشنهاد: پوشاک':'پیشنهاد: کیف'}</span></div>
        <div class="design-actions">
          <button type="button" class="btn btn-primary" data-use="${d.id}">${d.photo?'ساخت شبیه این نمونه':'استفاده در استودیو'}</button>
          <button type="button" class="btn btn-soft" data-view="${d.id}">پیش‌نمایش</button>
        </div>
      </div>
    </article>`).join('');
  $$('#designGrid [data-use]').forEach(b=>b.addEventListener('click',()=>useDesign(+b.dataset.use, true)));
  $$('#designGrid [data-view]').forEach(b=>b.addEventListener('click',()=>openDesignModal(+b.dataset.view)));
}
$('#designSearch').addEventListener('input', e=>{state.designQuery=e.target.value; renderDesigns();});

/* ---------------- products ---------------- */
const PRODUCT_CATS = ['همه','ماگ','کیف','پوشاک','ست'];
function renderProductChips(){
  $('#productChips').innerHTML = PRODUCT_CATS.map(c=>`<button type="button" class="chip ${state.productFilter===c?'active':''}" data-cat="${c}">${c}</button>`).join('');
  $$('#productChips .chip').forEach(b=>b.addEventListener('click',()=>{state.productFilter=b.dataset.cat; renderProductChips(); renderProducts();}));
}
function renderProducts(){
  let list = PRODUCTS.filter(p=>{
    const okCat = state.productFilter==='همه' || p.type===state.productFilter;
    const okQ = !state.productQuery.trim() || p.name.includes(state.productQuery.trim());
    return okCat && okQ;
  });
  const sorters = {popular:(a,b)=>b.reviews-a.reviews, cheap:(a,b)=>a.price-b.price, expensive:(a,b)=>b.price-a.price, rating:(a,b)=>b.rating-a.rating};
  list = [...list].sort(sorters[state.productSort]);
  $('#productGrid').innerHTML = list.map((p,i)=>{
    const d = designById(p.design), off = p.old ? Math.round((1-p.price/p.old)*100) : 0;
    return `<article class="product-card">
      ${off?`<span class="p-badge">${faNum(off)}٪ تخفیف</span>`:p.badge?`<span class="p-badge blue">${p.badge}</span>`:''}
      <button type="button" class="wish-btn ${state.wishlist.has(p.id)?'active':''}" data-wish="${p.id}" aria-label="افزودن به علاقه‌مندی‌ها">${state.wishlist.has(p.id)?'♥':'♡'}</button>
      ${productSceneHTML(p,i)}
      <div class="product-body">
        <h3>${p.name}</h3>
        <div class="design-meta"><span class="stars">★★★★★ ${faNum(p.rating)}</span><span>${faNum(p.reviews)} نظر</span></div>
        <p>${p.desc}</p>
        ${p.options?`<p class="tag-row"><span class="tag">${p.options}</span></p>`:''}
        <div class="price-row"><span class="price">${faPrice(p.price)}</span>${p.old?`<span class="old-price">${faPrice(p.old)}</span>`:''}</div>
        <div class="product-actions">
          <button type="button" class="btn btn-amber" data-add="${p.id}">افزودن به سبد</button>
          <button type="button" class="btn btn-soft" data-quick="${p.id}">مشاهده</button>
        </div>
      </div></article>`;
  }).join('') || `<p class="result-count">محصولی پیدا نشد.</p>`;
  $$('#productGrid [data-add]').forEach(b=>b.addEventListener('click',()=>addToCart({kind:'product', productId:+b.dataset.add, qty:1})));
  $$('#productGrid [data-quick]').forEach(b=>b.addEventListener('click',()=>openProductModal(+b.dataset.quick)));
  $$('#productGrid [data-wish]').forEach(b=>b.addEventListener('click',()=>toggleWish(+b.dataset.wish)));
}
$('#productSearch').addEventListener('input', e=>{state.productQuery=e.target.value; renderProducts();});
$('#productSort').addEventListener('change', e=>{state.productSort=e.target.value; renderProducts();});
function toggleWish(id){
  state.wishlist.has(id) ? state.wishlist.delete(id) : state.wishlist.add(id);
  $('#wishlistCount').textContent = faNum(state.wishlist.size);
  toast(state.wishlist.has(id)?'به علاقه‌مندی‌ها اضافه شد':'از علاقه‌مندی‌ها حذف شد');
  renderProducts();
}
$('#wishlistBtn').addEventListener('click',()=>toast(state.wishlist.size?`${faNum(state.wishlist.size)} محصول در علاقه‌مندی‌های توست`:'هنوز چیزی را نشان نکرده‌ای؛ روی قلب محصول‌ها بزن'));

/* ---------------- studio ---------------- */
function renderStudioPicker(){
  $('#productPicker').innerHTML = PRODUCT_TYPES.map(p=>`
    <button type="button" class="pick-card ${state.studio.type.id===p.id?'active':''}" data-pick="${p.id}" role="radio" aria-checked="${state.studio.type.id===p.id}">
      <strong>${p.kind==='mug'?'☕':p.kind==='apparel'?'👕':'👜'} ${p.name}</strong><small>${p.desc}</small><span class="pick-price">${faPrice(p.price)}</span>
    </button>`).join('');
  $$('#productPicker [data-pick]').forEach(b=>b.addEventListener('click',()=>setStudioType(b.dataset.pick)));
  $('#readyDesignSelect').innerHTML = DESIGNS.filter(d=>!d.photo).map(d=>`<option value="${d.id}">${d.title} — ${d.product==='mug'?'روی ماگ':d.product==='apparel'?'روی پوشاک':'روی کیف'}</option>`).join('');
  $('#readyDesignSelect').value = state.studio.design.id;
}
function setStudioType(id){
  state.studio.type = productTypeById(id);
  state.studio.magicRevealed = false;
  renderStudioPicker(); updatePreview();
}
$('#readyDesignSelect').addEventListener('change', e=>{ state.studio.design = designById(+e.target.value); state.studio.customSrc=null; state.studio.customName=''; $('#dzFileName').textContent=''; $('#previewBadge').textContent='طرح آماده چاپینو'; updatePreview(); });

function currentArtSrc(){
  if(state.studio.customSrc) return state.studio.customSrc;
  const d = state.studio.design;
  if(d.file) return `assets/designs/${d.file}.svg`;
  const art = designById(d.artId) || DESIGNS[1];
  return `assets/designs/${art.file}.svg`;
}
function currentArtName(){ return state.studio.customName || (state.studio.design.file? state.studio.design.title : (designById(state.studio.design.artId)||{}).title || state.studio.design.title); }
const PLACEMENT_FA = {front:'چاپ جلو', back:'چاپ پشت', sleeve:'چاپ روی آستین'};

function updatePreview(){
  const s = state.studio, isMug = s.type.kind==='mug', isBag = s.type.kind==='bag', isApparel = s.type.kind==='apparel';
  $('#mugPreview').classList.toggle('hidden', !isMug);
  $('#bagPreview').classList.toggle('hidden', !isBag);
  $('#apparelPreview').classList.toggle('hidden', !isApparel);
  $('#apparelOptions').classList.toggle('hidden', !isApparel);
  $('#magicBtn').classList.toggle('hidden', s.type.id!=='mug-magic');
  $('#previewTitle').textContent = `پیش‌نمایش ${isApparel?'لباس':'سه‌بعدی'} ${s.type.name}`;
  $('#mugArt').src = currentArtSrc(); $('#bagArt').src = currentArtSrc(); $('#garmentArt').src = currentArtSrc();
  $('#mugArt').style.transform = `translate(calc(-50% + ${-s.rot*.7}px),-52%) scale(${s.scale/88})`;
  $('#bagArt').style.transform = `translate(calc(-50% + ${-s.rot*.35}px),-52%) scale(${s.scale/88})`;
  const mugBody = $('#mugBody3d'), bagBody = $('#bagBody3d');
  mugBody.className = 'mug-body3d' + (s.type.theme?(' '+s.type.theme):'') + (s.magicRevealed?' revealed':'');
  bagBody.className = 'bag-body3d' + (s.type.theme==='tint-black'?' tint-black':'');
  const garment = $('#garment3d');
  garment.className = 'garment3d form-' + (s.type.form||'tee') + ' place-' + s.placement;
  garment.style.setProperty('--garment', s.garmentColor);
  $('#garmentBody').style.background = s.garmentColor;
  $('#placementLabel').textContent = `${PLACEMENT_FA[s.placement]} • سایز ${s.size} • ${s.garmentColorName}`;
  $('#mugOverlay').textContent = s.text; $('#bagOverlay').textContent = s.text; $('#garmentOverlay').textContent = s.text;
  $('#mugOverlay').style.color = s.textColor; $('#bagOverlay').style.color = s.textColor; $('#garmentOverlay').style.color = s.textColor;
  applyRotation();
  $('#sumProduct').textContent = isApparel ? `${s.type.name} — سایز ${s.size}، ${s.garmentColorName}، ${PLACEMENT_FA[s.placement]}` : s.type.name;
  $('#sumDesign').textContent = currentArtName();
  $('#sumPrice').textContent = faPrice(s.type.price);
  $('#scaleVal').textContent = faNum(s.scale)+'٪';
  $('#rotateVal').textContent = faNum(Math.abs(s.rot))+'°';
  if(s.type.id==='mug-magic' && !s.magicRevealed) $('#previewBadge').textContent = 'ماگ جادویی — هنوز آب داغ نریخته‌ای!';
}
function applyRotation(){
  const s=state.studio, y=s.rot, x = s.type.kind==='mug' ? -3 : -Math.abs(y)*.08;
  $('#mug3d').style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
  $('#bag3d').style.transform = `rotateX(${x}deg) rotateY(${y*.55}deg)`;
  $('#garment3d').style.transform = `rotateX(${x}deg) rotateY(${y*.45}deg)`;
  const gArt = $('#garmentArt'); if(gArt) gArt.style.transform = `translate(calc(-50% + ${-y*.3}px),-52%) scale(${s.scale/88})`;
  /* parallax on the printed art sells the cylinder / fabric depth while auto-rotating */
  $('#mugArt').style.transform = `translate(calc(-50% + ${-y*.7}px),-52%) scale(${s.scale/88})`;
  $('#bagArt').style.transform = `translate(calc(-50% + ${-y*.35}px),-52%) scale(${s.scale/88})`;
}
$('#scaleRange').addEventListener('input', e=>{state.studio.scale=+e.target.value; updatePreview();});
$('#rotateRange').addEventListener('input', e=>{state.studio.rot=+e.target.value; updatePreview();});
$('#overlayText').addEventListener('input', e=>{state.studio.text=e.target.value; updatePreview();});
$$('#textSwatches .swatch').forEach(b=>b.addEventListener('click',()=>{ $$('#textSwatches .swatch').forEach(x=>x.classList.remove('active')); b.classList.add('active'); state.studio.textColor=b.dataset.color; updatePreview(); }));
$$('#sizePills [data-size]').forEach(b=>b.addEventListener('click',()=>{ $$('#sizePills [data-size]').forEach(x=>x.classList.remove('active')); b.classList.add('active'); state.studio.size=b.dataset.size; updatePreview(); }));
$$('#garmentSwatches .swatch').forEach(b=>b.addEventListener('click',()=>{ $$('#garmentSwatches .swatch').forEach(x=>x.classList.remove('active')); b.classList.add('active'); state.studio.garmentColor=b.dataset.color; state.studio.garmentColorName=b.dataset.name; updatePreview(); }));
$('#placementSelect').addEventListener('change',e=>{ state.studio.placement=e.target.value; updatePreview(); toast(PLACEMENT_FA[e.target.value]+' انتخاب شد'); });
$$('[data-apparel-link]').forEach(a=>a.addEventListener('click',()=>{ state.productFilter='پوشاک'; renderProductChips(); renderProducts(); state.designFilter='پوشاک'; renderDesignChips(); renderDesigns(); }));
$('#resetViewBtn').addEventListener('click',()=>{state.studio.rot=0; $('#rotateRange').value=0; updatePreview();});
$('#magicBtn').addEventListener('click',()=>{ state.studio.magicRevealed=!state.studio.magicRevealed; $('#magicBtn').textContent = state.studio.magicRevealed?'❄ بذار سرد بشه (پنهان‌کردن طرح)':'🔥 با آب داغ امتحانش کن (ماگ جادویی)'; $('#previewBadge').textContent = state.studio.magicRevealed?'وای! طرحت ظاهر شد ✨':'ماگ جادویی — هنوز آب داغ نریخته‌ای!'; updatePreview(); if(state.studio.magicRevealed) toast('طرحت روی ماگ جادویی ظاهر شد!'); });

/* auto-rotate + drag to rotate */
let autoDir = 1;
setInterval(()=>{ if($('#autoRotate').checked && !document.hidden){ state.studio.rot += autoDir; if(state.studio.rot>=34||state.studio.rot<=-34) autoDir*=-1; $('#rotateRange').value=state.studio.rot; applyRotation(); $('#rotateVal').textContent=faNum(Math.abs(state.studio.rot))+'°'; } }, 70);
(function(){
  const stage=$('#previewStage'); let dragging=false, startX=0, startRot=0;
  const down=x=>{dragging=true; startX=x; startRot=state.studio.rot;};
  const move=x=>{ if(!dragging) return; state.studio.rot=Math.max(-60,Math.min(60, startRot+(x-startX)*.35)); $('#rotateRange').value=state.studio.rot; updatePreview(); };
  stage.addEventListener('pointerdown',e=>{down(e.clientX); stage.setPointerCapture(e.pointerId);});
  stage.addEventListener('pointermove',e=>move(e.clientX));
  ['pointerup','pointercancel'].forEach(ev=>stage.addEventListener(ev,()=>dragging=false));
})();

/* upload */
const dropzone=$('#dropzone'), fileInput=$('#fileInput');
dropzone.addEventListener('click',()=>fileInput.click());
dropzone.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault(); fileInput.click();}});
['dragover','dragenter'].forEach(ev=>dropzone.addEventListener(ev,e=>{e.preventDefault(); dropzone.classList.add('drag');}));
['dragleave','drop'].forEach(ev=>dropzone.addEventListener(ev,e=>{e.preventDefault(); dropzone.classList.remove('drag');}));
dropzone.addEventListener('drop',e=>{ const f=e.dataTransfer.files[0]; if(f) readFile(f); });
fileInput.addEventListener('change',()=>{ if(fileInput.files[0]) readFile(fileInput.files[0]); });
function readFile(f){
  if(!f.type.startsWith('image/')){ toast('این فایل عکس نیست؛ یک تصویر JPG یا PNG انتخاب کن', false); return; }
  const r=new FileReader();
  r.onload=()=>{ state.studio.customSrc=r.result; state.studio.customName='طرح شخصی تو ('+f.name+')'; state.studio.magicRevealed = state.studio.type.id==='mug-magic'; $('#dzFileName').textContent='✓ '+f.name; $('#previewBadge').textContent='طرح شخصی تو'; updatePreview(); toast('عکست آپلود شد؛ حالا سه‌بعدی ببینش!'); };
  r.readAsDataURL(f);
}
$('#clearDesignBtn').addEventListener('click',()=>{ state.studio.customSrc=null; state.studio.customName=''; state.studio.text=''; $('#overlayText').value=''; $('#dzFileName').textContent=''; fileInput.value=''; $('#previewBadge').textContent='طرح آماده چاپینو'; updatePreview(); toast('از اول شروع کردیم؛ یک طرح تازه انتخاب کن'); });

function useDesign(id, scroll){
  const d=designById(id);
  state.studio.customSrc=null; state.studio.customName='';
  if(d.inspire){
    const art = designById(d.artId) || DESIGNS[1];
    state.studio.design = art;
    const t = productTypeById(d.studioType); if(t) state.studio.type=t;
    state.studio.magicRevealed=false;
    $('#dzFileName').textContent=''; $('#previewBadge').textContent='نمونه منتخب: '+d.title;
    renderStudioPicker(); updatePreview(); closeModal();
    if(scroll) document.getElementById('studio').scrollIntoView({behavior:'smooth'});
    toast(`طرح نزدیک به این نمونه روی ${state.studio.type.name} قرار گرفت — می‌توانی با عکس خودت عوضش کنی`);
    return;
  }
  state.studio.design=d;
  const best = d.product==='apparel' ? productTypeById('tee') : PRODUCT_TYPES.find(p=>p.kind===d.product && (d.product==='mug'? p.id==='mug-white': p.id==='tote'));
  if(best) state.studio.type=best;
  state.studio.magicRevealed=false;
  $('#dzFileName').textContent=''; $('#previewBadge').textContent='طرح آماده چاپینو';
  renderStudioPicker(); updatePreview(); closeModal();
  if(scroll) document.getElementById('studio').scrollIntoView({behavior:'smooth'});
  toast(`طرح «${d.title}» در استودیو قرار گرفت؛ بچرخان و ببینش`);
}
$('#changeDesignBtn').addEventListener('click',()=>{ const printable = DESIGNS.filter(d=>!d.photo); const idx = printable.findIndex(d=>d.id===state.studio.design.id); useDesign(printable[(idx+1)%printable.length].id,false); });

/* confirm -> cart */
function confirmStudio(openCartAfter=true){
  const s=state.studio;
  const meta = s.type.kind==='apparel' ? `سایز ${s.size} • ${s.garmentColorName} • ${PLACEMENT_FA[s.placement]}` : '';
  addToCart({kind:'custom', productId:s.type.id, productName:s.type.name, designName:currentArtName(), art:currentArtSrc(), text:s.text, meta, price:s.type.price, qty:1}, false);
  toast(`«${s.type.name}» با طرح «${currentArtName()}» به سبد اضافه شد`);
  if(openCartAfter) openCart();
}
$('#confirmDesignBtn').addEventListener('click',()=>confirmStudio(true));
$('#studioForm').addEventListener('submit',e=>{e.preventDefault(); confirmStudio(true);});

/* ---------------- cart ---------------- */
function renderCart(){
  const items=state.cart;
  const count=items.reduce((a,c)=>a+c.qty,0), total=items.reduce((a,c)=>a+c.price*c.qty,0);
  $('#cartCount').textContent=faNum(count); $('#mobileCartCount').textContent=faNum(count);
  $('#cartEmpty').classList.toggle('hidden', items.length>0);
  $('#cartFoot').classList.toggle('hidden', items.length===0);
  $('#cartTotal').textContent=faPrice(total);
  $('#cartItems').innerHTML=items.map((it,i)=>`
    <div class="cart-item">
      <img src="${it.art}" alt="">
      <div><h4>${it.productName||it.name}</h4><small>${it.designName?('طرح: '+it.designName):'چاپ سفارشی'}${it.meta?(' — '+it.meta):''}${it.text?(' — «'+it.text+'»'):''}</small>
      <div class="qty"><button type="button" data-dec="${i}" aria-label="کم کردن">−</button><strong>${faNum(it.qty)}</strong><button type="button" data-inc="${i}" aria-label="زیاد کردن">+</button></div></div>
      <div><strong>${faPrice(it.price*it.qty)}</strong><br><button type="button" class="remove" data-remove="${i}">حذف</button></div>
    </div>`).join('');
  $$('#cartItems [data-inc]').forEach(b=>b.addEventListener('click',()=>{state.cart[+b.dataset.inc].qty++; renderCart();}));
  $$('#cartItems [data-dec]').forEach(b=>b.addEventListener('click',()=>{const it=state.cart[+b.dataset.dec]; it.qty--; if(it.qty<1) state.cart.splice(+b.dataset.dec,1); renderCart();}));
  $$('#cartItems [data-remove]').forEach(b=>b.addEventListener('click',()=>{state.cart.splice(+b.dataset.remove,1); renderCart(); toast('از سبد حذف شد');}));
}
function addToCart(item, notify=true){
  if(item.kind==='product'){
    const p=PRODUCTS.find(x=>x.id===item.productId); const d=designById(p.design);
    const found=state.cart.find(c=>c.kind==='product'&&c.productId===p.id);
    if(found){found.qty++;} else state.cart.push({kind:'product', productId:p.id, name:p.name, productName:p.name, art:p.photo || `assets/designs/${d.file}.svg`, price:p.price, qty:1});
    if(notify) toast(`«${p.name}» به سبد اضافه شد`);
  } else {
    state.cart.push(item);
  }
  renderCart();
}
function openCart(){ $('#cartDrawer').classList.add('open'); $('#cartDrawer').setAttribute('aria-hidden','false'); $('#overlay').hidden=false; }
function closeCart(){ $('#cartDrawer').classList.remove('open'); $('#cartDrawer').setAttribute('aria-hidden','true'); $('#overlay').hidden=true; }
$('#cartBtn').addEventListener('click',openCart);
$('#mobileCartBtn').addEventListener('click',openCart);
$('#closeCartBtn').addEventListener('click',closeCart);
$('#overlay').addEventListener('click',closeCart);
$('#emptyGoStudio').addEventListener('click',closeCart);
$('#checkoutBtn').addEventListener('click',()=>{
  closeCart();
  openModal(`<h3 id="modalTitle">ثبت سفارش</h3><p>در این دمو پرداخت واقعی انجام نمی‌شود؛ فرم را پر کن تا رسید نمایشی سفارشت را ببینی.</p>
  <form class="checkout-form" id="checkoutForm">
    <input required placeholder="نام و نام خانوادگی" autocomplete="name">
    <input required placeholder="شماره موبایل — مثل ۰۹۱۲…" inputmode="tel" autocomplete="tel">
    <textarea rows="2" placeholder="نشانی ارسال"></textarea>
    <button class="btn btn-amber btn-lg" type="submit">ثبت نهایی سفارش</button>
  </form>`);
  $('#checkoutForm').addEventListener('submit',e=>{ e.preventDefault();
    const total=state.cart.reduce((a,c)=>a+c.price*c.qty,0);
    openModal(`<div class="success-box"><span class="ok">✓</span><h3 id="modalTitle">سفارشت ثبت شد!</h3><p>کد سفارش نمایشی: <strong>CHP-${Math.floor(1000+Math.random()*9000)}</strong><br>مبلغ: <strong>${faPrice(total)}</strong><br>قبل از چاپ، پیش‌نمایش نهایی برای تأیید دوباره برایت ارسال می‌شود.</p><div class="modal-actions"><button class="btn btn-primary" onclick="document.getElementById('modalClose').click()">باشه، ممنون</button></div></div>`);
    state.cart=[]; renderCart();
  });
});

/* ---------------- modals ---------------- */
function openModal(html){ $('#modalContent').innerHTML=html; $('#modal').hidden=false; $('#modalClose').focus(); }
function closeModal(){ $('#modal').hidden=true; }
$('#modalClose').addEventListener('click',closeModal);
$('#modal').addEventListener('click',e=>{ if(e.target.id==='modal') closeModal(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeModal(); closeCart(); }});
function openDesignModal(id){
  const d=designById(id);
  openModal(`<div class="mock-scene ${d.photo?'has-photo':''}" ${d.photo?'':`style="${sceneBg(id)}"`}>${mockHTML(d,'med')}</div>
    <h3 id="modalTitle">${d.title}</h3>
    <p>دسته: ${d.cats.join('، ')} — مناسب برای ${d.product==='mug'?'ماگ':d.product==='apparel'?'پوشاک':'کیف'} — امتیاز ${faNum(d.rating)} از ۵ و ${faNum(d.uses)} بار انتخاب شده. این نمونه را می‌توانی در استودیو بسازی یا با عکس خودت شخصی‌سازی کنی.</p>
    <div class="tag-row">${d.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
    <div class="modal-actions"><button class="btn btn-amber" id="mUse">${d.photo?'ساخت شبیه این نمونه':'استفاده از این طرح در استودیو'}</button><button class="btn btn-soft" id="mClose2">بستن</button></div>`);
  $('#mUse').addEventListener('click',()=>useDesign(id,true));
  $('#mClose2').addEventListener('click',closeModal);
}
function openProductModal(id){
  const p=PRODUCTS.find(x=>x.id===id), d=designById(p.design);
  openModal(`${productSceneHTML(p,id)}
    <h3 id="modalTitle">${p.name}</h3>
    <p>${p.desc}</p>
    ${p.options?`<p class="tag-row"><span class="tag">${p.options}</span></p><p>برای انتخاب دقیق سایز، رنگ لباس و محل چاپ، از دکمه «با طرح دلخواه بساز» وارد استودیو شو؛ همان انتخاب‌ها در سبد ثبت می‌شوند.</p>`:''}
    <p><span class="stars">★★★★★</span> ${faNum(p.rating)} — ${faNum(p.reviews)} نظر خریدار</p>
    <div class="price-row"><span class="price">${faPrice(p.price)}</span>${p.old?`<span class="old-price">${faPrice(p.old)}</span>`:''}</div>
    <div class="modal-actions"><button class="btn btn-amber" id="mAdd">افزودن به سبد</button><button class="btn btn-primary" id="mStudio">با طرح دلخواه بساز</button></div>`);
  $('#mAdd').addEventListener('click',()=>{ addToCart({kind:'product',productId:id,qty:1}); closeModal(); openCart(); });
  $('#mStudio').addEventListener('click',()=>{ closeModal(); document.getElementById('studio').scrollIntoView({behavior:'smooth'}); });
}

/* ---------------- reviews ---------------- */
function starStr(r){ return '★'.repeat(r)+'☆'.repeat(5-r); }
function renderReviews(){
  const total=REVIEWS.length, avg=REVIEWS.reduce((a,r)=>a+r.rating,0)/total;
  $('#avgScore').textContent=faNum(avg.toFixed(1));
  $('#avgStars').textContent=starStr(Math.round(avg));
  $('#heroRating').textContent=faNum(avg.toFixed(1))+' از ۵';
  $('#reviewTotal').textContent=faNum(total);
  $('#ratingBars').innerHTML=[5,4,3,2,1].map(s=>{ const n=REVIEWS.filter(r=>r.rating===s).length; return `<div class="bar-row"><span>${faNum(s)} ستاره</span><span class="bar-track"><span class="bar-fill" style="width:${total?n/total*100:0}%"></span></span><span>${faNum(n)}</span></div>`;}).join('');
  $('#reviewGrid').innerHTML=REVIEWS.map((r,i)=>`
    <article class="review-card ${r.isNew?'new':''}"><div class="review-head"><span class="avatar">${r.name.trim()[0]||'؟'}</span><div><strong>${r.name}</strong><small>${r.product}</small></div><span class="stars" style="margin-inline-start:auto" aria-label="${faNum(r.rating)} از ۵">${starStr(r.rating)}</span></div><p>${r.text}</p></article>`).join('');
}
function renderStarInput(){
  $('#starInput').innerHTML=[1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="${state.reviewRating===n}" class="${n<=state.reviewRating?'on':''}" data-star="${n}" aria-label="${faNum(n)} ستاره">★</button>`).join('');
  $$('#starInput [data-star]').forEach(b=>b.addEventListener('click',()=>{state.reviewRating=+b.dataset.star; renderStarInput();}));
}
$('#reviewForm').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#revName').value.trim(), text=$('#revText').value.trim();
  if(!name||!text){ $('#reviewMsg').textContent='نام و متن نظر را کامل کن.'; return; }
  REVIEWS.unshift({name, product:$('#revProduct').value, rating:state.reviewRating, text, isNew:true});
  renderReviews();
  e.target.reset(); state.reviewRating=5; renderStarInput();
  $('#reviewMsg').textContent='✓ نظرت ثبت شد و همین بالا نمایش داده شد. ممنون!';
  toast('نظرت با موفقیت ثبت شد');
  document.getElementById('reviewGrid').scrollIntoView({behavior:'smooth', block:'center'});
});

/* ---------------- faq / nav / reveal / counters ---------------- */
$$('.acc-btn').forEach(btn=>btn.addEventListener('click',()=>{
  const item=btn.closest('.acc-item'), panel=item.querySelector('.acc-panel'), open=item.classList.contains('open');
  $$('.acc-item.open').forEach(o=>{o.classList.remove('open'); o.querySelector('.acc-panel').style.maxHeight=null; o.querySelector('.acc-btn').setAttribute('aria-expanded','false');});
  if(!open){ item.classList.add('open'); panel.style.maxHeight=panel.scrollHeight+'px'; btn.setAttribute('aria-expanded','true'); }
}));
const menuBtn=$('#menuBtn'), mobileNav=$('#mobileNav');
menuBtn.addEventListener('click',()=>{ const open=mobileNav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded',open); });
$$('#mobileNav a').forEach(a=>a.addEventListener('click',()=>mobileNav.classList.remove('open')));

const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return; const el=e.target, target=+el.dataset.counter, t0=performance.now();
  (function tick(t){ const p=Math.min(1,(t-t0)/1100); el.textContent=faNum(Math.round(target*(1-Math.pow(1-p,3)))); if(p<1) requestAnimationFrame(tick); })(t0);
  cio.unobserve(el);
}),{threshold:.6});
$$('[data-counter]').forEach(el=>cio.observe(el));

/* hero pointer parallax (desktop, subtle) */
const stageCard=document.querySelector('.stage-card');
if(matchMedia('(pointer:fine)').matches && stageCard){
  document.querySelector('.hero').addEventListener('pointermove',e=>{
    const x=(e.clientX/innerWidth-.5), y=(e.clientY/innerHeight-.5);
    stageCard.style.transform=`translate(${x*10}px,${y*8}px)`;
  });
}

/* init */
renderDesignChips(); renderDesigns();
renderProductChips(); renderProducts();
renderStudioPicker(); updatePreview();
renderReviews(); renderStarInput(); renderCart();
