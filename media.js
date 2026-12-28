// These IDs form the section URLs. Add text, photos or films to the blocks in each language.
const mediaSections = [
  {
    id: "cinema",
    en: { label: "Cinema", blocks: [
      "Like most people, I've watched countless movies and series, so it was difficult to narrow it down to a few favorites. I also tried my best to choose titles that most people can connect with and learn something meaningful from."
    ] },
    fa: { label: "سینما", blocks: [
      "مثل بیشتر مردم، فیلم‌ها و سریال‌های بی‌شماری دیده‌ام و برایم سخت بود که فقط چند مورد از محبوب‌ترین‌هایشان را انتخاب کنم. همچنین تمام تلاشم را کردم تا آثاری را انتخاب کنم که بیشتر مردم بتوانند با آن‌ها ارتباط برقرار کنند و نکتهٔ ارزشمندی از آن‌ها یاد بگیرند."
    ] }
  },
  {
    id: "educational",
    en: { label: "Educational", blocks: [
      "Throughout my studies, the most common issue I noticed among my peers was a lack of interest and motivation to study certain topics. Without the following videos, I would have much less curiosity when learning new things."
    ] },
    fa: { label: "آموزشی", blocks: [
      "در طول تحصیلم، رایج‌ترین مشکلی که در بین هم‌کلاسی‌هایم دیدم، نداشتن علاقه و انگیزه برای مطالعهٔ بعضی از موضوعات بود. اگر ویدیوهای زیر را ندیده بودم، هنگام یادگیری چیزهای تازه کنجکاوی بسیار کمتری داشتم."
    ] }
  },
  {
    id: "interesting",
    en: { label: "Interesting", blocks: [
      "These are some of the most interesting videos I found on YouTube over the years. Their topics are not directly related, but there are many common themes between them."
    ] },
    fa: { label: "جالب", blocks: [
      "این‌ها چند تا از جالب‌ترین ویدیوهایی هستند که در طول سال‌ها در یوتیوب پیدا کرده‌ام. موضوعاتشان ارتباط مستقیمی با هم ندارند، اما درون‌مایه‌های مشترک زیادی دارند."
    ] }
  },
  { id: "games", en: { label: "Games" }, fa: { label: "بازی‌ها" } }
];

