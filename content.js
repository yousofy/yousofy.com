/*
 * Edit English and Persian together. Items in sections appear in the index
 * in the same order. Keep IDs stable for bookmarks and shared links.
 * Media subsections live in media.js. Resume entries live in resume.js.
 */
const siteCopy = {
  en: {
    index: "Index", close: "Close index", sections: "Sections", language: "Language",
    pin: "Keep the index open", unpin: "Return to hover",
    dark: "Switch to dark mode", light: "Switch to light mode",
    skip: "Skip to content", backToTop: "Back to top", map: "View map",
    enlarge: "Enlarge photograph", closePhoto: "Close photograph",
    description: "My background, media, education, resume, and contact information."
  },
  fa: {
    index: "فهرست", close: "بستن فهرست", sections: "بخش‌ها", language: "زبان",
    pin: "فهرست باز بماند", unpin: "باز شدن فهرست با حرکت نشانگر",
    dark: "تغییر به حالت تیره", light: "تغییر به حالت روشن",
    skip: "رفتن به متن", backToTop: "بازگشت به بالای صفحه", map: "نمایش روی نقشه",
    enlarge: "بزرگ‌نمایی عکس", closePhoto: "بستن عکس",
    description: "پیشینه، رسانه‌ها، تحصیلات، رزومه و راه‌های تماس."
  }
};

const linkedIn = "https://www.linkedin.com/in/yousofy/";
const contacts = [
  { en: "Email", fa: "ایمیل", value: "yousofy@student.ubc.ca", email: true },
  { en: "Discord", fa: "دیسکورد", value: "@yousofy", url: "https://discord.com/users/465877711727099906" },
  { en: "Telegram", fa: "تلگرام", value: "@yousofy", url: "https://t.me/yousofy" },
  { en: "WhatsApp", fa: "واتس‌اپ", value: "@yousofy", url: "https://wa.me/yousofy" },
  { en: "LinkedIn", fa: "لینکدین", value: "@yousofy", url: linkedIn }
];

// School order, links, and map destinations are shared across both languages.
const education = [
  {
    en: "University", fa: "دانشگاه",
    schools: [
      {
        en: { name: "The University of British Columbia", place: "Vancouver, Canada", degree: "Bachelor of Science in Computer Science" },
        fa: { name: "دانشگاه بریتیش کلمبیا", place: "ونکوور، کانادا", degree: "کارشناسی علوم کامپیوتر" },
        url: "https://www.ubc.ca/"
      }
    ]
  },
  {
    en: "High school", fa: "متوسطهٔ دوم",
    schools: [
      {
        en: { name: "Sir Winston Churchill High School", place: "Calgary, Canada", grades: "Grades 11–12" },
        fa: { name: "دبیرستان سر وینستون چرچیل", place: "کلگری، کانادا", grades: "پایه‌های ۱۱ و ۱۲" },
        url: "https://swc.cbe.ab.ca/"
      },
      {
        en: { name: "Derakhshandeh Sarraf High School", place: "Yazd, Iran", grades: "Grade 10" },
        fa: { name: "دبیرستان نمونه دولتی درخشنده صراف", place: "یزد، ایران", grades: "پایهٔ ۱۰" },
        map: "https://www.google.com/maps/search/?api=1&query=Derkhshande+Sarraf+School+Yazd&query_place_id=ChIJh_5fUFoZpj8RWeQQsVq8xYI"
      }
    ]
  },
  {
    en: "Middle school", fa: "متوسطهٔ اول",
    schools: [
      {
        en: { name: "Shahed Afshar Middle School", place: "Yazd, Iran", grades: "Grades 7–9" },
        fa: { name: "دبیرستان شاهد افشار", place: "یزد، ایران", grades: "پایه‌های ۷ تا ۹" },
        url: "http://shahedafshar.ir/"
      }
    ]
  },
  {
    en: "Elementary school", fa: "دبستان",
    schools: [
      {
        en: { name: "Javad al-A’emmeh Elementary School", place: "Yazd, Iran", grades: "Grades 4–6" },
        fa: { name: "دبستان حضرت جوادالائمه", place: "یزد، ایران", grades: "پایه‌های ۴ تا ۶" },
        url: "https://boy-elementary-2.javadschools.ir/"
      },
      {
        en: { name: "Compass International School Doha", place: "Doha, Qatar", grades: "Grades 2–3" },
        fa: { name: "مدرسهٔ بین‌المللی کامپس دوحه", place: "دوحه، قطر", grades: "پایه‌های ۲ و ۳" },
        url: "https://www.nordangliaeducation.com/cis-doha"
      },
      {
        en: { name: "Shahid Razi No. 2 Elementary School", place: "Yazd, Iran", grades: "Grade 1" },
        fa: { name: "دبستان شهید راضی ۲", place: "یزد، ایران", grades: "پایهٔ ۱" },
        map: "https://www.google.com/maps/search/?api=1&query=Shahid+Razee+2+School+Yazd&query_place_id=ChIJZzRmVtsepj8RooT_5u2l3oE"
      }
    ]
  }
];

