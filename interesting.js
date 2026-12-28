// The two languages share the same groups, video URLs and thumbnails.
const interestingGroups = [
  {
    en: "Animations by Steve Cutts", fa: "پویانمایی‌های استیو کاتس",
    layout: "videos",
    entries: [
      {
        url: "https://youtu.be/8v0lqe8j58Y",
        en: {
          title: "The Invisible Prison",
          text: "As surveillance spreads, George the hare and his friends watch their peaceful world turn into a prison."
        },
        fa: {
          title: "زندان نامرئی",
          text: "با گسترش نظارت، جورج، خرگوش صحرایی، و دوستانش می‌بینند که دنیای آرامشان کم‌کم به زندان تبدیل می‌شود."
        }
      },
      {
        url: "https://youtu.be/9x7FGbW3IVc",
        en: {
          title: "A Brief Disagreement",
          text: "A visual journey into mankind’s favourite pastime throughout the ages."
        },
        fa: {
          title: "اختلافی کوتاه",
          text: "سفری تصویری به سرگرمی محبوب بشر در طول تاریخ."
        }
      },
      {
        url: "https://youtu.be/DaFRheiGED0",
        en: {
          title: "MAN 2020",
          text: "An update to ‘MAN’."
        },
        fa: {
          title: "انسان ۲۰۲۰",
          text: "نسخهٔ به‌روزشدهٔ «انسان»."
        }
      },
      {
        url: "https://youtu.be/p7LDk4D3Q3U",
        en: {
          title: "The Turning Point",
          text: "The destruction of the environment, climate change and species extinction from a different perspective."
        },
        fa: {
          title: "نقطهٔ عطف",
          text: "تخریب محیط زیست، تغییرات اقلیمی و انقراض گونه‌ها از نگاهی متفاوت."
        }
      },
      {
        url: "https://youtu.be/e9dZQelULDk",
        en: {
          title: "Happiness",
          text: "The story of a rodent’s unrelenting quest for happiness and fulfillment."
        },
        fa: {
          title: "خوشبختی",
          text: "داستان جست‌وجوی بی‌وقفهٔ یک جونده برای رسیدن به خوشبختی و رضایت."
        }
      },
      {
        url: "https://youtu.be/jid2A7ldc_8",
        standardCover: true,
        en: {
          title: "Wake Up Call",
          text: "The life cycle of electronics, the system that drives it and the impact that our grave modern addiction is having on Earth."
        },
        fa: {
          title: "زنگ بیدارباش",
          text: "چرخهٔ عمر وسایل الکترونیکی، سازوکاری که این چرخه را پیش می‌برد و تأثیر اعتیاد شدید امروزی ما به این وسایل بر کرهٔ زمین."
        }
      },
      {
        url: "https://youtu.be/WfGMYdalClU",
        en: {
          title: "MAN",
          text: "Man’s relationship with the natural world."
        },
        fa: {
          title: "انسان",
          text: "رابطهٔ انسان با طبیعت."
        }
      },
      {
        url: "https://youtu.be/A-rEb0KuopI",
        en: {
          title: "In The Fall",
          text: "One man’s reflection on his own life."
        },
        fa: {
          title: "در حال سقوط",
          text: "تأمل مردی در زندگی خودش."
        }
      }
    ]
  },
  {
    en: "Fairness and inequality", fa: "انصاف و نابرابری",
    layout: "videos",
    entries: [
      {
        url: "https://youtu.be/HTDdIO74BuA",
        en: {
          title: "Dinner for Few",
          text: "During dinner, “the system” feeds the few who consume all the resources while the rest survive on scraps. Inevitably, the struggle for what remains leads to catastrophic change."
        },
        fa: {
          title: "شام برای چند نفر",
          text: "سر میز شام، «نظام» به عده‌ای انگشت‌شمار غذا می‌دهد که همهٔ منابع را مصرف می‌کنند. سهم بقیه برای زنده ماندن، ته‌ماندهٔ غذاست. سرانجام، کشمکش بر سر آنچه باقی مانده است، ناگزیر به دگرگونی فاجعه‌باری می‌انجامد."
        }
      },
      {
        url: "https://youtu.be/meiU6TxysCg",
        en: {
          title: "Two Monkeys Were Paid Unequally",
          text: "What happens when you pay two monkeys unequally? An excerpt from Frans de Waal’s TED Talk on moral behavior in animals."
        },
        fa: {
          title: "پاداش نابرابر برای دو میمون",
          text: "وقتی به دو میمون پاداش نابرابر بدهید، چه اتفاقی می‌افتد؟ بخشی از سخنرانی تدِ فرانس دِ وال دربارهٔ رفتار اخلاقی در حیوانات."
        }
      },
      {
        url: "https://youtu.be/QPKKQnijnsM",
        en: {
          title: "Wealth Inequality in America (2012)",
          text: "Infographics on the distribution of wealth in America, highlighting both the inequality and the difference between our perception of inequality and the actual numbers."
        },
        fa: {
          title: "نابرابری ثروت در آمریکا (۲۰۱۲)",
          text: "نمودارهایی از توزیع ثروت در آمریکا که هم میزان نابرابری و هم فاصلهٔ میان تصور ما از آن و ارقام واقعی را نشان می‌دهند."
        }
      }
    ]
  },
  {
    en: "Race and human rights", fa: "نژاد و حقوق بشر",
    layout: "videos",
    entries: [
      {
        url: "https://youtu.be/I3cGfrExozQ",
        standardCover: true,
        en: {
          title: "Morgan Freeman Solves the Race Problem",
          text: "In an interview, Mike Wallace asks Morgan Freeman about Black History Month and how to put an end to racism."
        },
        fa: {
          title: "مورگان فریمن مسئلهٔ نژاد را حل می‌کند",
          text: "مایک والاس در گفت‌وگویی از مورگان فریمن دربارهٔ ماه تاریخ سیاه‌پوستان و راه پایان دادن به نژادپرستی می‌پرسد."
        }
      },
      {
        url: "https://youtu.be/hFTp9cAV5DI",
        standardCover: true,
        en: {
          title: "CNN Presents: Scream Bloody Murder",
          text: "Christiane Amanpour tells the stories of people whose warnings of genocide went unheeded. This documentary contains graphic footage."
        },
        fa: {
          title: "مستند «فریاد اعتراض» از سی‌ان‌ان",
          text: "کریستین امان‌پور داستان کسانی را روایت می‌کند که هشدارهایشان دربارهٔ نسل‌کشی نادیده گرفته شد. این مستند تصاویر دلخراشی دارد."
        }
      }
    ]
  },
  {
    en: "Addiction and social media", fa: "اعتیاد و شبکه‌های اجتماعی",
    layout: "videos",
    entries: [
      {
        url: "https://youtu.be/KoB2cqmYZNg",
        en: {
          title: "Animation vs. Addiction",
          text: "Blue struggles with addiction. Orange tries to help him recover."
        },
        fa: {
          title: "پویانمایی در برابر اعتیاد",
          text: "آبی با اعتیاد دست‌وپنجه نرم می‌کند و نارنجی می‌کوشد در مسیر بهبودی به او کمک کند."
        }
      },
      {
        url: "https://youtu.be/HUngLgGRJpo",
        en: {
          title: "Nuggets",
          text: "Kiwi tastes a golden nugget. It’s delicious."
        },
        fa: {
          title: "تکه‌های طلایی",
          text: "کیوی تکه‌ای طلایی را می‌چشد. چه خوشمزه است!"
        }
      },
      {
        url: "https://youtu.be/0EFHbruKEmw",
        en: {
          title: "Are You Living an Insta Lie? Social Media vs. Reality",
          text: "If you're guilty of living an Insta Lie or know somebody that is, then this video is most certainly for you."
        },
        fa: {
          title: "آیا زندگی اینستاگرامی‌تان واقعی است؟",
          text: "اگر در اینستاگرام تصویری غیرواقعی از زندگی‌تان نشان می‌دهید یا کسی را می‌شناسید که این کار را می‌کند، این ویدیو حتماً برای شماست."
        }
      }
    ]
  },
  {
    en: "Public health", fa: "سلامت عمومی",
    layout: "videos",
    entries: [
      {
        url: "https://youtu.be/w5HvxsOo00E",
        en: {
          title: "The Story of Coronavirus",
          text: "A trip to the market sets off a chain of infections. This animation shows how the virus spreads and how to care for someone at home."
        },
        fa: {
          title: "داستان ویروس کرونا",
          text: "با رفتن دو نفر به بازار، زنجیره‌ای از ابتلا آغاز می‌شود. این پویانمایی نشان می‌دهد ویروس چگونه پخش می‌شود و چطور می‌توان در خانه از بیمار مراقبت کرد."
        }
      },
      {
        url: "https://youtu.be/XCrOde-JYs0",
        en: {
          title: "The Story of Ebola",
          text: "In this animated story, a young girl explains how her grandfather’s death from Ebola put the rest of her family at risk."
        },
        fa: {
          title: "داستان ابولا",
          text: "راوی این پویانمایی دختربچه‌ای است که پدربزرگش بر اثر ابولا جان می‌بازد و دیگر اعضای خانواده‌اش نیز در معرض خطر قرار می‌گیرند."
        }
      }
    ]
  },
  {
    en: "The scale of the universe", fa: "مقیاس جهان هستی",
    layout: "videos",
    entries: [
      {
        url: "https://youtu.be/REjgcRe6_0k",
        en: {
          title: "187 Seconds That Will Make You Question Your Entire Existence",
          text: "Starting with the distance between Earth and the Moon, the view widens until even the Milky Way looks small."
        },
        fa: {
          title: "۱۸۷ ثانیه که باعث می‌شود تمام هستی‌تان را زیر سؤال ببرید",
          text: "سفر از فاصلهٔ زمین تا ماه آغاز می‌شود و آن‌قدر از زمین دور می‌شویم که حتی کهکشان راه شیری هم کوچک به نظر می‌رسد."
        }
      },
      {
        url: "https://youtu.be/zR3Igc3Rhfg",
        en: {
          title: "To Scale: The Solar System",
          text: "The first scale model of the solar system with complete planetary orbits, illustrating our true place in the universe."
        },
        fa: {
          title: "منظومهٔ شمسی در مقیاس واقعی",
          text: "نخستین مدل مقیاس‌دار منظومهٔ شمسی با مدار کامل سیاره‌ها که جایگاه واقعی ما را در جهان هستی نشان می‌دهد."
        }
      },
      {
        url: "https://youtu.be/02Kgf9dCgME",
        en: {
          title: "Universe Size Comparison 2020",
          text: "From the smallest measurable distance to the potentially infinite universe, Alex Evett compares the size of almost everything in between."
        },
        fa: {
          title: "مقایسهٔ اندازه‌ها در جهان هستی ۲۰۲۰",
          text: "الکس اِوِت از کوچک‌ترین فاصلهٔ قابل اندازه‌گیری تا جهانِ شاید بی‌انتها پیش می‌رود و اندازهٔ تقریباً هر چیزی را در این میان مقایسه می‌کند."
        }
      }
    ]
  },
  {
    en: "Iran", fa: "ایران",
    layout: "videos",
    entries: [
      {
        url: "https://youtu.be/rWf5LgZ8MyM",
        en: {
          title: "0–100 Years in Iran",
          text: "101 portraits of “ordinary” Iranian citizens saying nothing but the number of their age."
        },
        fa: {
          title: "از صفر تا صد سالگی در ایران",
          text: "۱۰۱ پرتره از شهروندان «عادی» ایران که فقط عدد سنشان را می‌گویند."
        }
      },
      {
        url: "https://youtu.be/CYoa9hI3CXg",
        en: {
          title: "Rick Steves’ Iran",
          text: "In this one-hour travel special, Rick Steves visits Iran’s ancient monuments and meets Iranians in the capital and in a village."
        },
        fa: {
          title: "ایران از نگاه ریک استیوز",
          text: "ریک استیوز در این سفرنامهٔ یک‌ساعته از بناهای باستانی ایران دیدن می‌کند و با مردم پایتخت و یکی از روستاهای ایران آشنا می‌شود."
        }
      },
      {
        url: "https://youtu.be/rtELk8S3dhU",
        standardCover: true,
        en: {
          title: "Rick Steves’ Lectures: Iran",
          text: "Rick describes his experience traveling through Iran and filming his one-hour TV special “Rick Steves’ Iran.”"
        },
        fa: {
          title: "سخنرانی ریک استیوز دربارهٔ ایران",
          text: "ریک از تجربهٔ سفر به ایران و فیلم‌برداری برنامهٔ تلویزیونی یک‌ساعتهٔ «ایران از نگاه ریک استیوز» می‌گوید."
        }
      }
    ]
  }
];
