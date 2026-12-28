// Use [labels] for links and {braces} for left-to-right spans in Persian.
// DISC 2026, day two, Session 7. The talk begins at 5:41:10.
const discInPerson = "https://www.youtube.com/watch?v=F4_LIxtvSeg&t=20470s";
const discOnline = "https://youtu.be/3I0obLTcb2A";
const resumeLinks = {
  LinkedIn: linkedIn,
  "لینکدین": linkedIn,
  "github.com/yousofy": "https://github.com/yousofy",
  "LIPIcs.DISC.2026.49": "https://doi.org/10.4230/LIPIcs.DISC.2026.49",
  "In-person presentation": discInPerson,
  "ارائهٔ حضوری": discInPerson,
  "Online presentation": discOnline,
  "ارائهٔ آنلاین": discOnline,
  "arXiv:2608.09191": "https://arxiv.org/abs/2608.09191",
  "arXiv:2609.04257": "https://arxiv.org/abs/2609.04257",
  "YouTube": "https://youtu.be/klpGkCQeGKE",
  "یوتیوب": "https://youtu.be/klpGkCQeGKE",
  "Live Site": "https://selectelect.netlify.app/",
  "وب‌سایت": "https://selectelect.netlify.app/"
};

const resumeIntro = {
  en: "You can also see a more concise and academic version on [LinkedIn].",
  fa: "نسخه‌ای کوتاه‌تر و دانشگاهی‌تر از رزومه‌ام را هم می‌توانید در [لینکدین] ببینید."
};