// A named group has a films array. Standalone titles go directly in the list.
const cinemaEntries = [
  {
    en: "Films by Majid Majidi", fa: "فیلم‌های مجید مجیدی",
    films: [
      {
        en: "Children of Heaven", fa: "بچه‌های آسمان",
        file: "children-of-heaven", width: 500, height: 733,
        url: "https://www.imdb.com/title/tt0118849/",
        description: {
          en: "When Ali loses his sister Zahra’s shoes, they find a way to keep it a secret. Zahra wears his sneakers to school each morning, then races home so Ali can wear them to his afternoon classes.",
          fa: "وقتی علی کفش‌های خواهرش زهرا را گم می‌کند، با هم راهی پیدا می‌کنند تا پدر و مادرشان بویی نبرند. زهرا صبح‌ها با کتانی‌های علی به مدرسه می‌رود و بعد با عجله برمی‌گردد تا علی هم با همان کفش‌ها به کلاس‌های بعدازظهرش برسد."
        }
      },
      {
        en: "The Color of Paradise", fa: "رنگ خدا",
        file: "the-color-of-paradise", width: 584, height: 846,
        url: "https://www.imdb.com/title/tt0191043/",
        description: {
          en: "Eight-year-old Mohammad, who is blind, returns to his village for the summer. While he delights in the sounds and textures of the countryside, his father worries that having a blind son will hurt his chances of remarrying.",
          fa: "محمد، پسربچهٔ نابینای هشت‌ساله، برای تعطیلات تابستان به روستایش برمی‌گردد. او از شنیدن صداهای طبیعت و لمس دنیای اطرافش لذت می‌برد، اما پدرش نگران است که نابینایی محمد مانعی برای ازدواج دوباره‌اش باشد."
        }
      },
      {
        en: "The Song of Sparrows", fa: "آواز گنجشک‌ها",
        file: "the-song-of-sparrows", width: 687, height: 1000,
        url: "https://www.imdb.com/title/tt0997246/",
        description: {
          en: "After losing his job at an ostrich farm, Karim goes to Tehran to get his daughter’s hearing aid repaired. A stranger pays him for a ride on his motorcycle, and Karim sees a new way to earn a living.",
          fa: "کریم پس از اخراج از مزرعهٔ پرورش شترمرغ، برای تعمیر سمعک دخترش به تهران می‌رود. در راه، غریبه‌ای را سوار موتورش می‌کند و همین اتفاق راه تازه‌ای برای تأمین مخارج خانواده پیش پایش می‌گذارد."
        }
      },
      {
        en: "The Willow Tree", fa: "بید مجنون",
        file: "the-willow-tree", width: 683, height: 1024,
        url: "https://www.imdb.com/title/tt0415607/",
        description: {
          en: "Youssef, a professor who has been blind since childhood, regains his sight after surgery. Back in Tehran, he begins to question the life he once loved.",
          fa: "یوسف، استاد دانشگاهی که از کودکی نابینا بوده، با عمل جراحی بینایی‌اش را به دست می‌آورد. پس از بازگشت به تهران، به زندگی‌ای که روزی دوستش داشت به دیدهٔ تردید نگاه می‌کند."
        }
      },
      {
        en: "Baran", fa: "باران",
        file: "baran", width: 500, height: 733,
        url: "https://www.imdb.com/title/tt0233841/",
        description: {
          en: "At a construction site in Tehran, 17-year-old Latif resents Rahmat, the young Afghan worker who takes his job. When Latif discovers Rahmat’s secret, his resentment turns to love.",
          fa: "لطیف، کارگر هفده‌سالهٔ ساختمانی در تهران، از رحمت، کارگر جوان افغانستانی که جایش را گرفته، دل خوشی ندارد. اما وقتی به راز رحمت پی می‌برد، دلخوری‌اش جای خود را به عشق می‌دهد."
        }
      }
    ]
  },
  {
    en: "The Chorus", fa: "همسرایان",
    file: "the-chorus", width: 390, height: 520,
    url: "https://www.imdb.com/title/tt0372824/",
    description: {
      en: "In 1949, music teacher Clément Mathieu takes a job at a boys’ boarding school in France. Troubled by the headmaster’s harsh punishments, he starts a choir to reach the boys.",
      fa: "در سال ۱۹۴۹، کلمان ماتیو، معلم موسیقی، در مدرسه‌ای شبانه‌روزی و پسرانه در فرانسه مشغول به کار می‌شود. او که از تنبیه‌های سخت‌گیرانهٔ مدیر دل‌خوشی ندارد، برای نزدیک شدن به بچه‌ها یک گروه همسرایی تشکیل می‌دهد."
    }
  },
  {
    en: "Jaadugar: A Witch in Mongolia", fa: "جادوگر در مغولستان",
    file: "jaadugar", width: 707, height: 1000,
    url: "https://www.imdb.com/title/tt39281887/",
    website: "https://anime-jaadugar.com/en/",
    description: {
      en: "Taken captive by the Mongols in the 13th century, Sitara uses her education to gain a place at the royal court. There she meets Töregene, a woman who shares her desire for revenge.",
      fa: "در قرن سیزدهم، ستاره به اسارت مغول‌ها درمی‌آید. او به کمک دانشش راهی به دربار پیدا می‌کند و آنجا با تورگنه آشنا می‌شود، زنی که مثل خودش در فکر انتقام است."
    }
  },
  {
    en: "The Little Prince", fa: "شازده کوچولو",
    file: "the-little-prince", width: 500, height: 680,
    url: "https://www.imdb.com/title/tt1754656/",
    description: {
      en: "A little girl’s mother has planned every minute of her summer. Then the aviator next door tells her about a little prince he once met in the desert.",
      fa: "مادری برای تک‌تک لحظه‌های تابستان دختر کوچکش برنامه ریخته است. اما خلبان پیر همسایه با تعریف کردن قصهٔ شازده کوچولویی که روزی در صحرا دیده، برنامه‌های او را به هم می‌ریزد."
    }
  },
  {
    en: "The Lizard", fa: "مارمولک",
    file: "the-lizard", width: 544, height: 800,
    url: "https://www.imdb.com/title/tt0416960/",
    description: {
      en: "Reza, a thief, escapes from prison disguised as a cleric. His plan gets complicated when the people of a small town welcome him as the new leader of their mosque.",
      fa: "رضا مارمولک، دزدی که با لباس روحانیت از زندان فرار کرده، به شهری کوچک می‌رسد. اهالی شهر او را با پیش‌نماز جدید مسجدشان اشتباه می‌گیرند و به استقبالش می‌روند."
    },
    note: {
      en: "I put The Lizard last because I think its humor comes across best to Iranian audiences. It’s an outstanding film that won the [Golden Zenith] for Best Film from Asia at the Montréal World Film Festival. Among the most widely watched Iranian movies, it currently has the highest rating on [IMDb].",
      fa: "مارمولک را آخر گذاشتم چون فکر می‌کنم مخاطبان ایرانی بهتر با طنزش ارتباط برقرار می‌کنند. به نظرم فیلم فوق‌العاده‌ای است. مارمولک [جایزهٔ زنیت طلایی] بهترین فیلم آسیایی را از جشنوارهٔ جهانی فیلم مونترآل گرفت و در حال حاضر در میان پربیننده‌ترین فیلم‌های ایرانی در {IMDb} [بالاترین امتیاز] را دارد."
    }
  }
];

