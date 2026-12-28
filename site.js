(() => {
  "use strict";

  // Resolve local assets relative to the site scripts.
  const assetBase = new URL(".", document.currentScript.src);
  const asset = path => new URL(path, assetBase).href;
  const $ = (selector) => document.querySelector(selector);
  const root = document.documentElement;
  const index = $("#index");
  const trigger = $("#trigger");
  const nav = $("#sections");
  const page = $("#page");
  const main = $("#main");
  const utilities = $(".utilities");
  const languages = $(".languages");
  const themeButton = $("#theme-switch");
  const themeColor = $('meta[name="theme-color"]');
  const favicon = $('link[rel="icon"]');
  const rosette = favicon.href;
  const viewer = $("#photo-viewer");
  const courseDialog = $("#course-dialog");
  const courseScroll = $(".course-scroll");
  const courseClose = $(".close-courses");
  const selectedCourses = courseSubjects.flatMap(group => group.courses)
    .filter(course => selectedCourseCodes.includes(course.code));
  const skip = $(".skip");
  const compact = matchMedia("(max-width: 48rem), (hover: none) and (pointer: coarse)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const byID = new Map(sections.map(section => [section.id, section]));
  const mediaByID = new Map(mediaSections.map(section => [section.id, section]));
  const oldTopics = new Map([
    ["movies", "cinema"], ["series", "cinema"],
    ["documentaries", "educational"], ["videos", "interesting"]
  ]);
  const menuLinks = new Map();
  const openingLanguage = root.lang;
  function savePreference(key, value) {
    try { localStorage.setItem(key, String(value)); } catch { /* Storage is optional. */ }
  }
  function readPin() {
    try { return localStorage.getItem("indexPinned") === "true"; }
    catch { return false; }
  }
  let pinned = readPin();
  let language = openingLanguage;
  let current = "home";
  let open = false;
  let keyboard = false;
  let lastPointer = "";
  let routeVersion = 0;

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  // Optional hyphenation for long words on browsers without an English dictionary.
  // Markers only affect wrapping. Copy, selection and link destinations stay intact.
  const syllables = new Map(`
    multi-cultural-ism techno-logically trans-formations back-propa-gation
    sub-post-masters modern-ization enter-tainment mathe-matician archi-tecture
    con-struction intelli-gence pro-fessional intro-ductory surveil-lance
    relation-ship cata-strophic info-graphics distri-bution high-lighting
    illus-trating under-ground inde-pendent back-grounds signifi-cant country-side
    punish-ments compli-cated out-standing coinci-dence nonethe-less docu-mentary
    mathe-matics experi-ments founda-tions destruc-tion environ-ment per-spective
    unre-lenting fulfill-ment elec-tronics grand-father poten-tially meaning-ful
    through-out moti-vation espe-cially histor-ical inter-acted experi-ence
    univer-sity motor-cycle resent-ment head-master decreas-ing diffi-culty
    unex-pected impor-tance creativ-ity arti-ficial anima-tions dis-covered
    algo-rithms intro-duces scien-tific extinc-tion reflec-tion inequal-ity
    differ-ence percep-tion infec-tions every-thing count-less some-thing
    follow-ing curi-osity child-hood build-ings educa-tion diver-sity differ-ent
    knowl-edge after-noon dis-guised audi-ences excel-lent impor-tant avail-able
    exclu-sive devel-oped inter-view cer-tainly anima-tion ordi-nary
  `.trim().split(/\s+/).map(word => [word.replaceAll("-", ""), word.split("-")]));

  function markBreaks(block) {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.parentElement.closest("a, bdi") && /[a-z]{8}/i.test(node.data)) texts.push(node);
    }
    for (const node of texts) {
      const parts = [];
      let from = 0;
      for (const word of node.data.matchAll(/[A-Za-z]{8,}/g)) {
        const syllable = syllables.get(word[0].toLowerCase());
        if (!syllable) continue;
        let pos = word.index;
        for (const piece of syllable.slice(0, -1)) {
          pos += piece.length;
          const marker = el("span", "", "discretionary");
          marker.setAttribute("aria-hidden", "true");
          parts.push(node.data.slice(from, pos), marker);
          from = pos;
        }
      }
      if (parts.length) node.replaceWith(...parts, node.data.slice(from));
    }
  }
  const prepared = new WeakSet();

  // Keep paragraph edges aligned. If the browser leaves a large gap, try nearby
  // line breaks with a small change in spacing. Never track joined Persian letters.
  function fitProse() {
    const resume = current === "resume";
    if (current === "home" || current === "contact") return;
    const paragraphs = page.querySelectorAll("p, .research .resume-points li");
    const range = document.createRange();
    function widest(block) {
      const style = getComputedStyle(block);
      if (style.textAlign !== "justify") return 0;
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      let node, max = 0;
      while ((node = walker.nextNode())) {
        for (const space of node.data.matchAll(/[ \u00a0]/g)) {
          range.setStart(node, space.index);
          range.setEnd(node, space.index + 1);
          max = Math.max(max, range.getBoundingClientRect().width);
        }
      }
      if (block.classList.contains("series-lead") && style.display === "block") {
        // Keep the continuation level with the lower edge of the cover.
        const lines = Math.round(block.offsetHeight / parseFloat(style.lineHeight));
        if (lines !== 5) return 4 + Math.abs(5 - lines);
        const last = block.lastChild;
        const pair = last?.data?.match(/\S+\s+\S+$/);
        if (pair) {
          range.setStart(last, pair.index);
          range.setEnd(last, last.length);
          if (range.getClientRects().length > 1) return 4;
        }
      }
      return max / parseFloat(style.fontSize);
    }

    if (resume) {
      // The resume has a separate measure for its research bullets.
      const items = [...paragraphs];
      if (courseDialog.open) items.push($(".course-resources"));
      for (const item of items) item.removeAttribute("data-natural-spacing");
      const loose = items.filter(item => widest(item) > (item.closest(".research") ? .76 : .54));
      for (const item of loose) item.setAttribute("data-natural-spacing", "");
      return;
    }

    for (const node of page.querySelectorAll("[data-fit]")) node.removeAttribute("data-fit");
    for (const node of page.querySelectorAll("[data-hyphenate]")) node.removeAttribute("data-hyphenate");
    let trials = [];
    for (const paragraph of paragraphs) {
      const lead = paragraph.querySelector(".series-lead");
      const blocks = lead && getComputedStyle(lead).display === "block"
        ? [lead, paragraph.querySelector(".series-below")] : [paragraph];
      for (const node of blocks) {
        const score = widest(node);
        if (score > .54) trials.push({ node, score, best: "" });
      }
    }
    // Measure in batches, preferring normal spacing and whole words.
    const fits = ["tight", "loose", "tighter", "looser"];
    function compare(active, fit, hyphenate) {
      for (const { node } of active) {
        node.dataset.fit = fit;
        node.toggleAttribute("data-hyphenate", hyphenate);
      }
      for (const row of active) {
        const score = widest(row.node) + (hyphenate ? .10 : 0);
        if (score + .015 < row.score) Object.assign(row, { score, best: fit, hyphenate });
      }
    }
    for (const fit of fits) compare(trials.filter(row => row.score > .54), fit, false);
    if (language === "en") {
      const wide = trials.filter(row => row.score > .72);
      for (const { node } of wide) {
        const p = node.closest("p");
        if (!prepared.has(p)) {
          markBreaks(p);
          prepared.add(p);
        }
      }
      const candidates = wide.filter(({ node }) => node.querySelector(".discretionary"));
      for (const fit of ["", ...fits]) {
        compare(candidates.filter(row => row.score > .65), fit, true);
      }
    }
    for (const { node, best, hyphenate } of trials) {
      if (best) node.dataset.fit = best;
      else node.removeAttribute("data-fit");
      node.toggleAttribute("data-hyphenate", !!hyphenate);
    }
  }

  let spacingFrame = 0;
  function queueProseFit() {
    if (spacingFrame) return;
    spacingFrame = requestAnimationFrame(() => {
      spacingFrame = 0;
      fitProse();
    });
  }
  addEventListener("resize", queueProseFit);
  document.fonts?.addEventListener("loadingdone", queueProseFit);

  // Fragment links work on GitHub Pages and directly from a local file.
  function href(id, lang = language) {
    return lang === "fa" ? "#fa/" + id : "#" + id;
  }
  function readLocation() {
    const fragment = location.hash.slice(1);
    const fa = fragment.startsWith("fa/");
    const path = fa ? fragment.slice(3) : fragment;
    let [id, topic] = path.split("/");
    // Preserve shared links when a section is renamed.
    if (id === "school") id = "education";
    if (id === "journey" || id === "values") id = "background";
    if (id === "cv") id = "resume";
    id = oldTopics.get(id) || id;
    topic = oldTopics.get(topic) || topic;
    if (mediaByID.has(id)) [id, topic] = ["media", id];
    if (id === "media" && !mediaByID.has(topic)) topic = "cinema";
    const lang = !fragment ? openingLanguage : fa ? "fa" : "en";
    return { lang, id: byID.has(id) ? id : "home", topic: id === "media" ? topic : null };
  }
  for (const section of sections) {
    const link = el("a");
    link.dataset.id = section.id;
    menuLinks.set(section.id, link);
    nav.append(link);
  }

  function updateMenuLabels() {
    const labels = siteCopy[language];
    const text = compact.matches && open ? labels.close : labels.index;
    $("#index-label").textContent = text;
    trigger.setAttribute("aria-expanded", String(open));
    if (compact.matches) {
      trigger.removeAttribute("aria-pressed");
      trigger.removeAttribute("title");
    } else {
      trigger.setAttribute("aria-pressed", String(pinned));
      trigger.title = pinned ? labels.unpin : labels.pin;
    }
  }

  function setOpen(next) {
    open = next || (pinned && !compact.matches);
    const modal = compact.matches && open;
    index.classList.toggle("is-open", open);
    document.body.classList.toggle("drawer-open", modal);
    nav.inert = !open;
    main.inert = modal;
    utilities.inert = modal;
    skip.inert = modal;
    updateMenuLabels();
    if (open) {
      const active = menuLinks.get(current);
      if (active && nav.scrollHeight > nav.clientHeight) {
        nav.scrollTop = active.offsetTop - nav.offsetTop - nav.clientHeight / 2;
      }
    }
  }

  function dismiss(restoreFocus) {
    if (restoreFocus) trigger.focus({ preventScroll: true });
    setOpen(false);
  }

  // Mirroring the page can place the index beneath a stationary pointer.
  // Open on actual mouse movement, not on that layout change.
  index.addEventListener("pointermove", event => {
    if (!open && !compact.matches && event.pointerType === "mouse") setOpen(true);
  });
  index.addEventListener("pointerleave", event => {
    if (compact.matches || event.pointerType !== "mouse") return;
    if (!keyboard || !index.contains(document.activeElement)) setOpen(false);
  });
  document.addEventListener("pointerdown", event => {
    keyboard = false;
    lastPointer = event.pointerType;
    if (open && !index.contains(event.target) && (compact.matches || !pinned)) setOpen(false);
  }, true);
  document.addEventListener("keydown", event => {
    keyboard = true;
    if (courseDialog.open || viewer.open) return;
    if (event.key === "Escape" && open && (compact.matches || !pinned || index.contains(event.target))) {
      event.preventDefault();
      dismiss(true);
    }
  }, true);
  index.addEventListener("focusin", () => {
    if (!compact.matches && keyboard) setOpen(true);
  });
  index.addEventListener("focusout", event => {
    if (!compact.matches && !index.contains(event.relatedTarget) && keyboard) setOpen(false);
  });
  trigger.addEventListener("click", event => {
    const keyPress = event.detail === 0;
    if (compact.matches) {
      setOpen(!open);
    } else {
      pinned = !pinned;
      savePreference("indexPinned", pinned);
      setOpen(pinned || (lastPointer === "mouse" && !keyPress && index.matches(":hover")));
    }
    if (open && keyPress) menuLinks.get(current).focus();
  });
  index.addEventListener("keydown", event => {
    const links = [...menuLinks.values()];
    const i = links.indexOf(event.target);
    if (event.key === "Tab" && open && compact.matches) {
      if (event.shiftKey && event.target === trigger) {
        event.preventDefault();
        links.at(-1).focus();
      } else if (!event.shiftKey && i === links.length - 1) {
        event.preventDefault();
        trigger.focus();
      }
    }
    const destinations = {
      ArrowDown: (i + 1) % links.length,
      ArrowUp: i <= 0 ? links.length - 1 : i - 1,
      Home: 0,
      End: links.length - 1
    };
    if (Object.hasOwn(destinations, event.key)) {
      event.preventDefault();
      setOpen(true);
      links[destinations[event.key]].focus();
    }
  });
  compact.addEventListener("change", () => dismiss(nav.contains(document.activeElement)));
  skip.addEventListener("click", event => {
    event.preventDefault();
    main.focus();
    window.scrollTo(0, 0);
  });
  nav.addEventListener("click", event => {
    const a = event.target.closest("a");
    if (!a || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (compact.matches || keyboard || lastPointer === "touch") {
      setOpen(false);
      main.focus({ preventScroll: true });
    }
    if (a.hash === location.hash) window.scrollTo(0, 0);
  });

  // Keep the same topic when switching writing direction.
  languages.addEventListener("click", event => {
    const lang = event.target.dataset.lang;
    if (lang !== "en" && lang !== "fa") return;
    savePreference("language", lang);
    const route = readLocation();
    const path = route.topic ? "media/" + route.topic : route.id;
    if (lang !== route.lang) location.hash = href(path, lang);
  });

  function updateThemeControls() {
    const labels = siteCopy[language];
    const action = root.dataset.theme === "light" ? labels.dark : labels.light;
    themeButton.setAttribute("aria-label", action);
    themeButton.title = action;
    themeColor.content = root.dataset.theme === "light" ? "#FAF4E9" : "#201B16";
    const icon = rosette + (root.dataset.theme === "dark" ? "#night" : "");
    if (favicon.href !== icon) favicon.href = icon;
  }

  themeButton.addEventListener("click", () => {
    // Enable the crossfade on user input only, never on first paint.
    root.classList.add("theme-motion");
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    savePreference("theme", root.dataset.theme);
    updateThemeControls();
  });

  function educationList() {
    const lang = language;
    const container = el("div", "", "education");
    for (const level of education) {
      const group = el("section");
      const schools = el("ul");
      for (const school of level.schools) {
        const { name, place, grades, degree } = school[lang];
        const item = el("li");
        const header = el("div", "", "school-heading");
        header.append(el("h3", name));
        if (degree || grades) {
          header.append(el("span", degree || grades, degree ? "study-level degree" : "study-level"));
        }
        const details = el("div", "", "school-details");
        const link = siteLink("", school.url || school.map);
        if (school.url) {
          link.textContent = school.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
          link.dir = "ltr";
        } else {
          link.textContent = siteCopy[lang].map;
          link.setAttribute("aria-label", link.textContent + " · " + name);
        }
        details.append(el("span", place), " ", link);
        item.append(header, details);
        schools.append(item);
      }
      group.append(el("h2", level[lang]), schools);
      container.append(group);
    }
    return container;
  }

  viewer.addEventListener("click", () => viewer.close());
  function photoButton(block) {
    const enlarge = el("button");
    enlarge.type = "button";
    enlarge.setAttribute("aria-haspopup", "dialog");
    enlarge.setAttribute("aria-label", siteCopy[language].enlarge + " · " + block.alt);
    const image = el("img");
    image.src = asset(block.photo);
    image.width = block.width || 1536;
    image.height = block.height || 2048;
    image.alt = block.alt;
    image.decoding = "async";
    const frame = el("span", "", "photo-frame");
    if (block.crop) {
      // Preserve the selected detail when enlarging or switching text direction.
      const { width, height, zoom, x, y } = block.crop;
      frame.classList.add("photo-crop");
      frame.style.setProperty("--ratio", width / height);
      frame.style.setProperty("--detail-width", block.height / zoom * width / height + "px");
      image.style.height = zoom * 100 + "%";
      image.style.transform = "translate(-" + x + "%, -" + y + "%)";
    }
    frame.append(image);
    enlarge.append(frame);
    enlarge.addEventListener("click", () => {
      viewer.setAttribute("aria-label", block.alt);
      viewer.querySelector("button").setAttribute("aria-label", siteCopy[language].closePhoto);
      viewer.querySelector(".photo-frame").replaceWith(frame.cloneNode(true));
      viewer.showModal();
    });
    return enlarge;
  }

  // These controls move focus within Background without changing the section hash.
  function noteJump(target) {
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "center", behavior: still.matches ? "instant" : "smooth" });
  }

  function backgroundContent(reading, paragraphs, lang) {
    const labels = photoLabels[lang];
    const footer = el("footer", "", "photo-notes");
    const notes = el("ol");
    footer.append(el("h2", labels.heading), notes);
    for (const [i, text] of paragraphs.entries()) {
      reading.append(richText("p", text, yazdLinks));
      const photos = yazdGalleries[i];
      if (!photos?.length) continue;
      const gallery = el("div", "", "yazd-gallery");
      let row;
      for (const [j, photo] of photos.entries()) {
        // Only the opening pair of windcatcher photographs shares a row.
        if (i !== 0 || j !== 1) {
          row = el("div", "", "photo-row");
          gallery.append(row);
        }
        const index = notes.childElementCount + 1;
        const number = index.toLocaleString(lang);
        const tile = el("div", "", "photo-tile");
        const size = photo.crop || photo;
        tile.style.flexGrow = size.width / size.height;
        const zoom = photoButton({ ...photo, alt: photo[lang].alt });
        const ref = el("button", number, "photo-ref");
        const note = el("li");
        const back = el("button", number, "photo-back");
        ref.type = back.type = "button";
        note.id = "photo-note-" + index;
        zoom.id = "photo-" + index;
        ref.setAttribute("aria-controls", note.id);
        ref.setAttribute("aria-label", labels.credit + " " + number);
        back.setAttribute("aria-controls", zoom.id);
        back.setAttribute("aria-label", labels.back + " " + number);
        ref.addEventListener("click", () => noteJump(back));
        back.addEventListener("click", () => noteJump(zoom));
        tile.append(zoom, ref);
        row.append(tile);

        const title = siteLink(photo[lang].title, photo.source, "photo-source");
        const byline = el("span", photo.author, "photo-byline");
        byline.lang = "en";
        byline.dir = "ltr";
        note.append(back, title, byline);
        notes.append(note);
      }
      reading.append(gallery);
    }
    if (notes.childElementCount) reading.append(footer);
  }

  function contentBlock(block) {
    if (typeof block === "string") return el("p", block);
    if (block.heading) return el("h2", block.heading);
    if (block.url) {
      const link = siteLink(block.url, block.url, "url");
      link.dir = "ltr";
      return link;
    }
    if (block.photo) {
      const figure = el("figure", "", "photo");
      figure.append(photoButton(block));
      if (block.caption) figure.append(el("figcaption", block.caption));
      return figure;
    }
    return el("div");
  }

  // Brackets link a known label. Braces isolate left-to-right text within a line.
  function richText(tag, text, links, className) {
    const node = el(tag, "", className);
    let start = 0;
    // Keep an opening parenthesis and trailing punctuation on the same line
    // as the reference, outside the link's underline and its writing direction.
    for (const match of text.matchAll(/(\()?(?:\[([^\]]+)\]|\{([^}]+)\})(\)?[.,:،؛!?؟]?)/g)) {
      const [, before = "", label, literal, after] = match;
      node.append(text.slice(start, match.index));
      if (literal || Object.hasOwn(links, label)) {
        const part = literal ? el("bdi", literal) : siteLink(label, links[label]);
        if (literal || /^[A-Za-z]/.test(label)) {
          part.lang = "en";
          part.dir = "ltr";
        }
        if (before || after) {
          const ref = el("span", "", "inline-ref");
          ref.append(before, part, after);
          node.append(ref);
        } else node.append(part);
      } else node.append(before, label, after);
      start = match.index + match[0].length;
    }
    node.append(text.slice(start));
    return node;
  }

  function courseList(courses, lang) {
    const list = el("ul", "", "course-list");
    for (const course of courses) {
      const row = el("li");
      const code = el("bdi", course.code);
      code.dir = "ltr";
      code.lang = "en";
      row.append(code, " ", el("span", course[lang]));
      list.append(row);
    }
    return list;
  }

  function coursework(lang) {
    const labels = courseLabels[lang];
    const area = el("div", "", "coursework");
    const label = el("h4", labels.selected, "selected-label");
    const button = el("button", labels.show, "show-courses");
    button.type = "button";
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", courseDialog.id);
    button.addEventListener("click", () => showCourses(lang, button));
    area.append(label, button, courseList(selectedCourses, lang));
    return area;
  }

  let courseTrigger;
  let closingCourses = false;
  function showCourses(lang, button) {
    if (courseDialog.open) return;
    courseTrigger = button;
    const labels = courseLabels[lang];
    $("#course-heading").textContent = labels.title;
    courseClose.setAttribute("aria-label", labels.close);
    courseClose.title = labels.close;
    const resources = richText("p", labels.resources, { [labels.contact]: href("contact", lang) }, "course-resources");
    const groups = courseSubjects.map(group => {
      const section = el("section");
      section.append(el("h3", group[lang]), courseList(group.courses, lang));
      return section;
    });
    courseScroll.replaceChildren(resources, ...groups);
    courseDialog.showModal();
    queueProseFit();
    courseScroll.scrollTop = 0;
    courseClose.focus({ preventScroll: true });
    if (!still.matches && courseDialog.animate) {
      courseDialog.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 190, easing: "ease-out" });
      $(".course-sheet").animate([{ transform: "translateY(8px)" }, { transform: "none" }], {
        duration: 225, easing: "cubic-bezier(.2,.64,.28,1)"
      });
    }
  }

  function closeCourses(immediate = false) {
    if (!courseDialog.open || (closingCourses && !immediate)) return;
    const finish = () => {
      courseDialog.close();
      closingCourses = false;
      if (!immediate && courseTrigger?.isConnected) courseTrigger.focus({ preventScroll: true });
      courseTrigger = null;
    };
    const opacity = getComputedStyle(courseDialog).opacity;
    // Let the sheet finish moving if the user closes it during the fade-in.
    courseDialog.getAnimations?.().forEach(animation => {
      animation.onfinish = null;
      animation.cancel();
    });
    if (immediate || still.matches || !courseDialog.animate) return finish();
    closingCourses = true;
    const fade = courseDialog.animate([{ opacity }, { opacity: 0 }], { duration: 145, easing: "ease-in", fill: "forwards" });
    fade.onfinish = () => {
      finish();
      fade.cancel();
    };
  }
  courseClose.addEventListener("click", () => closeCourses());
  courseDialog.addEventListener("cancel", event => {
    event.preventDefault();
    closeCourses();
  });
  let pressedOutside = false;
  courseDialog.addEventListener("pointerdown", event => { pressedOutside = event.target === courseDialog; });
  courseDialog.addEventListener("click", event => {
    if (event.target === courseDialog && pressedOutside) closeCourses();
    pressedOutside = false;
  });
  courseDialog.addEventListener("keydown", event => {
    if (event.key === "Tab") {
      event.preventDefault();
      const stops = [...courseDialog.querySelectorAll("button, [tabindex='0'], a[href]")];
      const next = stops.indexOf(document.activeElement) + (event.shiftKey ? -1 : 1);
      stops[(next + stops.length) % stops.length].focus();
    }
    if (event.target === courseClose && ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      courseScroll.focus({ preventScroll: true });
      const step = courseScroll.clientHeight * .85;
      const offsets = { ArrowDown: 40, ArrowUp: -40, PageDown: step, PageUp: -step, Home: -courseScroll.scrollHeight, End: courseScroll.scrollHeight };
      courseScroll.scrollBy(0, offsets[event.key]);
    }
  });

  function resumeContent(lang) {
    const resume = el("div", "", "resume");
    resume.append(richText("p", resumeIntro[lang], resumeLinks, "resume-intro"));
    for (const group of resumeGroups) {
      const section = el("section", "", group.sectionClass);
      section.append(el("h2", group[lang]));
      for (const item of group.entries) {
        const { title, date, detail, text, courses, links } = item[lang];
        const entry = el("div", "", "resume-entry");
        const header = el("div", "", "resume-heading");
        header.append(richText("h3", title, resumeLinks), el("span", date, "resume-date"));
        entry.append(header);
        if (detail) entry.append(richText("div", detail, resumeLinks, "resume-detail"));
        if (courses) {
          for (const line of text) entry.append(richText("p", line, resumeLinks));
          entry.append(coursework(lang));
        } else if (text?.length) {
          const points = el("ul", "", "resume-points");
          for (const [i, line] of text.entries()) {
            if (line.includes("\n")) {
              const point = el("li");
              for (const part of line.split("\n")) {
                point.append(richText("span", part, resumeLinks, "point-line"));
              }
              points.append(point);
            } else {
              const style = item.desktopLines?.includes(i + 1) ? "desktop-line" : "";
              points.append(richText("li", line, resumeLinks, style));
            }
          }
          entry.append(points);
        }
        if (links) entry.append(richText("div", links, resumeLinks, "resume-links"));
        section.append(entry);
      }
      resume.append(section);
    }
    const skills = el("section");
    const list = el("dl", "", "resume-skills");
    for (const skill of resumeSkills.rows) {
      const row = el("div");
      const value = el("dd", skill.value);
      value.dir = "ltr";
      value.lang = "en";
      row.append(el("dt", skill[lang]), value);
      list.append(row);
    }
    skills.append(el("h2", resumeSkills[lang]), list, richText("p", "[github.com/yousofy]", resumeLinks));
    resume.append(skills);
    return resume;
  }

  function cinemaFilm(film, headingTag) {
    const entry = el("section", "", "cinema-film");
    const poster = siteLink("", film.url, "cinema-poster");
    // The adjacent title is the keyboard and screen reader link for this film.
    poster.tabIndex = -1;
    poster.setAttribute("aria-hidden", "true");
    const cover = el("img");
    cover.alt = "";
    cover.width = film.width;
    cover.height = film.height;
    cover.loading = "lazy";
    cover.decoding = "async";
    cover.src = asset("assets/cinema/" + film.file + ".jpg");
    poster.append(cover);

    const copy = el("div", "", "cinema-copy");
    const heading = el(headingTag);
    const title = siteLink(film[language], film.url);
    heading.append(title);
    copy.append(heading, el("p", film.description[language]));
    if (film.website) {
      const website = siteLink(language === "fa" ? "وب‌سایت رسمی" : "Official website", film.website, "cinema-website");
      copy.append(website);
    }
    entry.append(poster, copy);
    if (film.note) entry.append(richText("p", film.note[language], cinemaLinks, "cinema-note"));
    return entry;
  }

  function cinemaList() {
    const cinema = el("div", "", "cinema");
    for (const item of cinemaEntries) {
      if (item.films) {
        const group = el("section", "", "cinema-group");
        group.append(el("h2", item[language]));
        for (const film of item.films) group.append(cinemaFilm(film, "h3"));
        cinema.append(group);
      } else {
        cinema.append(cinemaFilm(item, "h2"));
      }
    }
    return cinema;
  }

  function gamesList() {
    const games = el("div", "", "games");
    const copy = gamePage[language];
    games.append(el("p", copy.intro, "intro"));
    for (const [i, game] of gameEntries.entries()) {
      const entry = el("section", "", "game");
      const art = el("div", "", "game-art");
      // Keep the numbered artwork in the same positions in both languages.
      art.dir = "ltr";
      const { heading, text } = game[language];
      for (const image of game.images) {
        const link = siteLink("", image.url);
        link.lang = "en";
        const cover = el("img");
        cover.alt = image.title;
        cover.width = image.width || 616;
        cover.height = image.height || 353;
        cover.loading = i === 0 ? "eager" : "lazy";
        cover.decoding = "async";
        cover.src = asset("assets/games/" + image.file + "." + (image.ext || "jpg"));
        link.append(cover);
        art.append(link);
      }
      entry.append(el("h2", heading), art, richText("p", text, gameLinks));
      games.append(entry);
    }
    games.append(el("p", copy.closing, "closing"));
    return games;
  }

  function siteLink(text, url, className) {
    const a = el("a", text, className);
    a.href = url;
    if ((a.protocol === "https:" || a.protocol === "http:") && a.origin !== location.origin) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    return a;
  }

  // The title and thumbnail always point to the original watch page or playlist.
  function studyThumbnail({ url, thumbnail, previewClass, standardCover }, title) {
    const source = new URL(url);
    const labels = educationalLabels[language];
    const box = el("div", "", "study-cover");
    const archive = source.hostname === "archive.org";
    if (archive) box.classList.add("archive-cover");
    const playlist = source.pathname === "/playlist";
    const video = source.hostname === "youtu.be" ? source.pathname.slice(1) : source.searchParams.get("v");
    const provider = archive ? labels.archive : playlist ? labels.playlist : labels.video;
    const preview = siteLink("", url, "study-preview");
    preview.tabIndex = -1; // The title is the keyboard stop for this same URL.
    if (previewClass) preview.classList.add(previewClass);
    preview.setAttribute("aria-label", title + " · " + provider);

    const img = el("img");
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.width = thumbnail?.width || 1280;
    img.height = thumbnail?.height || 720;
    const missing = () => {
      img.remove();
      preview.classList.add("without-art");
      preview.append(el("span", provider));
    };
    if (thumbnail) {
      img.onerror = missing;
      img.src = asset("assets/educational/" + thumbnail.file + ".webp");
    } else {
      // Older uploads may only have a standard thumbnail, sometimes letterboxed.
      const base = "https://i.ytimg.com/vi/" + video + "/";
      const sizes = ["hqdefault", "mqdefault"];
      if (!standardCover) sizes.unshift("maxresdefault");
      function nextCover() {
        const size = sizes.shift();
        if (!size) return missing();
        if (size === "hqdefault") img.classList.add("standard-cover");
        img.src = base + size + ".jpg";
      }
      img.onerror = nextCover;
      img.onload = () => { if (img.naturalWidth <= 120) nextCover(); };
      nextCover();
    }
    preview.append(img);
    box.append(preview);
    return box;
  }

  function videoList(catalog, topic) {
    const groups = el("div", "", topic);
    const labels = educationalLabels[language];
    for (const group of catalog) {
      const title = group[language];
      const section = el(title ? "section" : "div", "", "study-group " + group.layout);
      const list = el("ul");
      if (title) section.append(richText("h2", title, {}));
      section.append(list);
      for (const item of group.entries) {
        const copy = item[language];
        const row = el("li");
        const heading = el(title ? "h3" : "h2");
        heading.append(siteLink(copy.title, item.url, "study-title"));
        const cover = studyThumbnail(item, copy.title);
        if (group.layout === "playlists") row.append(cover, heading);
        else row.append(heading, cover);
        if (copy.text) {
          const description = copy.below ? el("p") : richText("p", copy.text, item.links || {});
          let body = description;
          if (copy.below) {
            row.classList.add("series");
            body = el("span", copy.below, "series-below");
            description.append(el("span", copy.text, "series-lead"), " ", body);
          }
          if (item.interview) {
            const [before, label, after] = copy.interview;
            body.append(" " + before, siteLink(label, item.interview, "study-interview"), after);
          }
          if (copy.production) body.append(" ", el("span", copy.production, "production"));
          row.append(description);
        }
        if (item.blog) {
          const blog = siteLink(labels.blog, item.blog, "study-extra");
          blog.setAttribute("aria-label", labels.blog + " · " + copy.title);
          row.append(blog);
        }
        list.append(row);
      }
      groups.append(section);
    }
    return groups;
  }

  function mediaPanel(topic) {
    const panel = el("div", "", "media-panel");
    panel.dataset.panel = topic;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", "topic-" + topic);
    if (topic === "games") {
      panel.append(gamesList());
    } else {
      const { blocks } = mediaByID.get(topic)[language];
      for (const block of blocks) panel.append(contentBlock(block));
      if (topic === "cinema") panel.append(cinemaList());
      if (topic === "educational") panel.append(videoList(educationalGroups, topic));
      if (topic === "interesting") panel.append(videoList(interestingGroups, topic));
    }
    const footer = el("div", "", "next media-return");
    const topLink = el("a", siteCopy[language].backToTop);
    // Keep the topic and language in the URL, including when opening a new tab.
    topLink.href = href("media/" + topic);
    topLink.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      $("#heading").focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: still.matches ? "instant" : "smooth" });
    });
    footer.append(topLink);
    panel.append(footer);
    return panel;
  }

  function mediaContent(topic) {
    const region = el("div", "", "media-section");
    const topics = el("nav", "", "media-topics");
    topics.setAttribute("aria-label", byID.get("media")[language].label);
    for (const item of mediaSections) {
      const link = el("a", item[language].label);
      link.id = "topic-" + item.id;
      link.href = href("media/" + item.id);
      if (item.id === topic) {
        link.setAttribute("aria-current", "page");
        const mark = el("span", "", "topic-marker");
        mark.setAttribute("aria-hidden", "true");
        mark.append(el("span", "", "rosette"));
        link.append(mark);
      }
      topics.append(link);
    }
    const stage = el("div", "", "media-stage");
    stage.append(mediaPanel(topic));
    region.append(topics, stage);
    return region;
  }

  // Keep the heading and links mounted. The same marker moves to the new
  // link, even when the labels wrap to two rows or run right to left.
  function changeMediaTopic(topic, animate) {
    const previous = $(".media-topics [aria-current]");
    const next = $("#topic-" + topic);
    if (window.scrollY) window.scrollTo({ top: 0, behavior: animate ? "smooth" : "auto" });
    if (previous === next) return;
    const mark = $(".topic-marker");
    const start = mark.getBoundingClientRect();
    mark.getAnimations?.().forEach(a => a.cancel());
    previous.removeAttribute("aria-current");
    next.setAttribute("aria-current", "page");
    next.append(mark);
    document.title = mediaByID.get(topic)[language].label + " · " + byID.get("media")[language].label;

    const stage = $(".media-stage");
    const outgoing = stage.lastElementChild;
    if (outgoing.contains(document.activeElement)) next.focus({ preventScroll: true });
    // Reuse a panel if a quick return interrupts its fade.
    const incoming = stage.querySelector('[data-panel="' + topic + '"]') || mediaPanel(topic);
    // Retarget the entire crossfade from its current frame on a fast click.
    // Otherwise an older panel can finish fading before the new one appears.
    const panels = [...stage.children];
    const starts = new Map(panels.map(panel => [panel, getComputedStyle(panel).opacity]));
    for (const panel of panels) {
      panel.getAnimations?.().forEach(animation => {
        animation.onfinish = null;
        animation.cancel();
      });
      panel.inert = panel !== incoming;
    }
    incoming.inert = false;
    queueProseFit();
    if (!animate) {
      stage.replaceChildren(incoming);
      return;
    }
    const end = mark.getBoundingClientRect();
    mark.animate([
      { transform: "translate(" + (start.left - end.left) + "px," + (start.top - end.top) + "px)" },
      { transform: "translate(0, 0)" }
    ], { duration: 260, easing: "cubic-bezier(.22,.65,.28,1)" });

    stage.append(incoming);
    const timing = { duration: 220, easing: "cubic-bezier(.34,0,.22,1)", fill: "both" };
    for (const panel of stage.children) {
      const fade = panel.animate([
        { opacity: starts.get(panel) ?? 0 },
        { opacity: panel === incoming ? 1 : 0 }
      ], timing);
      fade.onfinish = () => {
        if (panel.inert) panel.remove();
        fade.cancel();
      };
    }
  }

  function render(id, lang, topic) {
    current = id;
    language = lang;
    const labels = siteCopy[lang];
    const entry = byID.get(id)[lang];
    root.lang = lang;
    root.dir = lang === "fa" ? "rtl" : "ltr";
    document.title = topic ? mediaByID.get(topic)[lang].label + " · " + entry.label : entry.title || entry.label;
    updateThemeControls();
    $('meta[name="description"]').content = labels.description;
    languages.setAttribute("aria-label", labels.language);
    for (const button of languages.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    }
    updateMenuLabels();
    skip.textContent = labels.skip;
    nav.setAttribute("aria-label", labels.sections);
    for (const [key, a] of menuLinks) {
      a.textContent = byID.get(key)[lang].label;
      a.href = href(key);
      if (key === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }

    if (id === "home") renderHome(lang);
    else page.replaceChildren(buildReading(id, lang, topic));
    page.dataset.page = id;
    queueProseFit();
  }

  function renderHome(lang) {
    // Keep the same skyline and ornament mounted throughout a language change.
    if (page.dataset.page !== "home") {
      const banner = el("div", "", "skyline");
      banner.setAttribute("aria-hidden", "true");
      for (const mode of ["light", "dark"]) {
        const scene = el("img", "", mode);
        scene.alt = "";
        scene.width = 1000;
        scene.height = 194;
        scene.src = asset("assets/skyline.svg" + (mode === "dark" ? "#night" : ""));
        banner.append(scene);
      }
      const divider = el("div", "", "ornament");
      divider.setAttribute("aria-hidden", "true");
      divider.append(el("span", "", "rosette"));
      const reading = el("div", "", "reading");
      for (const locale of ["en", "fa"]) {
        const greeting = buildReading("home", locale);
        greeting.lang = locale;
        greeting.dir = locale === "fa" ? "rtl" : "ltr";
        reading.append(greeting);
      }
      page.replaceChildren(banner, divider, reading);
    }
    for (const greeting of page.querySelectorAll(".greeting")) {
      greeting.inert = greeting.lang !== lang;
      const heading = greeting.querySelector("h1");
      if (greeting.inert) heading.removeAttribute("id");
      else heading.id = "heading";
    }
  }

  function buildReading(id, lang, topic) {
    const entry = byID.get(id)[lang];
    const reading = el("div", "", id === "home" ? "greeting" : "reading");
    const heading = el("h1", entry.heading);
    if (id !== "home") heading.id = "heading";
    heading.tabIndex = -1;
    if (entry.emphasis) heading.append(el("em", entry.emphasis));
    if (entry.suffix) heading.append(entry.suffix);
    reading.append(heading);
    if (id === "education") reading.append(educationList());
    if (id === "media") reading.append(mediaContent(topic));
    if (id === "resume") reading.append(resumeContent(lang));
    if (id === "contact") {
      const list = el("dl", "", "contact");
      for (const contact of contacts) {
        const row = el("div");
        const value = el("dd");
        const address = siteLink(contact.value, contact.email ? "mailto:" + contact.value : contact.url);
        address.dir = "ltr";
        if (contact.url) address.setAttribute("aria-label", contact.value + " · " + contact[lang]);
        value.append(address);
        row.append(el("dt", contact[lang]), value);
        list.append(row);
      }
      reading.append(list);
    }
    for (const block of entry.blocks || []) reading.append(contentBlock(block));

    if (id === "background") backgroundContent(reading, entry.paragraphs, lang);
    else for (const text of entry.paragraphs || []) reading.append(el("p", text));
    if (entry.url && /^https?:\/\//i.test(entry.url)) {
      const external = siteLink(entry.url, entry.url, "url");
      external.dir = "ltr";
      reading.append(external);
    }
    if (entry.next && byID.has(entry.next[0])) {
      const next = el("div", "", "next");
      const link = el("a", entry.next[1]);
      link.href = href(entry.next[0], lang);
      next.append(link);
      reading.append(next);
    }
    return reading;
  }

  // Match the same film, video, school, paragraph or photo after translation.
  // An offset within that item survives very different English and Persian heights.
  function readingBlocks() {
    return (page.querySelector(".media-panel:not([inert])") || page).querySelectorAll(
      ".reading > p, .photo-row, .photo-notes li, .education li, .contact > div, " +
      ".resume-intro, .resume-entry, .resume-skills, .media-panel > p, .cinema-film, " +
      ".study-group li, .games > p, .game, .media-return"
    );
  }

  function readingPosition() {
    const top = Math.max(0, scrollY);
    const limit = root.scrollHeight - innerHeight;
    if (top < 2 || limit < 1) return null;
    if (top >= limit - 2) return { end: true };
    const line = innerHeight * .35;
    let closest = Infinity, mark = { progress: top / limit };
    readingBlocks().forEach((block, index) => {
      const rect = block.getBoundingClientRect();
      if (!rect.height) return;
      const offset = Math.max(0, Math.min(line - rect.top, rect.height));
      const y = rect.top + offset;
      if (Math.abs(y - line) < closest) {
        closest = Math.abs(y - line);
        mark = { index, y, fraction: offset / rect.height, progress: top / limit };
      }
    });
    return mark;
  }

  function restorePosition(mark) {
    const limit = Math.max(0, root.scrollHeight - innerHeight);
    let top = 0;
    if (mark?.end) top = limit;
    else if (mark) {
      const item = readingBlocks()[mark.index];
      if (item) {
        const rect = item.getBoundingClientRect();
        top = scrollY + rect.top + rect.height * mark.fraction - mark.y;
      } else top = limit * mark.progress;
    }
    scrollTo({ top, behavior: "instant" });
    previousScroll = scrollY;
  }

  // On narrow screens, bring the controls back on a short upward scroll.
  let previousScroll = scrollY;
  const masthead = $(".masthead");
  addEventListener("scroll", () => {
    const y = Math.max(0, scrollY);
    if (y < 110 || y > previousScroll + 6) masthead.classList.remove("reveal");
    else if (y < previousScroll - 12) masthead.classList.add("reveal");
    else return;
    previousScroll = y;
  }, { passive: true });

  // Cancel superseded transitions so rapid input always reaches the latest URL.
  async function changeSection() {
    if (viewer.open) viewer.close();
    if (courseDialog.open) closeCourses(true);
    const version = ++routeVersion;
    const { id, lang, topic } = readLocation();
    const sameReading = id === current && language !== lang && id !== "home" &&
      (id !== "media" || $(".media-panel:not([inert])")?.dataset.panel === topic);
    const mark = sameReading ? readingPosition() : null;
    const animate = !still.matches && typeof page.animate === "function" && typeof page.getAnimations === "function";
    const focusReading = main.contains(document.activeElement) || document.activeElement === document.body;
    const transitionTarget = current === "home" && id === "home" ? $(".reading") : page;
    const opacity = getComputedStyle(transitionTarget).opacity;
    for (const element of [page, $(".reading")]) {
      element.getAnimations?.().forEach(animation => animation.cancel());
    }
    if (current === "media" && id === "media" && lang === language) {
      changeMediaTopic(topic, animate);
      return;
    }
    if (animate) {
      const leave = transitionTarget.animate([{ opacity }, { opacity: 0 }], { duration: 115, easing: "ease-in" });
      await leave.finished.catch(() => {});
      if (version !== routeVersion) return;
    }
    if (language !== lang || compact.matches) setOpen(false);
    render(id, lang, topic);
    if (mark) {
      cancelAnimationFrame(spacingFrame);
      spacingFrame = 0;
      fitProse();
      restorePosition(mark);
      const initialY = scrollY;
      if (document.fonts?.status === "loading") document.fonts.ready.then(() => {
        if (version === routeVersion && Math.abs(scrollY - initialY) < 2) {
          fitProse();
          restorePosition(mark);
        }
      });
    } else {
      masthead.classList.remove("reveal");
      restorePosition(null);
    }
    if (focusReading && (!open || pinned)) $("#heading").focus({ preventScroll: true });
    if (animate) {
      transitionTarget.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 190, easing: "ease-out" });
      if (!mark) $(".reading").animate([{ transform: "translateY(5px)" }, { transform: "none" }], {
        duration: 225, easing: "cubic-bezier(.2,.64,.28,1)"
      });
    }
  }

  const first = readLocation();
  render(first.id, first.lang, first.topic);
  setOpen(false);
  addEventListener("hashchange", changeSection);
})();
