// Both lists follow courseSubjects. These codes select which courses appear on the résumé.
const selectedCourseCodes = [
  "CPSC 340", "CPSC 420", "CPSC 421", "AI 422",
  "CPSC 436Q", "CPSC 436R", "CPSC 448A", "CPSC 521"
];

const courseLabels = {
  en: {
    selected: "Selected Coursework", show: "View all courses", title: "All courses", close: "Close course list",
    resources: "If you would like comprehensive resources for any of the courses mentioned below, feel free to [contact me].",
    contact: "contact me"
  },
  fa: {
    selected: "درس‌های منتخب", show: "مشاهدهٔ همهٔ درس‌ها", title: "همهٔ درس‌ها", close: "بستن فهرست درس‌ها",
    resources: "اگر برای هر یک از درس‌های زیر به منابع جامع نیاز دارید، خوشحال می‌شوم [با من تماس بگیرید].",
    contact: "با من تماس بگیرید"
  }
};

const courseSubjects = [
  {
    en: "Computer Science", fa: "علوم کامپیوتر",
    courses: [
      { code: "CPSC 110", en: "Computation, Programs, and Programming", fa: "محاسبات، برنامه‌ها و برنامه‌نویسی" },
      { code: "CPSC 121", en: "Models of Computation", fa: "مدل‌های محاسبات" },
      { code: "CPSC 210", en: "Software Construction", fa: "ساخت نرم‌افزار" },
      { code: "CPSC 213", en: "Introduction to Computer Systems", fa: "مقدمه‌ای بر سیستم‌های کامپیوتری" },
      { code: "CPSC 221", en: "Basic Algorithms and Data Structures", fa: "الگوریتم‌های پایه و ساختمان داده‌ها" },
      { code: "CPSC 304", en: "Introduction to Relational Databases", fa: "مقدمه‌ای بر پایگاه‌های دادهٔ رابطه‌ای" },
      { code: "CPSC 310", en: "Introduction to Software Engineering", fa: "مقدمه‌ای بر مهندسی نرم‌افزار" },
      { code: "CPSC 313", en: "Computer Hardware and Operating Systems", fa: "سخت‌افزار کامپیوتر و سیستم‌عامل‌ها" },
      { code: "CPSC 314", en: "Computer Graphics", fa: "گرافیک کامپیوتری" },
      { code: "CPSC 317", en: "Introduction to Computer Networking", fa: "مقدمه‌ای بر شبکه‌های کامپیوتری" },
      { code: "CPSC 320", en: "Intermediate Algorithm Design and Analysis", fa: "طراحی و تحلیل الگوریتم‌ها در سطح متوسط" },
      { code: "CPSC 322", en: "Introduction to Artificial Intelligence", fa: "مقدمه‌ای بر هوش مصنوعی" },
      { code: "CPSC 340", en: "Machine Learning and Data Mining", fa: "یادگیری ماشین و داده‌کاوی" },
      { code: "CPSC 420", en: "Advanced Algorithms Design and Analysis", fa: "طراحی و تحلیل پیشرفتهٔ الگوریتم‌ها" },
      { code: "CPSC 421", en: "Introduction to Theory of Computing", fa: "مقدمه‌ای بر نظریهٔ محاسبات" },
      { code: "AI 422", en: "Intelligent Systems", fa: "سیستم‌های هوشمند" },
      { code: "CPSC 436Q", en: "Quantum Computing", fa: "محاسبات کوانتومی" },
      { code: "CPSC 436R", en: "Randomized Algorithms", fa: "الگوریتم‌های تصادفی" },
      { code: "CPSC 448A", en: "Directed Studies in Computer Science", fa: "مطالعات هدایت‌شده در علوم کامپیوتر" },
      { code: "CPSC 521", en: "Parallel Algorithms and Architectures (graduate-level)", fa: "الگوریتم‌ها و معماری‌های موازی (تحصیلات تکمیلی)" }
    ]
  },
  {
    en: "Mathematics", fa: "ریاضیات",
    courses: [
      { code: "MATH 100", en: "Differential Calculus with Applications", fa: "حساب دیفرانسیل و کاربردهای آن" },
      { code: "MATH 101", en: "Integral Calculus with Applications", fa: "حساب انتگرال و کاربردهای آن" },
      { code: "MATH 200", en: "Calculus III", fa: "حساب دیفرانسیل و انتگرال ۳" },
      { code: "MATH 221", en: "Matrix Algebra", fa: "جبر ماتریس‌ها" }
    ]
  },
  {
    en: "Statistics", fa: "آمار",
    courses: [
      { code: "STAT 251", en: "Elementary Statistics", fa: "آمار مقدماتی" }
    ]
  }
];
