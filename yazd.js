// The six photographs, including the cropped panorama, are shared under
// https://creativecommons.org/licenses/by-sa/4.0/ by the photographers credited below.
// The bracketed words in the Background paragraphs link to these pages.
const yazdLinks = {
  windcatchers: "https://en.wikipedia.org/wiki/Windcatcher",
  mosques: "https://en.wikipedia.org/wiki/Jameh_Mosque_of_Yazd",
  temples: "https://en.wikipedia.org/wiki/Yazd_Atash_Behram",
  qanats: "https://en.wikipedia.org/wiki/Qanat",
  pastries: "https://en.wikipedia.org/wiki/Yazdi_cake",
  "بادگیرهایی": "https://fa.wikipedia.org/wiki/بادگیر",
  "مسجدها": "https://fa.wikipedia.org/wiki/مسجد_جامع_یزد",
  "معابد": "https://fa.wikipedia.org/wiki/آتشکده_یزد",
  "قنات‌ها": "https://fa.wikipedia.org/wiki/قنات",
  "شیرینی‌های یزد": "https://fa.wikipedia.org/wiki/کیک_یزدی"
};

const photoLabels = {
  en: { heading: "Photo credits", credit: "Show credit for photo", back: "Return to photo" },
  fa: { heading: "مشخصات عکس‌ها", credit: "نمایش مشخصات عکس", back: "بازگشت به عکس" }
};

// Each group follows its corresponding paragraph. The order also sets the footnote numbers.
const yazdGalleries = [
  [
    {
      photo: "assets/yazd/windtower.jpg", width: 960, height: 1440,
      source: "https://commons.wikimedia.org/wiki/File:Alexander%27s_Prison,_Yazd_-_Windtower.jpg",
      author: "Bernard Gagnon",
      en: { title: "Windcatcher at Alexander’s Prison", alt: "The windcatcher at Alexander’s Prison in Yazd, seen from below" },
      fa: { title: "بادگیر زندان اسکندر یزد", alt: "بادگیر زندان اسکندر یزد از پایین" }
    },
    {
      photo: "assets/yazd/aghazadeh-mansion.jpg", width: 960, height: 530,
      source: "https://commons.wikimedia.org/wiki/File:Wiki_Loves_Monuments_2020_Iran_Khane_Aghazade_%283%29.jpg",
      author: "R.shahi24",
      en: { title: "Aghazadeh Mansion, Abarkuh", alt: "The two-tiered windcatcher of Aghazadeh Mansion rises above the courtyard arches in Abarkuh, Yazd Province." },
      fa: { title: "خانهٔ آقازاده، ابرکوه", alt: "بادگیر دوطبقهٔ خانهٔ آقازاده بر فراز طاق‌های حیاط در ابرکوه، استان یزد" }
    },
    {
      photo: "assets/yazd/shesh-badgir.jpg", width: 960, height: 720,
      source: "https://commons.wikimedia.org/wiki/File:Yazd-mohsen-salari_%2813%29.jpg",
      author: "M.salari45",
      en: { title: "Shesh Badgir reservoir", alt: "Low sunlight falls on five of the six windcatchers of the Shesh Badgir water reservoir in Yazd." },
      fa: { title: "آب‌انبار شش‌بادگیر یزد", alt: "پنج بادگیر از شش بادگیر آب‌انبار شش‌بادگیر یزد در نور مایل آفتاب" }
    },
    {
      photo: "assets/yazd/pavilion.jpg", width: 1280, height: 880,
      source: "https://commons.wikimedia.org/wiki/File:Dolat_Abad_Garden_-_Pavilion_01.jpg",
      author: "Bernard Gagnon",
      en: { title: "Dowlatabad Garden pavilion", alt: "The pavilion and tall windcatcher in Dowlatabad Garden, Yazd" },
      fa: { title: "عمارت باغ دولت‌آباد یزد", alt: "عمارت و بادگیر بلند باغ دولت‌آباد یزد" }
    }
  ],
  [
    {
      photo: "assets/yazd/morning-over-yazd.jpg", width: 960, height: 720,
      source: "https://commons.wikimedia.org/wiki/File:Early_morning_view_of_Yazd._many_wind_catchers_and_domes_are_visible.jpg",
      author: "Andrehmarouti",
      en: { title: "Morning over historic Yazd", alt: "Domes and windcatchers rise above Yazd’s historic rooftops, with mountains in the morning haze." },
      fa: { title: "صبح در بافت تاریخی یزد", alt: "گنبدها و بادگیرهای بافت تاریخی یزد با کوه‌ها در مه صبحگاهی" }
    },
    {
      photo: "assets/yazd/yazd-panorama.jpg", width: 3840, height: 751,
      crop: { width: 319, height: 195, zoom: 1.47, x: 41.1, y: 45 },
      source: "https://commons.wikimedia.org/wiki/File:Panoramic_of_Yazd.jpg",
      author: "Bernard Gagnon",
      en: { title: "Modern Yazd (cropped panorama)", alt: "Apartment buildings and a divided road in modern Yazd, seen from the eastern Tower of Silence." },
      fa: { title: "یزد امروز (برشی از نمای سراسری)", alt: "آپارتمان‌ها و بلواری در بافت جدید یزد از فراز دخمهٔ شرقی زرتشتیان" }
    }
  ]
];