const lizardAward = "https://www.imdb.com/title/tt0416960/awards/";
const iranianFeatureRatings = "https://www.imdb.com/search/title/?countries=ir&num_votes=10000%2C&sort=user_rating%2Cdesc&title_type=feature";
const cinemaLinks = {
  "Golden Zenith": lizardAward, "جایزهٔ زنیت طلایی": lizardAward,
  "IMDb": iranianFeatureRatings, "بالاترین امتیاز": iranianFeatureRatings
};

const gamePage = {
  en: {
    intro: "Even though I don't have as much time to play games anymore, I found much joy and value in the following titles. They taught me not only the importance of creativity and thinking outside the box but also how to persevere when faced with a difficult task. It's also important to mention that all of these games have excellent stories that are independent from their problem-solving\u00a0aspects.",
    closing: "All the main titles except the first one are available on mobile devices. This is not a coincidence, as I grew up without a PC. Nonetheless, the value of each title stands even if you compare it to PC-exclusive titles."
  },
  fa: {
    intro: "با اینکه دیگر به اندازهٔ گذشته برای بازی کردن وقت ندارم، از بازی‌های زیر خیلی لذت بردم و چیزهای ارزشمندی یاد گرفتم. این بازی‌ها نه‌تنها اهمیت خلاقیت و فکر کردن خارج از چارچوب را به من آموختند، بلکه یادم دادند وقتی با کاری دشوار روبه‌رو می‌شوم، دست از تلاش نکشم. نکتهٔ مهم دیگر این است که همهٔ این بازی‌ها، فارغ از جنبهٔ حل مسئله، داستان‌های فوق‌العاده‌ای دارند.",
    closing: "همهٔ بازی‌های اصلی این فهرست به‌جز مورد اول روی گوشی هم در دسترس‌اند. این اتفاقی نیست، چون من بدون کامپیوتر بزرگ شدم. با این همه، حتی اگر هر یک از این بازی‌ها را با بازی‌هایی مقایسه کنید که فقط برای کامپیوتر عرضه شده‌اند، باز هم چیزی از ارزش آن کم نمی‌شود."
  }
};

