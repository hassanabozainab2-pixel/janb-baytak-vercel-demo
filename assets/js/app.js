(function(){
"use strict";
const D=window.DEMO_DATA, app=document.getElementById("app"), toast=document.getElementById("toast");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const img=n=>"assets/img/"+n;
function notify(msg){toast.textContent=msg;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),3200);}
document.addEventListener("click",e=>{const b=e.target.closest("[data-disabled]");if(b){e.preventDefault();notify("الإجراء ده معطّل في نسخة العرض التجريبية.");}});
const badge='<span class="badge">تجريبي</span>';
const card=(x,extra="")=>`<article class="card"><img loading="lazy" src="${img(x.img)}" alt=""><div class="card-body">${badge}<h3>${esc(x.name||x.title)}</h3><p>${esc(x.desc||x.shop||x.spec||x.cat||"")}</p>${extra}</div></article>`;
const shopCard=s=>`<article class="card"><a href="#/shop/${s.id}"><img loading="lazy" src="${img(s.img)}" alt=""></a><div class="card-body">${badge}<h3><a href="#/shop/${s.id}">${esc(s.name)}</a></h3><p>${esc(s.cat)} • ${esc(s.area)} • ★ ${esc(s.rating)}</p><p>${esc(s.desc)}</p><div class="row"><a class="btn small gold" href="#/shop/${s.id}">عرض المحل</a><button class="btn small ghost" data-disabled>اتصال — معطّل في الديمو</button></div></div></article>`;
const productCard=p=>card(p,`<p class="price">${esc(p.price)}</p><button class="btn small ghost" data-disabled>إضافة للسلة — معطّلة في الديمو</button>`);
const section=(title,sub,body,link)=>`<section class="section"><div class="section-head"><div><h2>${title}</h2><p>${sub}</p></div>${link?`<a class="btn ghost" href="${link}">عرض الكل</a>`:""}</div>${body}</section>`;
const grid=items=>`<div class="grid">${items.join("")}</div>`;
function home(){
  return `<section class="hero">
    <div class="hero-copy">${badge}<h1>كل اللي تحتاجه... <span>جنب بيتك</span> في ${esc(D.city)}</h1>
    <p>محلات ومنتجات وخدمات وعروض وأطباء قريبين منك. دي نسخة عرض ببيانات تجريبية للتصفح فقط.</p>
    <form class="search" id="search-form"><input id="search-input" type="search" placeholder="دور على محل أو منتج أو خدمة..." aria-label="بحث"><button class="btn gold" type="submit">ابحث</button></form>
    <div class="stats"><span><strong>${D.shops.length}</strong> محلات تجريبية</span><span><strong>${D.products.length}</strong> منتجات</span><span><strong>${D.offers.length}</strong> عروض</span><span><strong>${D.doctors.length}</strong> أطباء</span></div></div>
    <div class="hero-media"><img class="hero-main" src="${img("hero-ref-shops.webp")}" alt="محلات محلية"><img src="${img("hero-ref-street.webp")}" alt="شارع محلي"><img src="${img("hero-ref-grocery.webp")}" alt="منتجات بقالة"></div>
  </section>
  <section class="quick">
    <a class="quick-card" href="#/dorli"><strong>دورلي عليها</strong><span>اطلب حاجة والمحلات ترد عليك</span></a>
    <a class="quick-card" href="#/community"><strong>المجتمع</strong><span>كلام أهل المدينة وتجاربهم</span></a>
    <button class="quick-card" data-disabled><strong>صفحتنا على فيسبوك</strong><span>رابط خارجي معطّل في الديمو</span></button>
  </section>
  ${section("أقسام المدينة","اختار قسم وتصفح أمثلة تجريبية",grid(D.categories.map(c=>`<a class="card cat" href="#/shops"><img loading="lazy" src="${img(c[1])}" alt=""><div class="card-body"><h3>${esc(c[0])}</h3></div></a>`)))}
  ${section("محلات مميزة","أعلى المحلات التجريبية تقييمًا",grid(D.shops.slice(0,4).map(shopCard)),"#/shops")}
  ${section("عروض وإعلانات مميزة","عروض تجريبية للعرض فقط",grid(D.offers.map(o=>card(o,`<p class="price">${esc(o.price)}</p>`))),"#/offers")}
  ${section("أحدث المنتجات","منتجات تجريبية من محلات المدينة",grid(D.products.slice(0,4).map(productCard)),"#/products")}
  ${section("خدمات وأطباء","خدمات يومية وعيادات قريبة",grid(D.services.slice(0,2).map(s=>card(s,`<p class="price">${esc(s.price)}</p>`)).concat(D.doctors.slice(0,2).map(d=>card(d,`<p>${esc(d.area)}</p>`)))))}
  <section class="cta"><h2>عندك محل؟</h2><p>في النسخة الكاملة صاحب المحل يدير منتجاته وعروضه وكاشيره ومساعده الذكي. في الديمو التسجيل معطّل.</p><button class="btn gold" data-disabled>ضيف محلك — معطّل في الديمو</button></section>`;
}
function listPage(title,sub,items,renderer){
  return `<section class="page-head"><h1>${title}</h1><p>${sub}</p><input class="filter" type="search" placeholder="فلتر بالاسم..." aria-label="فلترة"></section><section class="section">${grid(items.map(renderer))}<p class="empty" hidden>مفيش نتائج مطابقة في البيانات التجريبية.</p></section>`;
}
function shopPage(id){
  const s=D.shops.find(x=>x.id===Number(id))||D.shops[0];
  const items=D.products.filter(p=>s.name.startsWith(p.shop)).concat(D.products.slice(0,2));
  return `<section class="shop-hero"><img src="${img(s.img)}" alt=""><div>${badge}<h1>${esc(s.name)}</h1><p>${esc(s.cat)} • ${esc(s.area)} • ★ ${esc(s.rating)}</p><p>${esc(s.desc)}</p><div class="row"><button class="btn gold" data-disabled>اتصال — معطّل في الديمو</button><button class="btn ghost" data-disabled>واتساب — معطّل في الديمو</button><button class="btn ghost" data-disabled>المفضلة — معطّلة في الديمو</button></div></div></section>
  ${section("منتجات المحل","أمثلة تجريبية",grid(items.slice(0,4).map(productCard)))}
  <p><a href="#/shops">← رجوع للمحلات</a></p>`;
}
function community(){
  return `<section class="page-head"><h1>مجتمع ${esc(D.city)}</h1><p>منشورات تجريبية للعرض فقط. النشر والتعليق والإعجاب معطّلة في الديمو.</p><button class="btn gold" data-disabled>اكتب منشور — معطّل في الديمو</button></section>
  <section class="feed">${D.posts.map(p=>`<article class="post"><div class="post-head"><span class="avatar">${esc(p.name[0])}</span><div><strong>${esc(p.name)} ${p.badge?'<span class="verified" title="صاحب نشاط موثق">✓</span>':""}</strong><small>${esc(p.time)} • ${esc(D.city)}</small></div>${badge}</div><p>${esc(p.text)}</p><div class="row muted"><span>♥ ${p.likes}</span><span>💬 ${p.comments}</span><button class="linkbtn" data-disabled>إعجاب — معطّل</button><button class="linkbtn" data-disabled>تعليق — معطّل</button></div></article>`).join("")}</section>`;
}
function dorli(){
  return `<section class="page-head"><h1>دورلي عليها</h1><p>في النسخة الكاملة الطلب يوصل لمحلات القسم بعد موافقة صاحب الطلب على مشاركة رقم واتساب. هنا أمثلة تجريبية والإرسال معطّل.</p></section>
  <section class="section">${grid(D.requests.map(r=>card({...r,name:r.title,img:"cat-grocery.jpg",desc:r.cat+" • "+r.area})))}
  <form class="panel" id="dorli-form"><h2>طلب جديد (عرض فقط)</h2><label>بدور على إيه؟<input required placeholder="مثال: كرسي مكتب"></label><label>القسم<select><option>أثاث ومفروشات</option><option>موبايلات وإلكترونيات</option><option>حلويات ومخابز</option></select></label><label class="check"><input type="checkbox" id="consent"> أوافق إن رقم الواتساب يوصل لصاحب النشاط اللي هيتواصل معايا</label><button class="btn gold" id="publish" disabled>انشر الطلب — معطّل في الديمو</button></form></section>`;
}
function preview(){
  const panels=[["إدارة المحل","منتجات وعروض وإحصائيات ومساعد ذكي لصاحب المحل فقط.","shop-supermarket.jpg"],["الكاشير والمخزون","فواتير وباركود ومخزون ومرتجعات لكل محل.","shop-electronics.jpg"],["إدارة المنصة","مراجعة المحلات والإعلانات والمدن والبلاغات.","shop-wholesale.jpg"],["مكتبة الصور","صور مقترحة مصنفة عند إضافة منتج أو خدمة أو عرض.","cat-grocery.jpg"]];
  return `<section class="page-head"><h1>معاينة الإدارة والكاشير</h1><p>دي معاينة شكل فقط ببيانات تجريبية. الدخول والتعديل والحفظ معطّلة في الديمو.</p></section>
  <section class="section">${grid(panels.map(p=>card({name:p[0],desc:p[1],img:p[2]},'<button class="btn small ghost" data-disabled>فتح — معطّل في الديمو</button>')))}</section>`;
}
function render(){
  const route=(location.hash.replace(/^#\/?/,"")||"").split("/");
  let html;
  if(route[0]==="shops") html=listPage("محلات "+D.city,"محلات تجريبية للتصفح فقط",D.shops,shopCard);
  else if(route[0]==="shop") html=shopPage(route[1]);
  else if(route[0]==="products") html=listPage("المنتجات","منتجات تجريبية بأسعار توضيحية",D.products,productCard);
  else if(route[0]==="offers") html=listPage("العروض","عروض وإعلانات تجريبية",D.offers,o=>card(o,`<p class="price">${esc(o.price)}</p>`));
  else if(route[0]==="services") html=listPage("الخدمات","خدمات تجريبية قريبة منك",D.services,s=>card(s,`<p class="price">${esc(s.price)}</p>`));
  else if(route[0]==="doctors") html=listPage("الأطباء والعيادات","بيانات أطباء تجريبية",D.doctors,d=>card(d,`<p>${esc(d.area)}</p><button class="btn small ghost" data-disabled>حجز — معطّل في الديمو</button>`));
  else if(route[0]==="community") html=community();
  else if(route[0]==="dorli") html=dorli();
  else if(route[0]==="preview") html=preview();
  else html=home();
  app.innerHTML=html; window.scrollTo(0,0);
  const form=document.getElementById("search-form");
  if(form) form.addEventListener("submit",e=>{e.preventDefault();const q=document.getElementById("search-input").value.trim();location.hash="#/shops";setTimeout(()=>{const f=document.querySelector(".filter");if(f){f.value=q;f.dispatchEvent(new Event("input"));}},50);});
  const filter=document.querySelector(".filter");
  if(filter) filter.addEventListener("input",()=>{const q=filter.value.trim();let visible=0;document.querySelectorAll(".grid .card").forEach(c=>{const show=!q||c.textContent.includes(q);c.hidden=!show;if(show)visible++;});const empty=document.querySelector(".empty");if(empty)empty.hidden=visible!==0;});
  const consent=document.getElementById("consent"), publish=document.getElementById("publish");
  if(consent&&publish){consent.addEventListener("change",()=>{publish.disabled=!consent.checked;});publish.addEventListener("click",e=>{e.preventDefault();notify("نشر الطلب معطّل في نسخة العرض التجريبية.");});}
}
window.addEventListener("hashchange",render);render();
})();
