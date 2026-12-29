// Demo only: forms are answered in the browser. Nothing is stored or sent.
(function(){
var B='/chatr-omid-demo/',fa=function(n){return String(n).replace(/\B(?=(\d{3})+$)/g,'٬').replace(/\d/g,function(d){return'۰۱۲۳۴۵۶۷۸۹'[d]})};
var lat=function(s){return(s||'').replace(/[۰-۹]/g,function(d){return'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/[٠-٩]/g,function(d){return'٠١٢٣٤٥٦٧٨٩'.indexOf(d)})};
var CA={any:'هرجا نیاز بیشتر است',edu:'آموزش',health:'درمان',food:'معیشت',clothes:'پوشاک',skill:'توانمندسازی'},N='<p class="co-test">نسخه نمایشی: چیزی ثبت یا ارسال نشد.</p>';
function box(f,h){var d=document.createElement('div');d.className='co-done';d.id='co-form';d.setAttribute('role','status');d.innerHTML=h;f.replaceWith(d);d.scrollIntoView({block:'center'});return d}
function names(c){return c.split(',').filter(function(x){return CA[x]}).map(function(x){return CA[x]}).join('، ')||CA.any}
function pay(f,a,c){var d=box(f.closest('.plans')||f,'<p class="co-test">درگاه آزمایشی، بدون جابه‌جایی پول</p><h2>'+fa(a)+' تومان</h2><p><button class="btn" type="button">پرداخت موفق</button> <button class="btn btn-line" type="button">انصراف</button></p>'),b=d.querySelectorAll('button');
b[0].onclick=function(){var t=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long',year:'numeric'}).format(new Date());d.className='co-done co-receipt';d.innerHTML='<h2>رسید حمایت</h2><p class="co-test">پرداخت آزمایشی است و پولی جابه‌جا نشده.</p><dl><dt>مبلغ</dt><dd>'+fa(a)+' تومان</dd><dt>محل هزینه</dt><dd>'+names(c)+'</dd><dt>تاریخ</dt><dd>'+t+'</dd><dt>کد حمایت</dt><dd dir="ltr">HM-SAMPLE22</dd></dl><button class="btn btn-line" type="button" onclick="print()">چاپ رسید</button>'};
b[1].onclick=function(){d.className='co-done co-bad';d.innerHTML='<h2>پرداخت کامل نشد</h2><p>مبلغی ثبت نشده است.</p><p><a class="btn" href="'+B+'donate/">تلاش دوباره</a></p>'}}
function amount(v){return parseInt(lat(v).replace(/\D/g,''),10)||0}
document.addEventListener('submit',function(e){
 var f=e.target,k=f.querySelector('[name=co_form]');if(!k)return;e.preventDefault();e.stopImmediatePropagation();
 var v=new FormData(f),g=function(n){return(v.getAll(n+'[]').join(',')||v.get(n)||'').trim()},m=function(p){return amount(g(p)==='other'?g(p+'_other'):g(p))},low=function(p,er){if(m(p)<10000)er[g(p)==='other'?p+'_other':p]='کمترین مبلغ ۱۰ هزار تومان است.';return er};k=k.value;
 if(k==='donate'){var a=m('co_amount'),c=g('co_cause');
  if(f.classList.contains('quick')){location.href=B+'donate/?pay='+a+'&cause='+c;return}
  var e1=low('co_amount',{});if(!c)e1.co_cause='دست‌کم یک نیاز را انتخاب کنید.';return Object.keys(e1).length?bad(f,e1):pay(f,a,c)}
 var need={'case':{co_relation:'مشخص کنید برای خانواده خودتان است یا فرد دیگر.',co_name:'نام خودتان را بنویسید.',co_mobile:'',co_province:'استان را انتخاب کنید.',co_city:'شهر یا روستا را بنویسید.',co_children:'تعداد کودکان را انتخاب کنید.',co_age:'گروه سنی را انتخاب کنید.',co_need:'نوع نیاز را انتخاب کنید.',co_note:'شرایط را در یک یا دو جمله توضیح دهید.',co_consent:'برای ثبت، تأیید این مورد لازم است.'},supporter:{co_role:'نوع همراهی را انتخاب کنید.',co_name:'نام خودتان را بنویسید.',co_mobile:'',co_province:'استان را انتخاب کنید.'},track:{co_code:'کد رهگیری را بنویسید.',co_mobile:''},monthly:{m_name:'نام و نام خانوادگی را بنویسید.',m_mobile:'',m_place:'محل سکونت را بنویسید.'},golden:{g_name:'نام و نام خانوادگی را بنویسید.',g_mobile:'',g_place:'محل سکونت را بنویسید.',g_needs:'دست‌کم یک حوزه را انتخاب کنید.',g_gender:'یکی را انتخاب کنید.',g_ages:'رده سنی را انتخاب کنید.',g_count:''}}[k],er=k==='monthly'?low('m_amount',{}):{};
 for(var n in need){if(n==='g_count'){var q1=amount(g(n));if(q1<1||q1>100)er[n]='تعداد را با عدد، بین ۱ تا ۱۰۰ بنویسید.'}else if(/_mobile$/.test(n)){if(!/^(\+?98|0098|0)?9\d{9}$/.test(lat(g(n)).replace(/[\s-]/g,'')))er[n]='شماره موبایل را مثل ۰۹۱۲۳۴۵۶۷۸۹ بنویسید.'}else if(!g(n))er[n]=need[n]}
 if(Object.keys(er).length)return bad(f,er);
 if(k==='monthly'||k==='golden')box(f.closest('.plans'),'<h2>از همراهی شما سپاسگزاریم</h2>'+N+'<p>در سایت اصلی، درخواست ثبت می‌شود و مددکار اجتماعی مؤسسه تماس می‌گیرد.</p><p class="co-code" dir="ltr">HT-SAMPLE22</p>');
 else if(k==='case')box(f,'<h2>معرفی ثبت شد</h2>'+N+'<p>این کد را نگه دارید. با همین کد و شماره موبایلتان وضعیت را می‌بینید.</p><p class="co-code" dir="ltr">CO-SAMPLE22</p><p><a class="btn" href="'+B+'track/">دیدن وضعیت</a></p>');
 else if(k==='supporter')box(f,'<h2>خوش آمدید</h2>'+N+'<p>در سایت اصلی، هر عضو افتخاری کد عضویت خودش را می‌گیرد.</p><p class="co-code" dir="ltr">YR-SAMPLE22</p>');
 else box(f,'<h2>در حال بررسی</h2>'+N+'<p>در سایت اصلی، وضعیت واقعی پرونده اینجا دیده می‌شود.</p>');
},true);
function bad(f,er){f.querySelectorAll('.co-err,.co-alert').forEach(function(x){x.remove()});f.querySelectorAll('[aria-invalid]').forEach(function(x){x.removeAttribute('aria-invalid')});
 f.insertAdjacentHTML('afterbegin','<p class="co-alert" role="alert">چند مورد کامل نیست. موارد مشخص‌شده را اصلاح کنید.</p>');
 for(var n in er){var i=f.querySelector('[name="'+n+'"],[name="'+n+'[]"]');if(i.type!=='radio'&&i.type!=='checkbox')i.setAttribute('aria-invalid','true');i.closest('.co-field').insertAdjacentHTML('beforeend','<span class="co-err">'+er[n]+'</span>')}
 f.scrollIntoView()}
var q=new URLSearchParams(location.search),f=document.querySelector('.body form.co-form');
if(f&&f.querySelector('[value=donate]')){var c=(q.get('cause')||'').split(',').filter(function(x){return CA[x]}),a=amount(q.get('pay')),w=c.length||a?'once':q.get('plan');
 if(c.length)f.querySelectorAll('[name="co_cause[]"]').forEach(function(r){r.checked=c.indexOf(r.value)>=0});
 var b=document.querySelector('[data-plan="'+(/^(once|monthly|golden)$/.test(w)?w:'none')+'"]');if(b&&b.getAttribute('aria-expanded')!=='true')b.click();
 if(a>=10000)pay(f,a,c.join(',')||'any')}
})();