// Square brackets in the text turn the enclosed words into links.
const article41148 = "https://medium.com/@hermes_fang/41148-best-indie-game-of-iran-gorgeous-and-strange-cinematic-experience-b2bac1bc047c";
const gameLinks = {
  "Portal Stories: Mel": "https://store.steampowered.com/app/317400/Portal_Stories_Mel/",
  "Portal Reloaded": "https://store.steampowered.com/app/1255980/Portal_Reloaded/",
  "Portal: Revolution": "https://store.steampowered.com/app/601360/Portal_Revolution/",
  "Aperture Tag": "https://store.steampowered.com/app/280740/Aperture_Tag_The_Paint_Gun_Testing_Initiative/",
  "Thinking with Time Machine": "https://store.steampowered.com/app/286080/Thinking_with_Time_Machine/",
  "The Room VR: A Dark Matter": "https://www.fireproofgames.com/games/the-room-vr-a-dark-matter",
  "Machinarium 2": "https://amanita-design.net/games/machinarium2.html",
  "Amanita Design": "https://amanita-design.net/",
  "many other games": "https://amanita-design.net/games.html",
  "بازی‌های بسیار دیگری": "https://amanita-design.net/games.html",
  "Samorost 3": "https://amanita-design.net/games/samorost3.html",
  "CHUCHEL": "https://amanita-design.net/games/chuchel.html",
  "Monument Valley 3": "https://ustwogames.co.uk/our-games/monument-valley-3/",
  "Inside": "https://playdead.com/games/inside/",
  "best game": article41148,
  "بهترین بازی‌ای": article41148
};

