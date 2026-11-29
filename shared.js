/* بلوم بوكس — إعدادات وبيانات مشتركة بين الموقع وصفحة الطلبات */

/* ضع هنا رابط Apps Script بعد النشر (Web app URL) بين علامتي التنصيص */
const API_URL = 'https://script.google.com/macros/s/AKfycbx84dKs1SBwP0hrTmoY6dehOA9Qcq2OvhWXIAAnD2du0TRcWqhNsp9Ygpl9gGeoQDH6/exec';

const WA = '966547727425', COVER = 90, SITE = 'https://bloombox-sa.github.io/';
const SIZES = {
  box: [{k:'A4',t:'بوكس لألبوم مقاس A4+A6 (30×45)',p:370},{k:'A3',t:'بوكس لألبوم مقاس A3+A6 (30×60)',p:440},{k:'A5',t:'بوكس لألبوم مقاس A5+A6 (21×30)',p:270},{k:'MID',t:'بوكس لألبوم وسط (26×38)',p:290},{k:'PANO',t:'بوكس لألبوم بانوراما (30×80)',p:460}],
  wood: [{k:'A4',t:'بوكس لألبوم مقاس A4+A6 (30×45)',p:390},{k:'A5',t:'بوكس لألبوم مقاس A5+A6 (21×30)',p:290},{k:'MID',t:'بوكس لألبوم وسط (26×38)',p:310}]
};
const TYPE = {box:'بوكس صندوق', wood:'بوكس خشب'};
const SOLD = ['drawer-9'];
const STATUSES = ['جديد','مؤكد','قيد التصنيع','جاهز','تم الشحن','ملغي'];
const NAME_METHODS = ['بدون أسماء','بصمة ذهبي','بصمة فضي','بصمة أسود','أسماء خشبية','قطعة معدنية ذهبي','قطعة معدنية فضي','قطعة خشبية'];
const CATS = [
 {id:'drawer',t:'صناديق بدرج',d:'طابقان: الألبوم في الأعلى، والألبوم الصغير والفلاش في الدرج.',type:'box',items:['وردي بدرج','موف بدرج وقفل','أبيض بدرج وأسماء خشبية','أزرق بدرج وأسماء خشبية','أبيض بدرج وقطعة معدنية','كريمي بغطاء أكريليك ودرج','كريمي بدرج ومقبض جلد','أزرق بدرج ومقبض جلد','مشجّر بدرج ومقبض جلد']},
 {id:'lid',t:'صناديق بغطاء',d:'كتان وقماش بغطاء علوي، بقطعة أسماء أو حفر.',type:'box',items:['بيج بقطعة قماش','رمادي بأسماء معدنية فضي','كحلي بقطعة خشبية','بيج بقطعة جلد','كريمي بأسماء خشبية']},
 {id:'slide',t:'صناديق منزلقة',d:'غلاف خارجي ودرج داخلي ينسحب بشريطة.',type:'box',items:['رمادي بداخل بنفسجي','كريمي بداخل جلد بني']},
 {id:'leather',t:'جلد ومخمل',d:'تشطيب فاخر بخياطة ظاهرة وقطعة أسماء.',type:'box',items:['رمادي بأسماء معدنية','رمادي ماسي بقطعة ذهبية','أسود ماسي بقطعة ذهبية','بيج ماسي بقطعة ذهبية','ذهبي ماسي','رمادي بقطعة خشبية','بني بقطعة خشبية','مخمل رمادي بقطعة قماش']},
 {id:'wood',t:'خشب وزجاج',d:'إطار خشب طبيعي بغطاء زجاجي يُظهر الألبوم.',type:'wood',items:['خشب وزجاج مفتوح','خشب وزجاج مغلق']}
];
const ALL = [];
CATS.forEach(c => c.items.forEach((n, i) => ALL.push({id:c.id+'-'+(i+1), img:c.id+'-'+(i+1)+'.jpg', name:(c.id==='wood'?'':c.t+' — ')+n, type:c.type, cat:c.id})));

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => (Number(n)||0).toLocaleString('en-US') + ' ريال';
const waPhone = p => { let d = String(p||'').replace(/\D/g,''); if (d.startsWith('00')) d = d.slice(2); if (d.startsWith('05')) d = '966' + d.slice(1); else if (d.startsWith('5') && d.length === 9) d = '966' + d; return d; };
const imgSrc = s => !s ? 'logo.png' : (/^(https?:|data:)/.test(s) ? s : s);

async function api(action, data) {
  if (!API_URL) throw new Error('noapi');
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 25000);
  try {
    const r = await fetch(API_URL, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(Object.assign({action}, data||{})), signal:ctrl.signal});
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || 'خطأ');
    return j;
  } finally { clearTimeout(t); }
}
