var I18N={
fa:{doc:"بهمن کیانی آزاد | تدوینگر و روایتگر تصویری",all:"/ همه مسیرها",
nav_work:"پروژه‌ها",nav_services:"خدمات",nav_about:"درباره",nav_contact:"تماس",
h1:"تدوین و روایت تصویری برای فیلم، هنر و محتوای برندها",
sub:"من بهمن کیانی آزاد هستم؛ تدوینگر و هنرمند تصویری. از تصویر، صدا و ریتم برای ساختن روایت‌هایی استفاده می‌کنم که دیده و به خاطر سپرده شوند.",
cta:"شروع همکاری",play_reel:"پخش Showreel",play_work:"مشاهده نمونه‌کار",play:"پخش",
status:"برای پروژه‌های منتخب در دسترس هستم",
work_h:"پروژه‌های منتخب",cta2_t:"پروژه‌ای در ذهن دارید؟",
services_h:"خدمات",s1:"تدوین فیلم و تیزر",s2:"محتوای ویدئویی برند و شبکه اجتماعی",s3:"اصلاح رنگ، طراحی ریتم و آماده‌سازی خروجی",
about_h:"درباره",about_p:"پیشینه من در نقاشی و پژوهش هنر، شیوه نگاهم به قاب، رنگ و ریتم را شکل داده است. در تدوین تلاش می‌کنم تصاویر فقط پشت سر هم قرار نگیرند؛ بلکه به یک روایت منسجم و قابل‌احساس تبدیل شوند.",
contact_h:"ایده‌ای دارید که باید به تصویر تبدیل شود؟",contact_p:"برای همکاری در پروژه‌های تدوین و تولید محتوای ویدئویی، خوشحال می‌شوم درباره ایده شما بیشتر بدانم.",
email:"ایمیل",whatsapp:"واتساپ",wa_v:"گفت‌وگو در واتساپ",mailsub:"همکاری در پروژه تدوین",art:"نقاشی‌ها",all2:"همه مسیرها (سایت اصلی)",footer:"© بهمن کیانی آزاد"},
en:{doc:"Bahman Kiani Azad | Video Editor & Visual Storyteller",all:"/ All paths",
nav_work:"Work",nav_services:"Services",nav_about:"About",nav_contact:"Contact",
h1:"Editing and visual storytelling for film, art and brands",
sub:"I'm Bahman Kiani Azad, a video editor and visual artist. I use image, sound and rhythm to build stories that are seen and remembered.",
cta:"Start a project",play_reel:"Play showreel",play_work:"Watch featured work",play:"Play",
status:"Available for selected projects",
work_h:"Selected Work",cta2_t:"Have a project in mind?",
services_h:"Services",s1:"Film and teaser editing",s2:"Brand and social video content",s3:"Colour correction, rhythm design and delivery",
about_h:"About",about_p:"My background in painting and art research shapes how I see frame, colour and rhythm. In editing, I try to turn images into a coherent, felt narrative rather than a simple sequence.",
contact_h:"Got an idea that needs to become image?",contact_p:"For video editing and video content projects, I'd be glad to hear more about your idea.",
email:"Email",whatsapp:"WhatsApp",wa_v:"Chat on WhatsApp",mailsub:"Video editing project",art:"Paintings",all2:"All paths (main site)",footer:"© Bahman Kiani Azad"}
};
var lang="fa",html=document.documentElement,body=document.body;
var gallery=document.getElementById("gallery"),lb=document.getElementById("lb"),frame=document.getElementById("frame"),lastBtn=null;
var LIVE=SAMPLES.filter(function(s){return s.videoId});

