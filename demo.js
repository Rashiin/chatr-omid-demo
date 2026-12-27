// Demo only: forms are answered in the browser. Nothing is stored or sent.
(function(){
var B='/chatr-omid-demo/',fa=function(n){return String(n).replace(/\B(?=(\d{3})+$)/g,'٬').replace(/\d/g,function(d){return'۰۱۲۳۴۵۶۷۸۹'[d]})};
var lat=function(s){return(s||'').replace(/[۰-۹]/g,function(d){return'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/[٠-٩]/g,function(d){return'٠١٢٣٤٥٦٧٨٩'.indexOf(d)})};
var CA={any:'هرجا نیاز بیشتر است',edu:'آموزش',health:'درمان',food:'معیشت',clothes:'پوشاک'},N='<p class="co-test">نسخهٔ نمایشی: چیزی ثبت یا ارسال نشد.</p>';
function box(f,h){var d=document.createElement('div');d.className='co-done';d.id='co-form';d.setAttribute('role','status');d.innerHTML=h;f.replaceWith(d);d.scrollIntoView({block:'center'});return d}
function pay(f,a,c){var d=box(f,'<p class="co-test">درگاه آزمایشی، بدون جابه‌جایی پول</p><h2>'+fa(a)+' تومان</h2><p><button class="btn" type="button">پرداخت موفق</button> <button class="btn btn-line" type="button">انصراف</button></p>'),b=d.querySelectorAll('button');
b[0].onclick=function(){var t=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long',year:'numeric'}).format(new Date());d.className='co-done co-receipt';d.innerHTML='<h2>رسید حمایت</h2><p class="co-test">پرداخت آزمایشی است و پولی جابه‌جا نشده.</p><dl><dt>مبلغ</dt><dd>'+fa(a)+' تومان</dd><dt>محل هزینه</dt><dd>'+CA[c]+'</dd><dt>تاریخ</dt><dd>'+t+'</dd><dt>کد حمایت</dt><dd dir="ltr">HM-SAMPLE22</dd></dl><button class="btn btn-line" type="button" onclick="print()">چاپ رسید</button>'};
b[1].onclick=function(){d.className='co-done co-bad';d.innerHTML='<h2>پرداخت کامل نشد</h2><p>مبلغی ثبت نشده است.</p><p><a class="btn" href="'+B+'donate/">تلاش دوباره</a></p>'}}
function amount(v){return parseInt(lat(v).replace(/\D/g,''),10)||0}
document.addEventListener('submit',function(e){
 var f=e.target,k=f.querySelector('[name=co_form]');if(!k)return;e.preventDefault();e.stopImmediatePropagation();
 var v=new FormData(f),g=function(n){return(v.get(n)||'').trim()};k=k.value;
 if(k==='donate'){var a=amount(g('co_amount_other'))||amount(g('co_amount')),c=CA[g('co_cause')]?g('co_cause'):'any';
  if(f.classList.contains('quick')){location.href=B+'donate/?pay='+a+'&cause='+c;return}
  if(a<10000||a>1e8)return bad(f,{co_amount_other:'مبلغ باید بین ۱۰ هزار تا ۱۰۰ میلیون تومان باشد.'});return pay(f,a,c)}
 var need={'case':{co_relation:'مشخص کنید برای خانوادهٔ خودتان است یا فرد دیگر.',co_name:'نام خودتان را بنویسید.',co_mobile:'',co_province:'استان را انتخاب کنید.',co_city:'شهر یا روستا را بنویسید.',co_children:'تعداد کودکان را انتخاب کنید.',co_age:'گروه سنی را انتخاب کنید.',co_need:'نوع نیاز را انتخاب کنید.',co_note:'شرایط را در یک یا دو جمله توضیح دهید.',co_consent:'برای ثبت، تأیید این مورد لازم است.'},supporter:{co_role:'نوع همراهی را انتخاب کنید.',co_name:'نام خودتان را بنویسید.',co_mobile:'',co_province:'استان را انتخاب کنید.'},track:{co_code:'کد رهگیری را بنویسید.',co_mobile:''}}[k],er={};
 for(var n in need){if(n==='co_mobile'){if(!/^(\+?98|0098|0)?9\d{9}$/.test(lat(g(n)).replace(/[\s-]/g,'')))er[n]='شمارهٔ موبایل را مثل ۰۹۱۲۳۴۵۶۷۸۹ بنویسید.'}else if(!g(n))er[n]=need[n]}
 if(Object.keys(er).length)return bad(f,er);
 if(k==='case')box(f,'<h2>معرفی ثبت شد</h2>'+N+'<p>این کد را نگه دارید. با همین کد و شمارهٔ موبایلتان وضعیت را می‌بینید.</p><p class="co-code" dir="ltr">CO-SAMPLE22</p><p><a class="btn" href="'+B+'track/">دیدن وضعیت</a></p>');
 else if(k==='supporter')box(f,'<h2>خوش آمدید</h2>'+N+'<p>در سایت اصلی، هر عضو افتخاری کد عضویت خودش را می‌گیرد.</p><p class="co-code" dir="ltr">YR-SAMPLE22</p>');
 else box(f,'<h2>در حال بررسی</h2>'+N+'<p>در سایت اصلی، وضعیت واقعی پرونده اینجا دیده می‌شود.</p>');
},true);
function bad(f,er){f.querySelectorAll('.co-err,.co-alert').forEach(function(x){x.remove()});f.querySelectorAll('[aria-invalid]').forEach(function(x){x.removeAttribute('aria-invalid')});
 f.insertAdjacentHTML('afterbegin','<p class="co-alert" role="alert">چند مورد کامل نیست. موارد مشخص‌شده را اصلاح کنید.</p>');
 for(var n in er){var i=f.querySelector('[name='+n+']');if(i.type!=='radio'&&i.type!=='checkbox')i.setAttribute('aria-invalid','true');i.closest('.co-field').insertAdjacentHTML('beforeend','<span class="co-err">'+er[n]+'</span>')}
 f.scrollIntoView()}
var q=new URLSearchParams(location.search),f=document.querySelector('.body form.co-form');
if(f&&f.querySelector('[value=donate]')){var c=q.get('cause');if(CA[c]){var r=f.querySelector('[name=co_cause][value='+c+']');if(r)r.checked=true}
 var a=amount(q.get('pay'));if(a>=10000&&a<=1e8)pay(f,a,CA[c]?c:'any')}
})();