// The order here is also the order of the pictures within each set.
const gameEntries = [
  {
    en: {
      heading: "Portal 1 & 2",
      text: "If you want more, in decreasing order of difficulty and entertainment, see [Portal Stories: Mel], [Portal Reloaded], [Portal: Revolution], [Aperture Tag], and [Thinking with Time Machine]."
    },
    fa: {
      heading: "پورتال ۱ و ۲",
      text: "اگر بازی‌های بیشتری می‌خواهید، سراغ [Portal Stories: Mel]، [Portal Reloaded]، [Portal: Revolution]، [Aperture Tag] و [Thinking with Time Machine] بروید. این مادها را از نظر سختی و سرگرم‌کنندگی به‌ترتیب نزولی آورده‌ام."
    },
    images: [
      { file: "portal", title: "Portal", url: "https://store.steampowered.com/app/400/" },
      { file: "portal-2", title: "Portal 2", url: "https://store.steampowered.com/app/620/" }
    ]
  },
  {
    en: {
      heading: "The Room Series",
      text: "There's also a follow-up title for VR called [The Room VR: A Dark Matter].\nI\u00a0haven't tried it, but it looks quite interesting."
    },
    fa: {
      heading: "مجموعهٔ روم",
      text: "در ادامهٔ این مجموعه، بازی دیگری هم به نام [The Room VR: A Dark Matter] برای واقعیت مجازی ساخته شده است. هنوز امتحانش نکرده‌ام، اما خیلی جالب به نظر می‌رسد."
    },
    images: [
      { file: "the-room", title: "The Room", url: "https://store.steampowered.com/app/288160/" },
      { file: "the-room-two", title: "The Room Two", url: "https://store.steampowered.com/app/425580/" },
      { file: "the-room-three", title: "The Room Three", url: "https://store.steampowered.com/app/456750/" },
      { file: "the-room-4-old-sins", title: "The Room 4: Old Sins", url: "https://store.steampowered.com/app/1361320/" }
    ]
  },
  {
    en: {
      heading: "Machinarium",
      text: "[Machinarium 2] comes out in 2027, and I'm excited to try it. [Amanita Design], the company behind this game, has made [many other games]. I've only tried [Samorost 3] and [CHUCHEL], but the others look great too."
    },
    fa: {
      heading: "ماشیناریوم",
      text: "[Machinarium 2] در سال ۲۰۲۷ منتشر می‌شود و بی‌صبرانه منتظرم امتحانش کنم. شرکت [Amanita Design]، سازندهٔ این بازی، [بازی‌های بسیار دیگری] هم ساخته است. از بین آن‌ها فقط [Samorost 3] و [CHUCHEL] را امتحان کرده‌ام، اما بقیه هم عالی به نظر می‌رسند."
    },
    images: [
      { file: "machinarium", title: "Machinarium", url: "https://store.steampowered.com/app/40700/" }
    ]
  },
  {
    en: {
      heading: "Fran Bow and Little Misfortune",
      text: "These are two distinct titles, but I put them together as they are made by the same company. Both are unique and have excellent stories on their own."
    },
    fa: {
      heading: "فرن بو و لیتل میس‌فورچن",
      text: "این‌ها دو بازی جدا از هم هستند، اما چون هر دو را یک شرکت ساخته، آن‌ها را کنار هم گذاشتم. هر کدام به‌تنهایی منحصربه‌فرد است و داستان فوق‌العاده‌ای دارد."
    },
    images: [
      { file: "fran-bow", title: "Fran Bow", url: "https://store.steampowered.com/app/362680/" },
      { file: "little-misfortune", title: "Little Misfortune", url: "https://store.steampowered.com/app/714120/" }
    ]
  },
  {
    en: {
      heading: "Monument Valley 1 & 2",
      text: "There's also [Monument Valley 3], but I haven't tried it. If you enjoyed the first two games, it's worth checking it out."
    },
    fa: {
      heading: "مانیومنت ولی ۱ و ۲",
      text: "[Monument Valley 3] هم منتشر شده، اما هنوز امتحانش نکرده‌ام. اگر از دو بازی اول لذت بردید، ارزشش را دارد که به این یکی هم نگاهی بیندازید."
    },
    images: [
      { file: "monument-valley", title: "Monument Valley", url: "https://store.steampowered.com/app/1927720/" },
      { file: "monument-valley-2", title: "Monument Valley 2", url: "https://store.steampowered.com/app/1927740/" }
    ]
  },
  {
    en: {
      heading: "Limbo",
      text: "The company behind this title has made one other game called [Inside], and although I haven't tried it yet, it looks like a great title."
    },
    fa: {
      heading: "لیمبو",
      text: "شرکت سازندهٔ این بازی فقط یک بازی دیگر به نام [Inside] ساخته است. با اینکه هنوز امتحانش نکرده‌ام، به نظر می‌رسد بازی فوق‌العاده‌ای باشد."
    },
    images: [
      { file: "limbo", title: "LIMBO", url: "https://store.steampowered.com/app/48000/" }
    ]
  },
  {
    en: {
      heading: "The Silent Age",
      text: "One of the first games I ever played, with a great unexpected story."
    },
    fa: {
      heading: "عصر سکوت",
      text: "یکی از اولین بازی‌هایی که در عمرم بازی کردم، با داستانی فوق‌العاده و غیرمنتظره."
    },
    images: [
      { file: "the-silent-age", title: "The Silent Age", url: "https://store.steampowered.com/app/352520/" }
    ]
  },
  {
    en: {
      heading: "41148",
      text: "Arguably the [best game] made by a solo Iranian developer."
    },
    fa: {
      heading: "۴۱۱۴۸",
      text: "شاید [بهترین بازی‌ای] باشد که یک بازی‌ساز ایرانی به‌تنهایی ساخته است."
    },
    images: [
      { file: "41148", ext: "webp", title: "41148", url: "https://cafebazaar.ir/app/com.FanaeiGameStudio.Game41148", width: 1713, height: 964 }
    ]
  }
];