// An entry with courses: true displays the selection and the full course list.
const resumeGroups = [
  {
    en: "Education",
    fa: "تحصیلات",
    entries: [
      {
        en: {
          title: "University of British Columbia",
          date: "Sep. 2023 – May 2027 (Expected)",
          detail: "Bachelor of Science in Computer Science · Vancouver, BC",
          text: [
            "Cumulative Average: A+ ({Dean’s Scholar})"
          ],
          courses: true
        },
        fa: {
          title: "دانشگاه بریتیش کلمبیا",
          date: "سپتامبر ۲۰۲۳ تا مه ۲۰۲۷ (پیش‌بینی)",
          detail: "کارشناسی علوم کامپیوتر · ونکوور، بریتیش کلمبیا",
          text: [
            "میانگین کل {A+} (عنوان {Dean’s Scholar})"
          ],
          courses: true
        }
      }
    ]
  },
  {
    sectionClass: "research",
    en: "Research Experience",
    fa: "سوابق پژوهشی",
    entries: [
      {
        en: {
          title: "NSERC Undergraduate Student Research Award (USRA)",
          date: "May 2026 – Aug. 2026",
          detail: "Undergraduate Researcher | Advisor: Dr. Yuanhao Wei · Vancouver, BC",
          text: [
            "Co-authored a distributed computing paper closing a 32-year-old gap between upper and lower space bounds for multi-word single-writer registers.\nPublished in {DISC 2026}, {LIPIcs 397} ([LIPIcs.DISC.2026.49]).",
            "Independently designed and formalized a wait-free visible-reader algorithm for\u00a0implementing an m-valued atomic single-writer register with r readers from b-valued atomic base registers using {Θ(r + log m / log b)} optimal space.",
            "Sole in-person presenter of the paper at {DISC 2026}."
          ],
          links: "[In-person presentation] [Online presentation]"
        },
        fa: {
          title: "جایزهٔ پژوهشی دورهٔ کارشناسی {NSERC} ({USRA})",
          date: "مه تا اوت ۲۰۲۶",
          detail: "پژوهشگر دورهٔ کارشناسی به راهنمایی دکتر یوان‌هاو وِی · ونکوور، بریتیش کلمبیا",
          text: [
            "در نگارش مقاله‌ای در حوزهٔ محاسبات توزیع‌شده همکاری کردم که به شکاف ۳۲ ساله میان کران‌های بالا و پایین فضای لازم برای ثبات‌های چندکلمه‌ای تک‌نویسنده پایان داد. مقاله در مجموعه‌مقالات {DISC 2026}، جلد ۳۹۷ از {LIPIcs}، منتشر شد ([LIPIcs.DISC.2026.49]).",
            "به‌طور مستقل الگوریتمی بدون انتظار با خواننده‌های قابل مشاهده طراحی و صورت‌بندی کردم که با استفاده از ثبات‌های اتمی پایه با {b} مقدار، یک ثبات اتمی تک‌نویسنده با {m} مقدار و {r} خواننده را با فضای بهینهٔ {Θ(r + log m / log b)} پیاده‌سازی می‌کند.",
            "تنها ارائه‌دهندهٔ حضوری مقاله در {DISC 2026} بودم."
          ],
          links: "[ارائهٔ حضوری] [ارائهٔ آنلاین]"
        }
      }
    ]
  },
  {
    en: "Teaching Experience",
    fa: "سوابق تدریس",
    entries: [
      {
        en: {
          title: "Teaching Assistant | {CPSC 436R}: Randomized Algorithms",
          date: "Jan. 2027 – Apr. 2027",
          detail: "University of British Columbia · Vancouver, BC"
        },
        fa: {
          title: "دستیار آموزشی | {CPSC 436R} الگوریتم‌های تصادفی",
          date: "ژانویه تا آوریل ۲۰۲۷",
          detail: "دانشگاه بریتیش کلمبیا · ونکوور، بریتیش کلمبیا"
        }
      },
      {
        desktopLines: [1],
        en: {
          title: "Lead Tutorial TA | {CPSC 320}: Intermediate Algorithms",
          date: "Jan. 2026 – Dec. 2026",
          detail: "University of British Columbia · Vancouver, BC",
          text: [
            "Created 11 sets of tutorial slides, including a full module on greedy algorithms.",
            "Created a comprehensive set of review slides and conducted a review session for the final."
          ]
        },
        fa: {
          title: "سرپرست دستیاران حل تمرین | {CPSC 320} الگوریتم‌ها در سطح متوسط",
          date: "ژانویه تا دسامبر ۲۰۲۶",
          detail: "دانشگاه بریتیش کلمبیا · ونکوور، بریتیش کلمبیا",
          text: [
            "۱۱ مجموعه اسلاید حل تمرین تهیه کردم که یکی ویژهٔ الگوریتم‌های حریصانه بود.",
            "مجموعهٔ جامعی از اسلایدهای مرور درس تهیه کردم و یک جلسهٔ مرور برای امتحان پایان‌ترم برگزار کردم."
          ]
        }
      }
    ]
  },
  {
    en: "Work Experience",
    fa: "سوابق کاری",
    entries: [
      {
        desktopLines: [1, 2, 3],
        en: {
          title: "Social Media Manager",
          date: "Jan. 2021 – Jun. 2023",
          detail: "Pyrozen · Remote",
          text: [
            "Grew the Discord server by 4,000+ members and organized Q&As with developers.",
            "Managed and promoted Pyrozen’s Facebook page, doubling its engagement rate.",
            "Launched and promoted Pyrozen’s page, generating 400+ memberships on Patreon."
          ]
        },
        fa: {
          title: "مدیر شبکه‌های اجتماعی",
          date: "ژانویهٔ ۲۰۲۱ تا ژوئن ۲۰۲۳",
          detail: "{Pyrozen} · دورکاری",
          text: [
            "بیش از ۴۰۰۰ عضو به دیسکورد جذب کردم و جلسات پرسش و پاسخ با تیم توسعه برگزار کردم.",
            "با مدیریت و تبلیغ صفحهٔ فیسبوک {Pyrozen}، نرخ تعامل کاربران با صفحه را دو برابر کردم.",
            "با راه‌اندازی و تبلیغ صفحهٔ {Pyrozen} در پاتریون، بیش از ۴۰۰ عضویت جدید ثبت شد."
          ]
        }
      }
    ]
  },
  {
    en: "Awards & Honors",
    fa: "جوایز و افتخارات",
    entries: [
      {
        en: {
          title: "HSBC Undergraduate Award",
          date: "Winter 2026",
          detail: "UBC – Awarded based on high academic achievement and financial need"
        },
        fa: {
          title: "جایزهٔ کارشناسی {HSBC}",
          date: "زمستان ۲۰۲۶",
          detail: "دانشگاه بریتیش کلمبیا – بر اساس موفقیت تحصیلی و نیاز مالی"
        }
      },
      {
        en: {
          title: "J Fred Muir Memorial Scholarship in Science",
          date: "Winter 2026",
          detail: "UBC – Scholarship in the Faculty of Science"
        },
        fa: {
          title: "بورسیهٔ یادبود جی فرد مویر در علوم",
          date: "زمستان ۲۰۲۶",
          detail: "دانشگاه بریتیش کلمبیا – بورسیهٔ دانشکدهٔ علوم"
        }
      },
      {
        en: {
          title: "Trek Excellence Scholarship",
          date: "Winter 2025, Winter 2026",
          detail: "UBC – Awarded to domestic students ranking in the top 5% of their respective faculty"
        },
        fa: {
          title: "بورسیهٔ برتری تحصیلی ترِک",
          date: "زمستان‌های ۲۰۲۵ و ۲۰۲۶",
          detail: "دانشگاه بریتیش کلمبیا – ویژهٔ دانشجویان داخلی که در میان ۵ درصد برتر دانشکدهٔ خود قرار دارند"
        }
      },
      {
        en: {
          title: "NSERC Undergraduate Student Research Award (USRA)",
          date: "Summer 2026",
          detail: "Federal grant awarded for academic excellence and research potential"
        },
        fa: {
          title: "جایزهٔ پژوهشی دورهٔ کارشناسی {NSERC} ({USRA})",
          date: "تابستان ۲۰۲۶",
          detail: "کمک‌هزینهٔ فدرال برای برتری تحصیلی و استعداد پژوهشی"
        }
      },
      {
        en: {
          title: "Charles and Jane Banks Scholarship",
          date: "Winter 2024",
          detail: "UBC – Faculty-recommended scholarship recognizing outstanding academic excellence"
        },
        fa: {
          title: "بورسیهٔ چارلز و جین بنکس",
          date: "زمستان ۲۰۲۴",
          detail: "دانشگاه بریتیش کلمبیا – بورسیه‌ای به پیشنهاد دانشکده برای تقدیر از برتری تحصیلی چشمگیر"
        }
      }
    ]
  },
  {
    en: "Projects",
    fa: "پروژه‌ها",
    entries: [
      {
        en: {
          title: "AI-Assisted Graph Theory Research",
          date: "Aug. 2026",
          text: [
            "Used GPT-5.6 Sol to independently prove the Imbalance Conjecture,\nopen for 12 years ([arXiv:2608.09191]).",
            "Used GPT-5.6 Sol to disprove Teschner’s Bondage-Number Conjecture,\nopen for 31 years ([arXiv:2609.04257])."
          ]
        },
        fa: {
          title: "پژوهش در نظریهٔ گراف با کمک هوش مصنوعی",
          date: "اوت ۲۰۲۶",
          text: [
            "با کمک {GPT-5.6 Sol} به‌طور مستقل حدس عدم توازن را اثبات کردم.\nاین حدس ۱۲ سال حل‌نشده مانده بود ([arXiv:2608.09191]).",
            "با کمک {GPT-5.6 Sol} حدس تشنر دربارهٔ عدد اسارت را رد کردم.\nاین حدس ۳۱ سال حل‌نشده مانده بود ([arXiv:2609.04257])."
          ]
        }
      },
      {
        en: {
          title: "Curve Sketching Visualizer",
          date: "Jun. 2025 – Aug. 2025",
          detail: "[YouTube] | {Python, Manim, NumPy, Matplotlib}",
          text: [
            "Created animations that visualize Calculus I curve-sketching concepts using Manim.",
            "Endorsed by a UBC {MATH 100} instructor for use as supplementary course material."
          ]
        },
        fa: {
          title: "مصورسازی رسم منحنی",
          date: "ژوئن تا اوت ۲۰۲۵",
          detail: "[یوتیوب] | {Python, Manim, NumPy, Matplotlib}",
          text: [
            "با {Manim} پویانمایی‌هایی ساختم که مفاهیم رسم منحنی در حساب دیفرانسیل و انتگرال ۱ را به تصویر می‌کشند.",
            "یکی از مدرسان درس {MATH 100} دانشگاه بریتیش کلمبیا این پویانمایی‌ها را برای استفاده به‌عنوان محتوای کمک‌آموزشی تأیید کرد."
          ]
        }
      },
      {
        desktopLines: [2],
        en: {
          title: "SelectElect (HackCamp Finalist & Best Pitch)",
          date: "Nov. 2024",
          detail: "[Live Site] | {HTML, CSS, React.js, Node.js, JavaScript}",
          text: [
            "Developed a website to assist students in selecting electives based on their interests.",
            "Added keyword search, department and level filters, and statistics from five APIs."
          ]
        },
        fa: {
          title: "{SelectElect} (فینالیست و برندهٔ جایزهٔ بهترین ارائه در {HackCamp})",
          date: "نوامبر ۲۰۲۴",
          detail: "[وب‌سایت] | {HTML, CSS, React.js, Node.js, JavaScript}",
          text: [
            "وب‌سایتی برای کمک به دانشجویان در انتخاب درس‌های اختیاری بر اساس علایقشان ساختم.",
            "جست‌وجوی کلیدواژه، فیلتر گروه و سطح درس و آمار درس‌ها از پنج {API} را افزودم."
          ]
        }
      }
    ]
  }
];

const resumeSkills = {
  en: "Technical Skills", fa: "مهارت‌های فنی",
  rows: [
    { en: "Languages", fa: "زبان‌ها", value: "Python, Java, C, C++, JavaScript, TypeScript" },
    { en: "Web Technologies", fa: "فناوری‌های وب", value: "HTML, CSS, Node.js, React.js" },
    { en: "Technologies & Tools", fa: "فناوری‌ها و ابزارها", value: "LaTeX, Git, JUnit, Mocha, Chai, Valgrind, VS Code, IntelliJ" },
    { en: "Mathematical Libraries", fa: "کتابخانه‌های ریاضی", value: "Manim, NumPy, Matplotlib" }
  ]
};