function pick(o){return o?(o[lang]||""):""}
function renderGallery(){
  var t=I18N[lang];gallery.innerHTML="";
  LIVE.forEach(function(s,i){
    var el=document.createElement("button");el.type="button";el.className="card";el.dataset.i=i;
    el.setAttribute("aria-label",t.play+": "+pick(s.title));
    var th=document.createElement("div");th.className="thumb";
    if(s.poster){var im=document.createElement("img");im.src=s.poster;im.alt="";im.loading="lazy";im.width=1280;im.height=720;th.appendChild(im)}
    var n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");th.appendChild(n);
    th.insertAdjacentHTML("beforeend",'<span class="play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l16 9-16 9z"/></svg></span>');
    el.appendChild(th);
    var h=document.createElement("h3");h.textContent=pick(s.title);el.appendChild(h);
    var m=[pick(s.category),s.year,s.duration].filter(Boolean).join(" · ");
    if(m){var p=document.createElement("p");p.className="meta";p.textContent=m;el.appendChild(p)}
    if(s.role){var r=document.createElement("p");r.className="meta";r.textContent=pick(s.role);el.appendChild(r)}
    if(s.description){var d=document.createElement("p");d.className="meta";d.textContent=pick(s.description);el.appendChild(d)}
    gallery.appendChild(el);
  });
}
function setLang(l){
  lang=l;html.lang=l;html.dir=l==="fa"?"rtl":"ltr";document.title=I18N[l].doc;
  document.querySelectorAll("[data-i18n]").forEach(function(n){n.textContent=I18N[l][n.dataset.i18n]});
  document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.lang===l)});
  try{localStorage.setItem("lang",l)}catch(e){}
  var t=I18N[l];
  document.getElementById("mail").href="mailto:"+SITE.email+"?subject="+encodeURIComponent(t.mailsub);
  document.getElementById("mailV").textContent=SITE.email;
  document.getElementById("wa").href="https://wa.me/"+SITE.wa.join("");
  document.getElementById("playMainT").textContent=SITE.showreel?t.play_reel:t.play_work;
  document.getElementById("playMain").hidden=!(SITE.showreel||LIVE.length);
  document.getElementById("status").hidden=!SITE.available;
  renderGallery();
}
document.querySelector(".lang").addEventListener("click",function(e){var b=e.target.closest("button");if(b)setLang(b.dataset.lang)});
(function(){var q=new URLSearchParams(location.search).get("lang"),s=null;try{s=localStorage.getItem("lang")}catch(e){}setLang((q||s)==="en"?"en":"fa")})();

/* Lightbox */
function openVideo(id,ratio,title,trigger,platform){
  lastBtn=trigger;var r=(ratio||"16/9").split("/"),num=r[0]/(r[1]||1);
  frame.style.aspectRatio=r[0]+"/"+(r[1]||1);frame.style.width="min(94vw,"+(78*num).toFixed(2)+"vh)";
  var f=document.createElement("iframe");
  f.src=platform==="youtube"?"https://www.youtube-nocookie.com/embed/"+encodeURIComponent(id)+"?autoplay=1&rel=0":platform==="vimeo"?"https://player.vimeo.com/video/"+encodeURIComponent(id)+"?autoplay=1&dnt=1":"https://www.aparat.com/video/video/embed/videohash/"+encodeURIComponent(id)+"/vt/frame";
  f.title=title||"Video";f.allowFullscreen=true;f.setAttribute("allow","fullscreen; autoplay; encrypted-media; picture-in-picture");
  frame.appendChild(f);body.classList.add("is-modal-open");lb.showModal();
}
gallery.addEventListener("click",function(e){
  var b=e.target.closest("button.card");if(!b)return;var s=LIVE[b.dataset.i];
  openVideo(s.videoId,s.ratio,pick(s.title),b,s.platform);
});
document.getElementById("playMain").addEventListener("click",function(e){
  var s=LIVE[0];
  if(SITE.showreel)openVideo(SITE.showreel,"16/9","Showreel",e.currentTarget,SITE.showreelPlatform);
  else if(s)openVideo(s.videoId,s.ratio,pick(s.title),e.currentTarget,s.platform);
});
function closeLb(){if(lb.open)lb.close()}
lb.addEventListener("close",function(){
  var f=frame.querySelector("iframe");if(f)f.remove();
  body.classList.remove("is-modal-open");if(lastBtn)lastBtn.focus();
});
document.getElementById("closeLb").addEventListener("click",closeLb);
lb.addEventListener("click",function(e){if(e.target===lb)closeLb()});

/* Hero: تایم‌کد + Playhead */
(function(){
  var hero=document.getElementById("hero"),tc=document.getElementById("tc");
  function pad(n){return String(n).padStart(2,"0")}
  function show(f){var t=Math.floor(f*8*60*24);tc.textContent="00:"+pad(Math.floor(t/1440))+":"+pad(Math.floor(t/24)%60)+":"+pad(t%24)}
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){hero.classList.add("settled");return}
  var start=performance.now()+300,dur=900,done=false;
  function tick(t){if(done)return;var p=Math.min(Math.max((t-start)/dur,0),1),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;show(e*.25);if(p<1)requestAnimationFrame(tick)}
  requestAnimationFrame(tick);
  setTimeout(function(){done=true;hero.classList.add("settled");
    hero.addEventListener("pointermove",function(e){
      var r=hero.getBoundingClientRect(),pos=Math.min(Math.max((e.clientX-r.left)/r.width,0),1),f=html.dir==="rtl"?1-pos:pos;
      hero.style.setProperty("--ph",(f*100)+"%");show(f*.5)})},1300);
})();
