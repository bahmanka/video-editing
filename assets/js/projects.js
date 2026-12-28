/* =====================================================
   B.K.A — THE EDIT ROOM
   Website configuration & project manager
   Version 2.0
   ===================================================== */

var SITE = {

  name: {
    fa: "بهمن کیانی آزاد",
    en: "Bahman Kiani Azad"
  },

  email: "mailbox.bahman@gmail.com",

  wa: ["98", "936", "692", "8156"],

  logo: "assets/images/logo.png",

  available: true,

  showreel: "",

  showreelPlatform: "aparat",

  showreelHash: "",

  home: "https://bahmanka.github.io/",

  artwork: "https://bahmanka.github.io/artwork/"

};


/* =====================================================
   PROJECTS

   برای اضافه کردن پروژه جدید، یک بخش دیگر مشابه
   پروژه همزیست به این آرایه اضافه کن.

   platform: aparat / youtube / vimeo
   ratio: 16/9 / 9/16 / 1/1 / 4/3
   featured: true / false
   published: true / false

   ویمئو: videoId عدد ویدیو است (مثلاً از لینک vimeo.com/123456789).
   اگر لینک ویدیو هش دارد (مثل vimeo.com/123456789/abcdef)
   مقدار vimeoHash را هم بگذار. برای ویمئو پوستر را دستی تنظیم کن.

   فقط پروژه‌های دارای videoId معتبر نمایش داده می‌شوند.
   ===================================================== */

var SAMPLES = [

  {

    id: "hamzist",

    published: true,

    featured: false,

    platform: "aparat",

    videoId: "pbwi243",

    title: {

      fa: "تیزر نمایشگاه همزیست",

      en: "Hamzist Exhibition Teaser"

    },

    category: {

      fa: "تیزر هنری",

      en: "Art Teaser"

    },

    type: "art",

    poster: "",

    ratio: "16/9",

    year: "",

    duration: "",

    client: {

      fa: "",

      en: ""

    },

    role: {

      fa: "",

      en: ""

    },

    description: {

      fa: "",

      en: ""

    }

  },

  {

    id: "aliof-tattoo",

    published: true,

    featured: false,

    platform: "vimeo",

    videoId: "1258275100",

    title: {

      fa: "تیزر Aliof.Tattoo",

      en: "Aliof Tattoo Teaser"

    },

    category: {

      fa: "تیزر تبلیغاتی",

      en: "Promo Teaser"

    },

    type: "commercial",

    poster: "assets/images/aliof-tattoo.webp",

    ratio: "9/16",

    year: "1405",

    duration: "00:25",

    client: {

      fa: "",

      en: ""

    },

    role: {

      fa: "",

      en: ""

    },

    description: {

      fa: "",

      en: ""

    }

  }

];