const sections = [
  {
    id: "home",
    en: {
      label: "Home", title: "Yousof",
      heading: "Hi, I'm ", emphasis: "Yousof.",
      paragraphs: [
        "Thanks for stopping by. To navigate across the sections, please use the index on the left."
      ]
    },
    fa: {
      label: "خانه", title: "یوسف",
      heading: "سلام، من ", emphasis: "یوسُف", suffix: " هستم.",
      paragraphs: [
        "ممنون که سر زدید. برای جابه‌جایی بین بخش‌های مختلف، لطفاً از فهرست سمت راست استفاده کنید."
      ]
    }
  },
  {
    id: "background",
    en: {
      label: "Background", heading: "Background",
      paragraphs: [
        "I spent most of my childhood in Yazd, an ancient desert city located at the center of Iran. Yazd is known for its historic architecture, especially its [windcatchers], which were used to cool buildings by “catching the wind.” It's also famous for its [mosques], [temples], [qanats] (underground water channels), and [pastries].",
        "What makes Yazd special is that its historical areas have survived modernization and are independent from the more technologically advanced parts of the city. This makes it possible for more people to live in the city without affecting its past architecture.",
        "Moving to Canada to continue my education taught me the value of multiculturalism, diversity, and being exposed to different backgrounds and ways of thinking. I am grateful to have interacted with people from various backgrounds and to have been able to experience parts of their culture."
      ]
    },
    fa: {
      label: "پیشینه", heading: "پیشینه",
      paragraphs: [
        "بیشتر دوران کودکی‌ام را در یزد گذراندم، شهری کهن و کویری در مرکز ایران. یزد به معماری تاریخی‌اش، به‌ویژه [بادگیرهایی] که با «گرفتن باد» ساختمان‌ها را خنک می‌کردند، معروف است. [مسجدها]، [معابد]، [قنات‌ها] (آبراهه‌های زیرزمینی) و [شیرینی‌های یزد] هم شهرت دارند.",
        "آنچه یزد را خاص می‌کند این است که بافت تاریخی آن با وجود نوسازی شهر همچنان پابرجاست و از بخش‌های پیشرفته‌تر شهر از نظر فناوری مستقل است. به این ترتیب، افراد بیشتری می‌توانند در شهر زندگی کنند، بی‌آنکه معماری گذشتهٔ آن آسیب ببیند.",
        "مهاجرت به کانادا برای ادامهٔ تحصیل، ارزش چندفرهنگی بودن، تنوع و آشنایی با پیشینه‌ها و شیوه‌های گوناگون فکر کردن را به من آموخت. سپاسگزارم که توانستم با افرادی با پیشینه‌های مختلف معاشرت کنم و بخش‌هایی از فرهنگشان را تجربه کنم."
      ]
    }
  },
  {
    id: "media",
    en: { label: "Media", heading: "Media" },
    fa: { label: "رسانه‌ها", heading: "رسانه‌ها" }
  },
  {
    id: "education",
    en: {
      label: "Education",
      heading: "Education",
      paragraphs: [
        "It is not typical for one to list education prior to high school or even university, but I felt the need to do so, as each school shaped a significant part of my identity and knowledge."
      ]
    },
    fa: {
      label: "تحصیلات",
      heading: "تحصیلات",
      paragraphs: [
        "معمولاً کسی به سابقهٔ تحصیل پیش از دبیرستان یا حتی دانشگاه اشاره نمی‌کند، اما من احساس کردم که باید این کار را بکنم، چون هر مدرسه بخش بزرگی از هویت و دانسته‌هایم را شکل داده است."
      ]
    }
  },
  {
    id: "resume",
    en: { label: "Resume", heading: "Resume" },
    fa: { label: "رزومه", heading: "رزومه" }
  },
  {
    id: "contact",
    en: { label: "Contact", heading: "Contact" },
    fa: { label: "تماس", heading: "تماس" }
  }
];
