// The two languages share the same destinations and original playlist artwork.
const educationalLabels = {
  en: { blog: "Blog version", playlist: "YouTube playlist", video: "YouTube", archive: "Internet Archive" },
  fa: { blog: "نسخهٔ نوشتاری", playlist: "فهرست پخش در یوتیوب", video: "یوتیوب", archive: "بایگانی اینترنت" }
};

const batesIMDb = "https://www.imdb.com/title/tt27867155/";
const educationalGroups = [
  {
    en: "Animations by Alan Becker", fa: "پویانمایی‌های الن بکر",
    layout: "animations",
    entries: [
      {
        url: "https://youtu.be/B1J6Ou4q8vE",
        en: { title: "Animation vs. Math" },
        fa: { title: "پویانمایی در برابر ریاضی" }
      },
      {
        url: "https://youtu.be/ErMSHiQRnc8",
        en: { title: "Animation vs. Physics" },
        fa: { title: "پویانمایی در برابر فیزیک" }
      },
      {
        url: "https://www.youtube.com/watch?v=VEJWE6cpqw0",
        en: { title: "Animation vs. Geometry" },
        fa: { title: "پویانمایی در برابر هندسه" }
      },
      {
        url: "https://youtu.be/EFmxPMdBqmU",
        en: { title: "Animation vs. Coding" },
        fa: { title: "پویانمایی در برابر برنامه‌نویسی" }
      }
    ]
  },
  {
    en: "Documentaries and drama", fa: "مستندها و درام",
    layout: "films",
    entries: [
      {
        url: "https://youtu.be/WXuK6gekU1Y",
        interview: "https://youtu.be/arCR-CuHLM0",
        en: {
          title: "AlphaGo",
          text: "This award-winning documentary follows the five-game match between Go champion Lee Sedol and AlphaGo, an AI program developed by DeepMind.",
          interview: ["You can also watch an ", "interview with Lee Sedol", " recorded eight years after the match."]
        },
        fa: {
          title: "آلفاگو",
          text: "این مستند که جوایز متعددی برده است، رقابت لی سه‌دول، قهرمان بازی گو، و آلفاگو را در پنج بازی به تصویر می‌کشد. آلفاگو برنامهٔ هوش مصنوعی دیپ‌مایند است.",
          interview: ["همچنین می‌توانید ", "گفت‌وگو با لی سه‌دول", " را که هشت سال پس از این رقابت ضبط شده است، ببینید."]
        }
      },
      {
        url: "https://youtu.be/d95J8yzvjbQ?list=PLqYmG7hTraZCGLLFssOqNsVVjdJyFs5fv",
        en: {
          title: "The Thinking Game",
          text: "This sequel to AlphaGo follows Demis Hassabis and his team at DeepMind as they pursue artificial general intelligence. AlphaZero teaches itself chess, AlphaStar takes on professional StarCraft II players, and AlphaFold predicts the 3D shapes of proteins."
        },
        fa: {
          title: "بازی اندیشه",
          text: "این مستند که دنبالهٔ آلفاگو است، تلاش دمیس هاسابیس و تیمش در دیپ‌مایند برای دستیابی به هوش مصنوعی عمومی را دنبال می‌کند. آلفازیرو خودش شطرنج یاد می‌گیرد، آلفااستار با بازیکنان حرفه‌ای استارکرفت ۲ رقابت می‌کند و آلفافولد ساختار سه‌بعدی پروتئین‌ها را پیش‌بینی می‌کند."
        }
      },
      {
        url: "https://archive.org/details/NOVATheProof",
        thumbnail: { file: "the-proof", width: 1433, height: 1080 },
        en: {
          title: "The Proof",
          text: "This NOVA documentary follows mathematician Andrew Wiles on his quest to prove Fermat’s Last Theorem."
        },
        fa: {
          title: "اثبات",
          text: "این قسمت از مجموعهٔ مستند نوا، داستان تلاش اندرو وایلز، ریاضی‌دان بریتانیایی، برای اثبات قضیهٔ آخر فرما را روایت می‌کند."
        }
      },
      {
        url: "https://youtu.be/zPkvYXufpAY",
        previewClass: "bates-cover",
        links: { "drama": batesIMDb, "مجموعهٔ درام": batesIMDb },
        en: {
          title: "Mr Bates vs the Post Office (Trailer)",
          text: "This [drama] is based on the true story of Alan Bates and his fellow subpostmasters. When faulty software reports money missing from their branches, they fight to clear their names."
        },
        fa: {
          title: "آقای بیتس علیه ادارهٔ پست (پیش‌نمایش)",
          text: "این [مجموعهٔ درام] بر اساس داستان واقعی آلن بیتس و همکارانش ساخته شده است. وقتی یک نرم‌افزار معیوب به‌اشتباه در حساب شعبه‌های پستشان کسری نشان داد، آن‌ها برای اثبات بی‌گناهی‌شان به مبارزه برخاستند."
        }
      }
    ]
  },
  {
    en: "Caltech series", fa: "مجموعه‌های آموزشی کلتک",
    layout: "playlists",
    entries: [
      {
        url: "https://www.youtube.com/playlist?list=PL8_xPU5epJddRABXqJ5h5G0dk-XGtA5cZ",
        thumbnail: { file: "mechanical-universe", width: 1280, height: 720 },
        en: {
          title: "The Mechanical Universe",
          text: "In 52 half-hour episodes, this acclaimed series covers introductory university physics. Each episode begins and ends in Professor David Goodstein’s",
          below: "freshman class, where he weaves history, philosophy and humor into his lectures. Hundreds of computer animations by James F. Blinn illustrate the physics.",
          production: "Produced from 1982 to 1987."
        },
        fa: {
          title: "جهان مکانیکی",
          text: "این مجموعهٔ تحسین‌شده در ۵۲ قسمت نیم‌ساعته به مباحث فیزیک پایهٔ دانشگاه می‌پردازد. هر قسمت در کلاس درس دیوید گودستین آغاز می‌شود و به پایان می‌رسد. او در تدریس به دانشجویان سال اول، تاریخ و فلسفه را با طنز درمی‌آمیزد. جیمز اف. بلین با صدها پویانمایی رایانه‌ای مفاهیم فیزیک را به تصویر می‌کشد.",
          production: "تولید سال‌های ۱۹۸۲ تا ۱۹۸۷."
        }
      },
      {
        url: "https://www.youtube.com/playlist?list=PL8_xPU5epJdchhIkbjCPJM7m2anGUq9JT",
        thumbnail: { file: "project-mathematics", width: 640, height: 480 },
        en: {
          title: "Project MATHEMATICS!",
          text: "Tom M. Apostol produced this series, which brings high school mathematics to life with live action, music, special effects and humor. James F. Blinn’s animations show",
          below: "how shapes and quantities change in ways that are hard to capture on a chalkboard or in a textbook.",
          production: "Produced from 1988 to 2000."
        },
        fa: {
          title: "پروژهٔ ریاضیات!",
          text: "تام ام. آپوستل تهیه‌کنندهٔ این مجموعه است که با ترکیب فیلم، موسیقی، جلوه‌های ویژه و طنز به ریاضیات دبیرستان جان می‌بخشد. پویانمایی‌های جیمز اف. بلین تغییر شکل‌ها و کمیت‌ها را به شیوه‌ای نشان می‌دهند که نمایش آن روی تخته‌سیاه یا در کتاب درسی دشوار است.",
          production: "تولید سال‌های ۱۹۸۸ تا ۲۰۰۰."
        }
      }
    ]
  },
  {
    en: "Courses by 3Blue1Brown", fa: "دوره‌های آموزشی {3Blue1Brown}",
    layout: "playlists",
    entries: [
      {
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr",
        blog: "https://www.3blue1brown.com/topics/calculus",
        thumbnail: { file: "calculus", width: 800, height: 450 },
        en: {
          title: "Essence of Calculus",
          text: "This course offers the core concepts of calculus, with a visuals-first approach aimed at making you feel like you could have discovered the subject yourself."
        },
        fa: {
          title: "جوهرهٔ حساب دیفرانسیل و انتگرال",
          text: "این دوره مفاهیم اصلی حساب دیفرانسیل و انتگرال را به شیوه‌ای تصویری توضیح می‌دهد، طوری که احساس کنید خودتان هم می‌توانستید آن‌ها را کشف کنید."
        }
      },
      {
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab",
        blog: "https://www.3blue1brown.com/topics/linear-algebra",
        thumbnail: { file: "linear-algebra", width: 800, height: 450 },
        en: {
          title: "Essence of Linear Algebra",
          text: "This course offers the core concepts of linear algebra, from vectors to linear transformations, with a visuals-first approach."
        },
        fa: {
          title: "جوهرهٔ جبر خطی",
          text: "این دوره مفاهیم اصلی جبر خطی را، از بردارها تا تبدیل‌های خطی، با رویکردی تصویری آموزش می‌دهد."
        }
      },
      {
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
        blog: "https://www.3blue1brown.com/?topic=neural-networks",
        thumbnail: { file: "neural-networks", width: 800, height: 450 },
        en: {
          title: "Neural Networks",
          text: "This course covers the basics of neural networks and backpropagation, one of the most important algorithms for the modern world."
        },
        fa: {
          title: "شبکه‌های عصبی",
          text: "این دوره به مبانی شبکه‌های عصبی و پس‌انتشار خطا، یکی از مهم‌ترین الگوریتم‌های دنیای امروز، می‌پردازد."
        }
      }
    ]
  },
  {
    en: "Short films", fa: "فیلم‌های کوتاه",
    layout: "films",
    entries: [
      {
        url: "https://www.youtube.com/watch?v=MmPTTFff44k",
        en: {
          title: "1001 Inventions and the World of Ibn Al-Haytham",
          text: "Omar Sharif tells the story of Ibn al-Haytham, also known as Alhazen, whose experiments with light and vision laid the foundations of modern optics."
        },
        fa: {
          title: "هزار و یک اختراع و دنیای ابن هیثم",
          text: "عمر شریف داستان زندگی ابن هیثم، پدر علم نورشناسی نوین، و آزمایش‌های او دربارهٔ نور و چگونگی دیدن را روایت می‌کند."
        }
      },
      {
        url: "https://www.youtube.com/watch?v=JZDe9DCx7Wk",
        en: {
          title: "1001 Inventions and the Library of Secrets",
          text: "A librarian played by Sir Ben Kingsley introduces three students to the inventors and scientific pioneers of the Islamic Golden Age."
        },
        fa: {
          title: "هزار و یک اختراع و کتابخانهٔ اسرار",
          text: "کتابداری با بازی سر بن کینگزلی سه دانش‌آموز را با مخترعان و پیشگامان علم در دوران طلایی تمدن اسلامی آشنا می‌کند."
        }
      }
    ]
  }
];
