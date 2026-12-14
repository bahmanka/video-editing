/* پیکربندی سایت و نمونه‌کارها — فقط همین فایل را برای افزودن پروژه ویرایش کنید.
   فقط پروژه‌هایی که videoId دارند نمایش داده می‌شوند (کارت «به‌زودی» وجود ندارد).
   فیلدهای اختیاری: poster، category، year، duration، role، ratio ("16/9" یا "9/16")
   platform: "aparat" (پیش‌فرض) یا "youtube" — برای یوتیوب، videoId همان کد بعد از v= است. */
var SITE={
  email:"mailbox.bahman@gmail.com",
  wa:["98","936","692","8156"],   /* شماره مستقیم در HTML نیست */
  showreel:"",                    /* کد Showreel؛ تا خالی است دکمهٔ Hero اولین نمونه را پخش می‌کند */
  showreelPlatform:"aparat",      /* "aparat" یا "youtube" */
  available:true                  /* نمایش وضعیت «در دسترس برای پروژه‌های منتخب» */
};
var SAMPLES=[
  {id:"hamzist",platform:"aparat",videoId:"pbwi243",featured:true,
   title:{fa:"تیزر نمایشگاه همزیست",en:"Hamzist Exhibition Teaser"},
   category:{fa:"تیزر",en:"Teaser"}
   /* poster:"assets/images/project-hamzist.webp", year:"2026", duration:"00:47",
      role:{fa:"…",en:"…"}, description:{fa:"…",en:"…"} */}
  /* ,{id:"caravaggio",platform:"aparat",videoId:"کد آپارات",title:{fa:"کاراواجو: فراخوانی متی قدیس",en:"Caravaggio: The Calling of Saint Matthew"}} */
];
