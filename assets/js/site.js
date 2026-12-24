const PAGE_KEYS = {
  "": "index",
  "index.html": "index",
  "about.html": "about",
  "contenu-about.html": "about",
  "floral.html": "floral",
  "portraits.html": "portraits",
  "illustrations.html": "illustrations",
  "derniers-ajouts.html": "latest",
  "paysages.html": "paysages",
  "vie-citadine.html": "city",
  "expositions.html": "expositions",
  "palais-des-rois-de-majorque.html": "palais",
  "contact.html": "contact",
};

const LANGUAGE_STORAGE_KEY = "nadia-bodnar-language";
const SUPPORTED_LANGUAGES = ["fr", "uk", "en"];

const LANGUAGE_BUTTONS = [
  { code: "fr", label: "FR", flag: "🇫🇷", title: "Français" },
  { code: "uk", label: "UA", flag: "🇺🇦", title: "Українська" },
  { code: "en", label: "EN", flag: "🇬🇧", title: "English" },
];

const COMMON_COPY = {
  fr: {
    brandMark: "Nadia BODNAR",
    brandNote: "Aquarelles",
    menu: "Menu",
    brandLabel: "Accueil Nadia BODNAR",
    nav: {
      "index.html": "Accueil",
      "about.html": "&Agrave; propos",
      "floral.html": "Floral",
      "portraits.html": "Portraits",
      "illustrations.html": "Illustrations",
      "paysages.html": "Paysages",
      "vie-citadine.html": "Vie citadine",
      "expositions.html": "Expositions",
    },
    footer: "Nadia BODNAR, artiste aquarelliste &agrave; Rivesaltes. <span data-current-year></span>",
    switcherAria: "Choix de la langue",
    switcherTitle: {
      fr: "Lire le site en fran&ccedil;ais",
      uk: "Lire le site en ukrainien",
      en: "Lire le site en anglais",
    },
    prevSeries: "S&eacute;rie pr&eacute;c&eacute;dente",
    nextSeries: "S&eacute;rie suivante",
    pagerAria: "Choisir une s&eacute;rie",
  },
  en: {
    brandMark: "Nadia BODNAR",
    brandNote: "Watercolours",
    menu: "Menu",
    brandLabel: "Nadia BODNAR home",
    nav: {
      "index.html": "Home",
      "about.html": "About",
      "floral.html": "Floral",
      "portraits.html": "Portraits",
      "illustrations.html": "Illustrations",
      "paysages.html": "Landscapes",
      "vie-citadine.html": "City life",
      "expositions.html": "Exhibitions",
    },
    footer: "Nadia BODNAR, watercolour artist based in Rivesaltes. <span data-current-year></span>",
    switcherAria: "Language switcher",
    switcherTitle: {
      fr: "Read the site in French",
      uk: "Read the site in Ukrainian",
      en: "Read the site in English",
    },
    prevSeries: "Previous series",
    nextSeries: "Next series",
    pagerAria: "Choose a series",
  },
  uk: {
    brandMark: "Надія БОДНАР",
    brandNote: "Акварелі",
    menu: "Меню",
    brandLabel: "Головна Надія БОДНАР",
    nav: {
      "index.html": "Головна",
      "about.html": "Про мисткиню",
      "floral.html": "Квіти",
      "portraits.html": "Портрети",
      "illustrations.html": "Ілюстрації",
      "paysages.html": "Пейзажі",
      "vie-citadine.html": "Міське життя",
      "expositions.html": "Виставки",
      "contact.html": "Контакти",
    },
    footer: "Надія БОДНАР, акварелістка, яка живе і працює в Рівезальті. <span data-current-year></span>",
    switcherAria: "Вибір мови",
    switcherTitle: {
      fr: "Читати сайт французькою",
      uk: "Читати сайт українською",
      en: "Читати сайт англійською",
    },
    prevSeries: "Попередня серія",
    nextSeries: "Наступна серія",
    pagerAria: "Обрати серію",
  },
};

const LATEST_COPY = {
  fr: {
    title: "Derniers ajouts | Nadia BODNAR",
    description: "Les dernières aquarelles de Nadia BODNAR ajoutées à la galerie, avec leurs dimensions et leurs prix.",
    eyebrow: "Nouveautés",
    heading: "Derniers ajouts",
    intro: "Les nouvelles œuvres de Nadia BODNAR, au fil des dernières entrées dans la galerie.",
    tileBody: "Les nouvelles aquarelles de Nadia BODNAR.",
    footerLinks: ["Accueil", "Illustrations", "Contact"],
  },
  en: {
    title: "Latest additions | Nadia BODNAR",
    description: "The latest Nadia BODNAR watercolours added to the gallery, with dimensions and prices.",
    eyebrow: "New works",
    heading: "Latest additions",
    intro: "New works by Nadia BODNAR, starting with the latest additions to the gallery.",
    tileBody: "The latest watercolours by Nadia BODNAR.",
    footerLinks: ["Home", "Illustrations", "Contact"],
  },
  uk: {
    title: "Останні надходження | Надія БОДНАР",
    description: "Нові акварелі Надії Боднар у галереї: розміри та ціни.",
    eyebrow: "Нові роботи",
    heading: "Останні надходження",
    intro: "Нові роботи Надії Боднар, починаючи з останніх надходжень до галереї.",
    tileBody: "Нові акварелі Надії Боднар.",
    footerLinks: ["Головна", "Ілюстрації", "Контакти"],
  },
};

const HOME_SERIES = [
  {
    href: "floral.html",
    image: "1_Floral/aquarelle-florale-18-branches-fleurs-roses.jpeg",
    title: {
      fr: "Floral",
      en: "Floral",
      uk: "Квіти",
    },
    text: {
      fr: "Fleurs, r&eacute;serves et lumi&egrave;re composent ici un ensemble tr&egrave;s vivant.",
      en: "Flowers, reserves and light shape a body of work that stays vivid and airy.",
      uk: "Квіти, резерви паперу та світло формують тут живу й повітряну серію.",
    },
    link: {
      fr: "Voir la s&eacute;rie",
      en: "View the series",
      uk: "Переглянути серію",
    },
    pager: {
      fr: "Floral",
      en: "Floral",
      uk: "Квіти",
    },
    alt: {
      fr: "Aquarelle florale de Nadia BODNAR",
      en: "Floral watercolour by Nadia BODNAR",
      uk: "Квіткова акварель Надії Боднар",
    },
  },
  {
    href: "portraits.html",
    image: "2_Portraits/portrait-aquarelle-43-mariee-voile-blanc.jpg",
    title: {
      fr: "Portraits",
      en: "Portraits",
      uk: "Портрети",
    },
    text: {
      fr: "Des pr&eacute;sences retenues, des regards calmes et une grande &eacute;conomie du geste.",
      en: "Measured presences, quiet gazes and a refined economy of gesture.",
      uk: "Стримані постаті, спокійні погляди й дуже точний, ощадний жест.",
    },
    link: {
      fr: "Voir la s&eacute;rie",
      en: "View the series",
      uk: "Переглянути серію",
    },
    pager: {
      fr: "Portraits",
      en: "Portraits",
      uk: "Портрети",
    },
    alt: {
      fr: "Portrait &agrave; l'aquarelle de Nadia BODNAR",
      en: "Watercolour portrait by Nadia BODNAR",
      uk: "Акварельний портрет Надії Боднар",
    },
  },
  {
    href: "illustrations.html",
    image: "3_Illustrations/illustration-aquarelle-05-livre-ouvert-champ-oiseau.jpg",
    title: {
      fr: "Illustrations",
      en: "Illustrations",
      uk: "Ілюстрації",
    },
    text: {
      fr: "Un ensemble con&ccedil;u pour accompagner un livre de po&eacute;sie.",
      en: "A group of works created to accompany a book of poetry.",
      uk: "Цикл робіт, створений для поетичної книжки.",
    },
    link: {
      fr: "Voir la s&eacute;rie",
      en: "View the series",
      uk: "Переглянути серію",
    },
    pager: {
      fr: "Illustrations",
      en: "Illustrations",
      uk: "Ілюстрації",
    },
    alt: {
      fr: "Illustration po&eacute;tique de Nadia BODNAR",
      en: "Poetic illustration by Nadia BODNAR",
      uk: "Поетична ілюстрація Надії Боднар",
    },
  },
  {
    href: "paysages.html",
    image: "4_Paysages/paysage-aquarelle-18-eglise-dombes-ciel-bleu.jpg",
    title: {
      fr: "Paysages",
      en: "Landscapes",
      uk: "Пейзажі",
    },
    text: {
      fr: "Des lieux trait&eacute;s comme des climats, des souvenirs et des respirations.",
      en: "Places handled as climates, memories and breaths of light.",
      uk: "Місця, прочитані як настрій, пам’ять і подих світла.",
    },
    link: {
      fr: "Voir la s&eacute;rie",
      en: "View the series",
      uk: "Переглянути серію",
    },
    pager: {
      fr: "Paysages",
      en: "Landscapes",
      uk: "Пейзажі",
    },
    alt: {
      fr: "Paysage &agrave; l'aquarelle de Nadia BODNAR",
      en: "Watercolour landscape by Nadia BODNAR",
      uk: "Акварельний пейзаж Надії Боднар",
    },
  },
  {
    href: "vie-citadine.html",
    image: "5_VieCitadine_figuratif/vie-citadine-aquarelle-20-paris-belle-epoque.jpg",
    title: {
      fr: "Vie citadine",
      en: "City life",
      uk: "Міське життя",
    },
    text: {
      fr: "Une ville en mouvement, entre silhouettes, rythme et m&eacute;moire.",
      en: "A moving city shaped by silhouettes, rhythm and memory.",
      uk: "Місто в русі, де зустрічаються силуети, ритм і пам’ять.",
    },
    link: {
      fr: "Voir la s&eacute;rie",
      en: "View the series",
      uk: "Переглянути серію",
    },
    pager: {
      fr: "Vie citadine",
      en: "City life",
      uk: "Міське життя",
    },
    alt: {
      fr: "Sc&egrave;ne urbaine de Nadia BODNAR",
      en: "Urban scene by Nadia BODNAR",
      uk: "Міська сцена Надії Боднар",
    },
  },
  {
    href: "expositions.html",
    image: "6_Salons_Vernissages_Expositions/Perpignan_Palais des Rois de Majorque 2024/public-vernissage-palais-rois-majorque.jpg",
    title: {
      fr: "Salons & Expositions",
      en: "Shows & Exhibitions",
      uk: "Виставки та салони",
    },
    text: {
      fr: "Un parcours public jalonn&eacute; de rencontres, de Rivesaltes &agrave; Perpignan.",
      en: "A public journey marked by encounters, from Rivesaltes to Perpignan.",
      uk: "Публічний шлях, позначений зустрічами, від Rivesaltes до Perpignan.",
    },
    link: {
      fr: "D&eacute;couvrir les lieux",
      en: "Explore locations",
      uk: "Переглянути локації",
    },
    pager: {
      fr: "Expositions",
      en: "Exhibitions",
      uk: "Виставки",
    },
    alt: {
      fr: "Photographie d'accrochage d'une exposition de Nadia BODNAR",
      en: "Installation photograph of an exhibition by Nadia BODNAR",
      uk: "Фотографія з розвіски на виставці Надії Боднар",
    },
  },
];

let currentLanguage = "fr";
let currentSeriesIndex = 0;
let carouselInitialized = false;
let carouselAutoplayId = null;
let carouselTouchStartX = null;
let carouselTouchStartY = null;

function getPageKey() {
  const path = window.location.pathname.split("/").filter(Boolean).pop() || "";
  return PAGE_KEYS[path] || "index";
}

function setHTML(selector, value) {
  const node = document.querySelector(selector);
  if (node) {
    node.innerHTML = value;
  }
}

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) {
    node.textContent = decodeHTML(value);
  }
}

function decodeHTML(value) {
  const buffer = document.createElement("textarea");
  buffer.innerHTML = value;
  return buffer.value;
}

function setAllHTML(selector, values) {
  const nodes = document.querySelectorAll(selector);
  values.forEach((value, index) => {
    if (nodes[index]) {
      nodes[index].innerHTML = value;
    }
  });
}

function trimHomeThemeCards() {
  const cards = document.querySelectorAll(".theme-grid .theme-card");
  if (cards.length <= 5) {
    return;
  }

  cards.forEach((card, index) => {
    if (index >= 5) {
      card.remove();
    }
  });
}

function refreshMediaLibraryImages() {
  document.querySelectorAll('img[src*="Rivesaltes 2022"]').forEach((image) => {
    image.src = "assets/img/nadia-bodnar-exposition-mediatheque-rivesaltes-2022.jpg";
  });
}

function setAttribute(selector, attribute, value) {
  const node = document.querySelector(selector);
  if (node) {
    node.setAttribute(attribute, decodeHTML(value));
  }
}

function setPageMeta(title, description) {
  document.title = decodeHTML(title);
  const descriptionTag = document.querySelector('meta[name="description"]');
  if (descriptionTag) {
    descriptionTag.setAttribute("content", decodeHTML(description));
  }
}

function syncCurrentYear() {
  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });
}

function setHomeSeriesIndex(index) {
  currentSeriesIndex = (index + HOME_SERIES.length) % HOME_SERIES.length;
  renderHomeCarousel(currentLanguage);
}

function stepHomeSeries(delta) {
  setHomeSeriesIndex(currentSeriesIndex + delta);
}

function shouldAutoplayHomeCarousel() {
  return window.matchMedia("(min-width: 1241px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !document.querySelector(".lightbox-overlay[open]") &&
    !document.querySelector(".hero-carousel:focus-within");
}

function stopHomeCarouselAutoplay() {
  if (carouselAutoplayId) {
    window.clearInterval(carouselAutoplayId);
    carouselAutoplayId = null;
  }
}

function restartHomeCarouselAutoplay() {
  stopHomeCarouselAutoplay();

  if (!carouselInitialized || !shouldAutoplayHomeCarousel()) {
    return;
  }

  carouselAutoplayId = window.setInterval(() => {
    stepHomeSeries(1);
  }, 3000);
}

function handleHomeCarouselTouchStart(event) {
  const point = event.touches && event.touches[0];
  if (!point) {
    return;
  }

  carouselTouchStartX = point.clientX;
  carouselTouchStartY = point.clientY;
}

function handleHomeCarouselTouchEnd(event) {
  const point = event.changedTouches && event.changedTouches[0];
  if (!point || carouselTouchStartX === null || carouselTouchStartY === null) {
    carouselTouchStartX = null;
    carouselTouchStartY = null;
    return;
  }

  const deltaX = point.clientX - carouselTouchStartX;
  const deltaY = point.clientY - carouselTouchStartY;

  carouselTouchStartX = null;
  carouselTouchStartY = null;

  if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) {
    return;
  }

  stepHomeSeries(deltaX < 0 ? 1 : -1);
  restartHomeCarouselAutoplay();
}

function getGalleryCount(key) {
  const data = window.GALLERY_WALL_DATA && window.GALLERY_WALL_DATA[key];
  return Array.isArray(data) ? data.length : 0;
}

function createLanguageSwitcher() {
  const navWrap = document.querySelector(".nav-wrap");
  if (!navWrap || navWrap.querySelector(".header-tools")) {
    return;
  }

  const tools = document.createElement("div");
  tools.className = "header-tools";

  const switcher = document.createElement("div");
  switcher.className = "lang-switcher";
  switcher.setAttribute("role", "group");

  LANGUAGE_BUTTONS.forEach((language) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lang-button";
    button.dataset.lang = language.code;

    const flag = document.createElement("span");
    flag.className = "lang-flag";
    flag.setAttribute("aria-hidden", "true");
    flag.textContent = language.flag;

    const code = document.createElement("span");
    code.className = "lang-code";
    code.textContent = language.label;

    button.append(flag, code);
    button.addEventListener("click", () => {
      setLanguage(language.code, true);
    });
    switcher.appendChild(button);
  });

  tools.appendChild(switcher);
  navWrap.appendChild(tools);
}

function applyCommonTranslations(lang) {
  const copy = COMMON_COPY[lang];
  setHTML(".brand-mark", copy.brandMark);
  setHTML(".brand-note", copy.brandNote);
  setHTML(".menu-toggle", copy.menu);
  setAttribute(".brand", "aria-label", copy.brandLabel);
  setHTML(".site-footer .footer-note", copy.footer);
}

function updateLanguageSwitcher(lang) {
  const common = COMMON_COPY[lang];
  const switcher = document.querySelector(".lang-switcher");
  if (switcher) {
    switcher.setAttribute("aria-label", common.switcherAria);
  }

  document.querySelectorAll(".lang-button").forEach((button) => {
    const code = button.dataset.lang;
    button.classList.toggle("is-active", code === lang);
    button.setAttribute("aria-pressed", String(code === lang));
    button.setAttribute("title", common.switcherTitle[code]);
  });
}

function applyCommonTranslations(lang) {
  const common = COMMON_COPY[lang];

  document.documentElement.lang = lang;
  setText(".brand-mark", common.brandMark);
  setText(".brand-note", common.brandNote);
  setText("[data-menu-toggle]", common.menu);
  setAttribute(".brand", "aria-label", common.brandLabel);
  setHTML(".footer-note", common.footer);

  document.querySelectorAll(".site-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (common.nav[href]) {
      link.textContent = decodeHTML(common.nav[href]);
    }
  });

  updateLanguageSwitcher(lang);
  syncCurrentYear();
}

function initHomeCarousel() {
  if (carouselInitialized) {
    return;
  }

  const heroMedia = document.querySelector(".hero-media");
  if (!heroMedia) {
    return;
  }

  const carousel = document.createElement("div");
  carousel.className = "hero-carousel";

  const slidesWrap = document.createElement("div");
  slidesWrap.className = "hero-carousel-slides";

  const panel = document.createElement("div");
  panel.className = "hero-carousel-panel";

  const copy = document.createElement("div");
  copy.className = "hero-carousel-copy";

  const kicker = document.createElement("strong");
  kicker.className = "hero-carousel-kicker";

  const text = document.createElement("div");
  text.className = "hero-carousel-text";

  copy.append(kicker, text);

  const controls = document.createElement("div");
  controls.className = "hero-carousel-controls";

  const prevButton = document.createElement("button");
  prevButton.type = "button";
  prevButton.className = "hero-arrow hero-arrow--prev";
  prevButton.setAttribute("data-series-prev", "");
  prevButton.textContent = "\u2190";

  const pagerWrap = document.createElement("div");
  pagerWrap.className = "hero-carousel-pager";
  pagerWrap.setAttribute("data-series-pager", "");
  pagerWrap.setAttribute("role", "group");

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "hero-arrow hero-arrow--next";
  nextButton.setAttribute("data-series-next", "");
  nextButton.textContent = "\u2192";

  controls.append(prevButton, pagerWrap, nextButton);
  panel.append(copy, controls);
  carousel.append(slidesWrap, panel);
  heroMedia.replaceChildren(carousel);

  HOME_SERIES.forEach((series, index) => {
    const slide = document.createElement("div");
    slide.className = "hero-slide";

    const image = document.createElement("img");
    image.dataset.seriesSrc = series.image;
    image.alt = "";
    slide.appendChild(image);
    slidesWrap.appendChild(slide);

    const pagerButton = document.createElement("button");
    pagerButton.type = "button";
    pagerButton.className = "hero-page-button";
    pagerButton.dataset.seriesIndex = String(index);
    pagerButton.addEventListener("click", () => {
      setHomeSeriesIndex(index);
      restartHomeCarouselAutoplay();
    });
    pagerWrap.appendChild(pagerButton);
  });

  heroMedia.querySelector("[data-series-prev]").addEventListener("click", () => {
    stepHomeSeries(-1);
    restartHomeCarouselAutoplay();
  });

  heroMedia.querySelector("[data-series-next]").addEventListener("click", () => {
    stepHomeSeries(1);
    restartHomeCarouselAutoplay();
  });

  carousel.addEventListener("touchstart", handleHomeCarouselTouchStart, { passive: true });
  carousel.addEventListener("touchend", handleHomeCarouselTouchEnd, { passive: true });
  carousel.addEventListener("mouseenter", stopHomeCarouselAutoplay);
  carousel.addEventListener("mouseleave", restartHomeCarouselAutoplay);
  carousel.addEventListener("focusin", stopHomeCarouselAutoplay);
  carousel.addEventListener("focusout", () => window.setTimeout(restartHomeCarouselAutoplay, 0));

  window.addEventListener("resize", () => {
    syncHomeHeroHeight();
    restartHomeCarouselAutoplay();
  });
  carouselInitialized = true;
}

function syncHomeHeroHeight() {
  const heroCopy = document.querySelector(".hero-copy");
  const heroMedia = document.querySelector(".hero-media");
  if (!heroCopy || !heroMedia) {
    return;
  }

  if (window.innerWidth > 1080) {
    heroMedia.style.minHeight = `${heroCopy.offsetHeight}px`;
  } else {
    heroMedia.style.minHeight = "";
  }
}

function renderHomeCarousel(lang) {
  if (!carouselInitialized) {
    return;
  }

  const common = COMMON_COPY[lang];
  const series = HOME_SERIES[currentSeriesIndex];
  const slides = document.querySelectorAll(".hero-slide");
  const buttons = document.querySelectorAll(".hero-page-button");

  slides.forEach((slide, index) => {
    const isActive = index === currentSeriesIndex;
    slide.classList.toggle("is-active", isActive);
    slide.inert = !isActive;
    slide.setAttribute("aria-hidden", String(!isActive));
    const image = slide.querySelector("img");
    if (image) {
      image.alt = decodeHTML(HOME_SERIES[index].alt[lang]);
      if (isActive && !image.getAttribute("src")) {
        if (window.applyResponsiveImage) {
          window.applyResponsiveImage(image, image.dataset.seriesSrc, {
            loading: "eager",
            sizes: "(max-width: 1080px) calc(100vw - 32px), 640px",
          });
        } else {
          image.src = image.dataset.seriesSrc;
        }
      }
    }
  });

  buttons.forEach((button, index) => {
    const isActive = index === currentSeriesIndex;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
    button.setAttribute("aria-label", decodeHTML(HOME_SERIES[index].title[lang]));
    button.title = decodeHTML(HOME_SERIES[index].title[lang]);
  });

  setHTML(".hero-carousel-kicker", `<a href="${series.href}">${series.title[lang]}</a>`);
  setHTML(".hero-carousel-text", "");
  setAttribute("[data-series-prev]", "aria-label", common.prevSeries);
  setAttribute("[data-series-next]", "aria-label", common.nextSeries);
  setAttribute("[data-series-pager]", "aria-label", common.pagerAria);

  syncHomeHeroHeight();
  restartHomeCarouselAutoplay();
}

function applyIndexCopy(lang) {
  trimHomeThemeCards();

  const copy = {
    fr: {
      title: "Nadia BODNAR | Aquarelles & univers artistiques",
      description:
        "Nadia BODNAR, aquarelliste install&eacute;e &agrave; Rivesaltes. Floral, portraits, illustrations, paysages et vie citadine.",
      heroEyebrow: "Artiste aquarelliste install&eacute;e &agrave; Rivesaltes",
      heroLead:
        "Nadia BODNAR travaille l&rsquo;aquarelle depuis plus de trente ans. Fleurs, figures, paysages et sc&egrave;nes urbaines y trouvent une m&ecirc;me pr&eacute;cision du regard, port&eacute;e par la lumi&egrave;re et la respiration du papier.",
      heroButtons: ["Prendre contact", "D&eacute;couvrir son parcours"],
      socialAria: "Instagram Nadia BODNAR",
      statsValues: ["Rivesaltes", "30+", "Expositions"],
      statsBodies: [
        "un ancrage artistique dans les Pyr&eacute;n&eacute;es-Orientales",
        "ann&eacute;es consacr&eacute;es &agrave; l&rsquo;aquarelle",
        "une pr&eacute;sence r&eacute;guli&egrave;re en France et &agrave; l&rsquo;&eacute;tranger",
      ],
      collectionsEyebrow: "Les collections",
      collectionsTitle: "Cinq portes d&rsquo;entr&eacute;e dans son univers",
      collectionsBody:
        "Floral, portraits, illustrations, paysages et vie citadine : cinq ensembles qui montrent l&rsquo;ampleur du travail sans en lisser les contrastes.",
      themeTitles: ["Floral", "Portraits", "Illustrations", "Paysages", "Vie citadine"],
      themeBodies: [
        "Une palette d&eacute;licate, vivante et a&eacute;rienne, travers&eacute;e par la lumi&egrave;re.",
        "Des pr&eacute;sences, des regards et une &eacute;motion retenue, sans effet d&eacute;monstratif.",
        "Des illustrations r&eacute;alis&eacute;es pour un livre et autres.",
        "Des lieux saisis dans leur respiration, entre silence, souvenirs et vibration.",
        "Des silhouettes, du mouvement et des sc&egrave;nes contemporaines pleines de rythme.",
      ],
      signatureEyebrow: "Une signature artistique",
      signatureTitle: "Un h&eacute;ritage ukrainien, une sensibilit&eacute; ancr&eacute;e en France",
      signatureBodies: [
        "Originaire d&rsquo;Ukraine, Nadia BODNAR est dipl&ocirc;m&eacute;e ma&icirc;tre-artiste de l&rsquo;Institut des Arts appliqu&eacute;s et d&eacute;coratifs de Kossiv. Apr&egrave;s la c&eacute;ramique, l&rsquo;infographie et le stylisme, elle a trouv&eacute; dans l&rsquo;aquarelle son terrain d&rsquo;expression le plus libre.",
        "Ses oeuvres croisent traditions, flore, atmosph&egrave;res locales et interpr&eacute;tations tr&egrave;s personnelles. On y retrouve un go&ucirc;t du d&eacute;tail, de la retenue et des contrastes justes.",
      ],
      signatureButton: "Lire la biographie",
      expositionsEyebrow: "Expositions & diffusion",
      expositionsTitle: "Salons, expositions, vernissages",
      expositionsBody:
        "De Rivesaltes &agrave; B&eacute;ziers, plusieurs accrochages sont d&eacute;j&agrave; document&eacute;s avec photos et articles. Cette pr&eacute;sence publique fait partie int&eacute;grante du parcours.",
      timelinePlaces: ["B&eacute;ziers", "Montgermont", "Perpignan", "Rivesaltes", "Baho"],
      timelineTitles: [
        "Exposition, 2025",
        "Salon de l'Aquarelle, 2025",
        "Palais des Rois de Majorque, 2024",
        "M&eacute;diath&egrave;que, 2022",
        "Printemps des Arts, 2022",
      ],
      timelineBodies: [
        "Plusieurs tableaux expos&eacute;s &agrave; B&eacute;ziers, l&rsquo;artiste devant un accrochage de ses oeuvres.",
        "Le tableau <em>Catalan de souche</em> a &eacute;t&eacute; retenu pour une exposition au Salon de l&rsquo;Aquarelle de Montgermont.",
        "L&rsquo;exposition &laquo; Balade ensoleill&eacute;e &raquo; a donn&eacute; lieu &agrave; un ensemble de photographies et &agrave; une documentation plus compl&egrave;te.",
        "Une exposition locale relay&eacute;e par la presse, avec photographie d&rsquo;accrochage dans le dossier.",
        "Un autre temps fort d&eacute;j&agrave; rep&eacute;r&eacute;, autour d&rsquo;une exposition et de rencontres avec les artistes.",
      ],
      ctaTitle: "Une oeuvre vous int&eacute;resse ?",
      ctaButton: "Contact",
      footerLinks: ["&Agrave; propos", "Expositions", "Contact"],
    },
    en: {
      title: "Nadia BODNAR | Watercolours & artistic worlds",
      description:
        "Nadia BODNAR, watercolour artist based in Rivesaltes. Floral works, portraits, illustrations, landscapes and city scenes.",
      heroEyebrow: "Watercolour artist based in Rivesaltes",
      heroLead:
        "Nadia BODNAR has worked in watercolour for more than thirty years. Flowers, figures, landscapes and urban scenes all share the same precision of looking, carried by light and the breathing space of paper.",
      heroButtons: ["Get in touch", "Discover her journey"],
      socialAria: "Nadia BODNAR on Instagram",
      statsValues: ["Rivesaltes", "30+", "Exhibitions"],
      statsBodies: [
        "an artistic base in the Pyr&eacute;n&eacute;es-Orientales",
        "years devoted to watercolour",
        "a regular presence in France and abroad",
      ],
      collectionsEyebrow: "Collections",
      collectionsTitle: "Five entry points into her world",
      collectionsBody:
        "Floral work, portraits, illustrations, landscapes and city life: five groups that show the breadth of the practice without smoothing out its contrasts.",
      themeTitles: ["Floral", "Portraits", "Illustrations", "Landscapes", "City life"],
      themeBodies: [
        "A delicate, vivid and airy palette carried by light.",
        "Presences, gazes and restrained emotion without display.",
        "Illustrations created for a book and other projects.",
        "Places caught in their breathing space, between silence, memory and vibration.",
        "Silhouettes, movement and contemporary scenes full of rhythm.",
      ],
      signatureEyebrow: "Artistic signature",
      signatureTitle: "A Ukrainian heritage, a sensibility rooted in France",
      signatureBodies: [
        "Originally from Ukraine, Nadia BODNAR graduated as a master artist from the Institute of Applied and Decorative Arts in Kossiv. After ceramics, graphic work and fashion styling, she found in watercolour her freest field of expression.",
        "Her works weave together traditions, flora, local atmospheres and highly personal interpretations. They reveal a taste for detail, restraint and well-measured contrasts.",
      ],
      signatureButton: "Read the biography",
      expositionsEyebrow: "Exhibitions & circulation",
      expositionsTitle: "Shows, exhibitions, openings",
      expositionsBody:
        "From Rivesaltes to B&eacute;ziers, several hangings are already documented through photographs and articles. This public presence is a real part of the journey.",
      timelinePlaces: ["B&eacute;ziers", "Montgermont", "Perpignan", "Rivesaltes", "Baho"],
      timelineTitles: [
        "Exhibition, 2025",
        "Watercolour Salon, 2025",
        "Palace of the Kings of Majorca, 2024",
        "Media library, 2022",
        "Spring Arts Festival, 2022",
      ],
      timelineBodies: [
        "A documented appearance in B&eacute;ziers, with a photograph of the artist standing in front of the hanging.",
        "The painting <em>Catalan de souche</em> was selected for an exhibition at the Montgermont Watercolour Salon.",
        "The exhibition &ldquo;Balade ensoleill&eacute;e&rdquo; generated a fuller set of photographs and documentation.",
        "A local exhibition relayed by the press, with installation photography preserved in the archive.",
        "Another identified highlight, around an exhibition and encounters with artists.",
      ],
      ctaTitle: "Interested in a work?",
      ctaButton: "Contact",
      footerLinks: ["About", "Exhibitions", "Contact"],
    },
    uk: {
      title: "Надія БОДНАР | Акварелі та художні світи",
      description:
        "Надія Боднар, художниця-акварелістка з Rivesaltes. Квіти, портрети, ілюстрації, пейзажі та міські сцени.",
      heroEyebrow: "Художниця-акварелістка, що живе у Rivesaltes",
      heroLead:
        "Надія Боднар працює з аквареллю понад тридцять років. Квіти, постаті, пейзажі та міські сцени поєднує однакова точність погляду, підтримана світлом і диханням паперу.",
      heroButtons: ["Написати", "Дізнатися про шлях"],
      socialAria: "Instagram Nadia BODNAR",
      statsValues: ["Rivesaltes", "30+", "Виставки"],
      statsBodies: [
        "мистецьке коріння в Pyr&eacute;n&eacute;es-Orientales",
        "років, присвячених акварелі",
        "регулярна присутність у Франції та за кордоном",
      ],
      collectionsEyebrow: "Серії",
      collectionsTitle: "П’ять входів у її художній світ",
      collectionsBody:
        "Квіти, портрети, ілюстрації, пейзажі та міське життя: п’ять напрямів, які показують масштаб роботи без згладжування її контрастів.",
      themeTitles: ["Квіти", "Портрети", "Ілюстрації", "Пейзажі", "Міське життя", "Виставки"],
      themeBodies: [
        "Делікатна, жива й повітряна палітра, пронизана світлом.",
        "Постаті, погляди й стримана емоція без демонстративності.",
        "Ілюстрації, створені для книги та інших проєктів.",
        "Місця, схоплені в їхньому диханні, між тишею, пам’яттю та вібрацією.",
        "Силуети, рух і сучасні сцени, сповнені ритму.",
        "Кілька задокументованих показів, від Perpignan до сіл Albères.",
      ],
      signatureEyebrow: "Художній почерк",
      signatureTitle: "Українське коріння, чутливість, укорінена у Франції",
      signatureBodies: [
        "Уродженка України, Надія Боднар закінчила Інститут прикладного та декоративного мистецтва в Косові як майстриня-художниця. Після кераміки, графічної роботи й стилістики саме в акварелі вона знайшла найвільніший простір для висловлювання.",
        "Її роботи поєднують традиції, флору, локальні атмосфери й дуже особисті інтерпретації. У них відчуваються любов до деталі, стриманість і точні контрасти.",
      ],
      signatureButton: "Читати біографію",
      expositionsEyebrow: "Виставки й публічність",
      expositionsTitle: "Салони, виставки, вернісажі",
      expositionsBody:
        "Від Rivesaltes до B&eacute;ziers уже задокументовано кілька показів у фотографіях і статтях. Ця публічна присутність є важливою частиною шляху мисткині.",
      timelinePlaces: ["B&eacute;ziers", "Montgermont", "Perpignan", "Rivesaltes", "Baho"],
      timelineTitles: [
        "Виставка, 2025",
        "Салон акварелі, 2025",
        "Палац королів Майорки, 2024",
        "Медіатека, 2022",
        "Весна мистецтв, 2022",
      ],
      timelineBodies: [
        "Задокументована присутність у B&eacute;ziers із фотографією мисткині перед експозицією її робіт.",
        "Роботу <em>Catalan de souche</em> відібрали до участі у виставці Салону акварелі в Montgermont.",
        "Виставка &laquo;Balade ensoleill&eacute;e&raquo; дала ширший набір фотографій і матеріалів.",
        "Локальна виставка, відображена в пресі та збережена у фото документації.",
        "Ще одна важлива подія, пов’язана з виставкою та зустрічами з митцями.",
      ],
      ctaTitle: "Зацікавила робота?",
      ctaButton: "Контакти",
      footerLinks: ["Про мисткиню", "Виставки", "Контакти"],
    },
  }[lang];

  setPageMeta(copy.title, copy.description);
  setHTML(".hero-copy .eyebrow", copy.heroEyebrow);
  setHTML(".hero-copy .hero-lead", copy.heroLead);
  setAllHTML(".hero-copy .cta-row a", copy.heroButtons);
  setAttribute(".social-link--icon", "aria-label", copy.socialAria);
  setAllHTML(".stats-grid .stat-value", copy.statsValues);
  setAllHTML(".stats-grid .stat-card p", copy.statsBodies);
  setHTML("main > .page-section:nth-of-type(2) .section-head .eyebrow", copy.collectionsEyebrow);
  setHTML("main > .page-section:nth-of-type(2) .section-head h2", copy.collectionsTitle);
  setHTML("main > .page-section:nth-of-type(2) .section-head p", copy.collectionsBody);
  setAllHTML(".theme-card-copy span", copy.themeTitles);
  setAllHTML(".theme-card-copy p", copy.themeBodies);
  setText("[data-latest-title]", LATEST_COPY[lang].heading);
  setText("[data-latest-tile-body]", LATEST_COPY[lang].tileBody);
  setHTML("#home-signature .panel .eyebrow", copy.signatureEyebrow);
  setHTML("#home-signature .panel h2", copy.signatureTitle);
  setAllHTML("#home-signature .panel > p", copy.signatureBodies);
  setHTML("#home-signature .panel .ghost-button", copy.signatureButton);
  setHTML("#home-expositions .section-head .eyebrow", copy.expositionsEyebrow);
  setHTML("#home-expositions .section-head h2", copy.expositionsTitle);
  setHTML("#home-expositions .section-head p", copy.expositionsBody);
  setAllHTML(".timeline-card span", copy.timelinePlaces);
  setAllHTML(".timeline-card h3", copy.timelineTitles);
  setAllHTML(".timeline-card p", copy.timelineBodies);
  setHTML(".cta-band h3", copy.ctaTitle);
  setHTML(".cta-band .button", copy.ctaButton);
  setAllHTML(".footer-links a", copy.footerLinks);
}

function applyAboutCopy(lang) {
  const copy = {
    fr: {
      title: "&Agrave; propos | Nadia BODNAR",
      description: "Biographie et parcours de Nadia BODNAR, aquarelliste install&eacute;e &agrave; Rivesaltes.",
      pageTag: "Biographie",
      heading: "Parcours d'une aquarelliste entre Ukraine et Rivesaltes",
      intro:
        "Nadia Bodnar est une artiste originaire d&rsquo;Ukraine, aujourd&rsquo;hui install&eacute;e &agrave; Rivesaltes. Son parcours traverse la c&eacute;ramique, l&rsquo;imprimerie, le stylisme et trouve son expression la plus accomplie dans l&rsquo;aquarelle.",
      bioEyebrow: "Parcours",
      bioTitle: "De Kossiv &agrave; la France, un parcours de main et de regard",
      bioBodies: [
        "Dipl&ocirc;m&eacute;e ma&icirc;tre-artiste de l&rsquo;Institut des Arts appliqu&eacute;s et d&eacute;coratifs de Kossiv, Nadia BODNAR d&eacute;bute dans une manufacture de c&eacute;ramique, o&ugrave; elle affine son regard, sa pr&eacute;cision et son sens des mati&egrave;res.",
        "Install&eacute;e ensuite en France, elle travaille d&rsquo;abord comme infographiste en imprimerie, puis &eacute;volue en tant que styliste. Cette diversit&eacute; d&rsquo;exp&eacute;riences irrigue aujourd&rsquo;hui son travail pictural par le go&ucirc;t de la composition, du d&eacute;tail et de l&rsquo;&eacute;quilibre visuel.",
        "Depuis plus de trente ans, l&rsquo;aquarelle est devenue son langage de pr&eacute;dilection. Elle y explore un territoire &agrave; la fois intime et ouvert, entre m&eacute;moire culturelle, traditions ukrainiennes, flore, couleurs locales et visions personnelles du monde.",
      ],
      quote:
        "&laquo; Chaque oeuvre refl&egrave;te une vision personnelle, parfois romantique, parfois interpr&eacute;tative, o&ugrave; la richesse des d&eacute;tails &eacute;voque une soci&eacute;t&eacute;, une humeur ou un sentiment, hors du temps mais profond&eacute;ment actuel. &raquo;",
      panelEyebrows: ["Rep&egrave;res", "Travail"],
      panelTitles: ["Rep&egrave;res biographiques", "Le travail aujourd'hui"],
      markers: [
        "Nationalit&eacute; indiqu&eacute;e : France",
        "Date de naissance : 1968",
        "Bas&eacute;e &agrave; Rivesaltes",
        "Participation r&eacute;guli&egrave;re &agrave; des expositions en France et &agrave; l&rsquo;&eacute;tranger",
        "Oeuvres originales destin&eacute;es &agrave; un public particulier et amateur d&rsquo;art",
      ],
      workBodies: [
        "Fleurs, portraits, nus, paysages ou sc&egrave;nes de ville : les sujets changent, mais le geste reste reconnaissable. L&rsquo;aquarelle garde sa transparence, sans chercher l&rsquo;effet facile.",
        "Le travail tient autant &agrave; ce qui est montr&eacute; qu&rsquo;&agrave; ce qui est laiss&eacute; en r&eacute;serve : blancs du papier, bords diffus, lignes retenues, d&eacute;tails sobres.",
      ],
      workButton: "Contacter l&rsquo;artiste",
      footerLinks: ["Accueil", "Collections", "Expositions", "Contact"],
    },
    en: {
      title: "About | Nadia BODNAR",
      description: "Biography and artistic path of Nadia BODNAR, a watercolour artist based in Rivesaltes.",
      pageTag: "Biography",
      heading: "The path of a watercolour artist between Ukraine and Rivesaltes",
      intro:
        "Nadia Bodnar is an artist originally from Ukraine, now based in Rivesaltes. Her path moves through ceramics, print work and styling before finding its fullest expression in watercolour.",
      bioEyebrow: "Path",
      bioTitle: "From Kossiv to France, a journey of hand and eye",
      bioBodies: [
        "Graduating as a master artist from the Institute of Applied and Decorative Arts in Kossiv, Nadia BODNAR began in a ceramics workshop, where she sharpened her eye, precision and sense of material.",
        "Later settled in France, she first worked in print graphics and then as a stylist. That range of experience still informs her painting through composition, detail and visual balance.",
        "For more than thirty years, watercolour has become her chosen language. Through it she explores a space that is both intimate and open, between cultural memory, Ukrainian traditions, flora, local colours and personal visions of the world.",
      ],
      quote:
        "&ldquo;Each work reflects a personal vision, sometimes romantic, sometimes interpretive, where the richness of detail evokes a society, a mood or a feeling, outside time and yet deeply current.&rdquo;",
      panelEyebrows: ["Key points", "Practice"],
      panelTitles: ["Biographical notes", "The work today"],
      markers: [
        "Stated nationality: France",
        "Year of birth: 1968",
        "Based in Rivesaltes",
        "Regular participation in exhibitions in France and abroad",
        "Original works intended for private collectors and art lovers",
      ],
      workBodies: [
        "Flowers, portraits, nudes, landscapes and city scenes: the subjects change, yet the gesture remains recognisable. The watercolour keeps its transparency without chasing easy effect.",
        "The work depends as much on what is shown as on what is left in reserve: the white of the paper, softened edges, held lines and restrained details.",
      ],
      workButton: "Contact the artist",
      footerLinks: ["Home", "Collections", "Exhibitions", "Contact"],
    },
    uk: {
      title: "Про мисткиню | Надія БОДНАР",
      description: "Біографія та творчий шлях Надії БОДНАР, акварелістки з Рівезальта.",
      pageTag: "Біографія",
      heading: "Шлях акварелістки між Україною та Рівезальтом",
      intro:
        "Надія Боднар &mdash; художниця родом з України, яка нині живе у Рівезальті. Її шлях проходить через кераміку, друкарську графіку та стилістику й знаходить найповніше втілення в акварелі.",
      bioEyebrow: "Шлях",
      bioTitle: "Від Косова до Франції: шлях руки й погляду",
      bioBodies: [
        "Закінчивши Інститут прикладного та декоративного мистецтва в Косові як майстриня-художниця, Надія БОДНАР починає працювати на керамічному виробництві, де загострює точність погляду та відчуття матеріалу.",
        "Згодом у Франції вона спершу працює в друкарській графіці, а потім як стилістка. Цей різноманітний досвід і сьогодні живить її живопис через увагу до композиції, деталі та зорової рівноваги.",
        "Уже понад тридцять років акварель є її основною мовою. У ній вона досліджує простір між культурною пам’яттю, українськими традиціями, флорою, локальними барвами та особистим баченням світу.",
      ],
      quote:
        "&laquo;Кожна робота відбиває особисте бачення — іноді романтичне, іноді інтерпретаційне, — у якому багатство деталей викликає образ суспільства, настрою чи почуття, поза часом, але водночас дуже сучасного.&raquo;",
      panelEyebrows: ["Орієнтири", "Практика"],
      panelTitles: ["Біографічні орієнтири", "Робота сьогодні"],
      markers: [
        "Зазначена національність: Франція",
        "Рік народження: 1968",
        "Живе у Рівезальті",
        "Регулярно бере участь у виставках у Франції та за кордоном",
        "Оригінальні твори для приватних колекціонерів і поціновувачів мистецтва",
      ],
      workBodies: [
        "Квіти, портрети, ню, пейзажі чи міські сцени: сюжети змінюються, але жест залишається впізнаваним. Акварель зберігає прозорість, не шукаючи легкого ефекту.",
        "Робота тримається і на тому, що показано, і на тому, що залишено в резерві: білизна паперу, розмиті краї, стримані лінії та лаконічні деталі.",
      ],
      workButton: "Зв’язатися з мисткинею",
      footerLinks: ["Головна", "Серії", "Виставки", "Контакти"],
    },
  }[lang];

  setPageMeta(copy.title, copy.description);
  setHTML(".eyebrow", copy.pageTag);
  setHTML(".split-hero--about h1", copy.heading);
  setHTML(".split-hero--about .hero-lead", copy.intro);
  setHTML(".bio-copy .eyebrow", copy.bioEyebrow);
  setHTML(".bio-copy h2", copy.bioTitle);
  setAllHTML(".bio-copy p", copy.bioBodies);
  setHTML(".quote-block p", copy.quote);
  setAllHTML(".feature-grid .panel .eyebrow", copy.panelEyebrows);
  setAllHTML(".feature-grid .panel h2", copy.panelTitles);
  setAllHTML(".list div", copy.markers);
  setAllHTML(".feature-grid .panel:nth-child(2) p", copy.workBodies);
  setHTML(".feature-grid .panel:nth-child(2) .button", copy.workButton);
  setAllHTML(".footer-links a", copy.footerLinks);
}

function applyContactCopy(lang) {
  const copy = {
    fr: {
      title: "Contact | Nadia BODNAR",
      description: "Contact et informations pratiques pour joindre Nadia BODNAR.",
      pageTag: "Prise de contact",
      heading: "Contact",
      intro: "Pour un achat, une demande d'information, une commande ou une exposition.",
      cardEyebrows: ["Localisation", "Acquisition", "Communication", "Profils en ligne"],
      cardTitles: [
        "Rivesaltes, France",
        "Oeuvres originales",
        "E-mail direct",
        "Instagram, Artsper, Artmajeur",
      ],
      cardBodies: [
        "Nadia BODNAR vit et travaille &agrave; Rivesaltes.",
        "Les oeuvres pr&eacute;sent&eacute;es sont des originaux. Le prix varie selon la s&eacute;rie et le format.",
        "Pour une demande d'information, un achat, une commande ou une proposition d'exposition.",
        "Retrouver Nadia BODNAR sur ses diff&eacute;rentes pr&eacute;sences publiques en ligne.",
      ],
      bandTitle: "Expositions, salons, vernissages",
      bandBody:
        "Le parcours public de Nadia BODNAR sera compl&eacute;t&eacute; au fil des dates et des lieux renseign&eacute;s.",
      bandButton: "Voir la page",
      footerLinks: ["Accueil", "&Agrave; propos", "Expositions"],
    },
    en: {
      title: "Contact | Nadia BODNAR",
      description: "Contact information and practical details for getting in touch with Nadia BODNAR.",
      pageTag: "Get in touch",
      heading: "Contact",
      intro: "For a purchase, an inquiry, a commission or an exhibition proposal.",
      cardEyebrows: ["Location", "Acquisition", "Communication", "Online profiles"],
      cardTitles: [
        "Rivesaltes, France",
        "Original works",
        "Direct e-mail",
        "Instagram, Artsper, Artmajeur",
      ],
      cardBodies: [
        "Nadia BODNAR lives and works in Rivesaltes.",
        "The works shown here are originals. Prices vary depending on series and format.",
        "For information, purchases, commissions or exhibition proposals.",
        "Find Nadia BODNAR through her different public online profiles.",
      ],
      bandTitle: "Shows, exhibitions, openings",
      bandBody:
        "Nadia BODNAR&rsquo;s public path will be expanded as dates and venues are documented.",
      bandButton: "Open the page",
      footerLinks: ["Home", "About", "Exhibition"],
    },
    uk: {
      title: "Контакти | Надія БОДНАР",
      description: "Контакти та практична інформація, щоб зв’язатися з Надією БОДНАР.",
      pageTag: "Зв’язок",
      heading: "Контакти",
      intro: "Для придбання роботи, запиту, замовлення або пропозиції виставки.",
      cardEyebrows: ["Місце", "Придбання", "Комунікація", "Онлайн-профілі"],
      cardTitles: [
        "Рівезальт, Франція",
        "Оригінальні твори",
        "Пряма електронна пошта",
        "Instagram, Artsper, Artmajeur",
      ],
      cardBodies: [
        "Надія БОДНАР живе і працює у Рівезальті.",
        "Представлені тут твори є оригіналами. Ціна змінюється залежно від серії та формату.",
        "Для запиту, купівлі, замовлення або пропозиції виставки.",
        "Надію БОДНАР можна знайти через її публічні онлайн-профілі.",
      ],
      bandTitle: "Виставки, салони, вернісажі",
      bandBody: "Публічний шлях Надії БОДНАР буде доповнюватися в міру появи дат і місць.",
      bandButton: "Відкрити сторінку",
      footerLinks: ["Головна", "Про мисткиню", "Виставки"],
    },
  }[lang];

  setPageMeta(copy.title, copy.description);
  setHTML(".eyebrow", copy.pageTag);
  setHTML(".split-hero h1", copy.heading);
  setHTML(".split-hero .hero-lead", copy.intro);
  setAllHTML(".contact-grid .contact-card > span", copy.cardEyebrows);
  setAllHTML(".contact-grid .contact-card h3", copy.cardTitles);
  setAllHTML(".contact-grid .contact-card p", copy.cardBodies);
  setHTML(".cta-band h3", copy.bandTitle);
  setHTML(".cta-band p", copy.bandBody);
  setHTML(".cta-band .button", copy.bandButton);
  setAllHTML(".footer-links a", copy.footerLinks);
}

function applyFloralCopy(lang) {
  const copy = {
    fr: {
      title: "Floral | Nadia BODNAR",
      description: "Collection florale de Nadia BODNAR.",
      pageTag: "Collection",
      heading: "Floral",
      intro:
        "Des aquarelles travers&eacute;es par la lumi&egrave;re, o&ugrave; la fleur n&rsquo;est jamais d&eacute;corative : elle devient souffle, mati&egrave;re et rythme. Le geste reste souple, a&eacute;rien, presque musical.",
      selectEyebrow: "S&eacute;lection",
      selectTitle: "Une &eacute;criture d&eacute;licate, jamais fragile",
      selectBody:
        "Cette s&eacute;rie met en avant la transparence, les superpositions et les accidents heureux propres &agrave; l&rsquo;aquarelle. Les compositions florales de Nadia BODNAR portent une vraie pr&eacute;sence et une &eacute;l&eacute;gance assum&eacute;e.",
      captions: [
        "Une composition florale plus foisonnante, entre jardin r&ecirc;v&eacute; et abstraction l&eacute;g&egrave;re.",
        "Une oeuvre plus douce, presque m&eacute;ditative, o&ugrave; les fleurs semblent flotter dans l'air.",
        "Une pi&egrave;ce plus ample, o&ugrave; la couleur gagne en profondeur sans perdre la transparence.",
        "Un bouquet port&eacute; par une lumi&egrave;re chaude et une construction plus affirm&eacute;e.",
        "Composition florale aux tonalit&eacute;s roses et lilas.",
        "Jeu de transparences et de branches en mouvement.",
        "Palette tendre et tension graphique plus marqu&eacute;e.",
        "Une composition plus dense, presque immersive.",
        "Une interpr&eacute;tation lumineuse et respirante.",
        "Fleurs, mati&egrave;re d&rsquo;eau et traces d&rsquo;encre.",
        "Contrastes l&eacute;gers et pulsation v&eacute;g&eacute;tale.",
        "Une composition plus &eacute;pur&eacute;e, presque suspendue.",
        "Des teintes chaudes et des nuances plus soutenues.",
        "Une lecture plus gestuelle, nerveuse et fluide.",
        "Superpositions diffuses et profondeur de champ picturale.",
        "La collection florale dans sa dimension la plus vibrante.",
      ],
      reserveEyebrow: "R&eacute;serve visible",
      reserveTitle: "Galerie",
      reserveBody:
        "Une immersion dans cette s&eacute;rie florale o&ugrave; la transparence et le mouvement r&eacute;v&egrave;lent la vitalit&eacute; de chaque bouquet, au-del&agrave; de la simple repr&eacute;sentation.",
      footerLinks: ["Accueil", "&Agrave; propos", "Contact"],
    },
    en: {
      title: "Floral | Nadia BODNAR",
      description: "Floral collection by Nadia BODNAR.",
      pageTag: "Collection",
      heading: "Floral",
      intro:
        "Watercolours carried by light, where the flower is never merely decorative: it becomes breath, substance and rhythm. The gesture stays supple, airy, almost musical.",
      selectEyebrow: "Selection",
      selectTitle: "A delicate language, never fragile",
      selectBody:
        "This series foregrounds transparency, layering and the happy accidents of watercolour. Nadia BODNAR&rsquo;s floral compositions hold a true presence and an asserted elegance.",
      captions: [
        "A richer floral composition, somewhere between a dreamed garden and light abstraction.",
        "A softer, almost meditative work, where the flowers seem to float in the air.",
        "A broader piece in which colour gains depth without losing transparency.",
        "A bouquet carried by warm light and firmer construction.",
        "Floral composition in pink and lilac tones.",
        "A play of transparency and branches in motion.",
        "A tender palette with stronger graphic tension.",
        "A denser composition, almost immersive.",
        "A luminous and breathing interpretation.",
        "Flowers, water matter and traces of ink.",
        "Light contrasts and vegetal pulse.",
        "A more stripped-back composition, almost suspended.",
        "Warmer tones and stronger nuances.",
        "A more gestural, nervous and fluid reading.",
        "Diffused overlays and pictorial depth of field.",
        "The floral collection at its most vibrant.",
      ],
      reserveEyebrow: "Visible reserve",
      reserveTitle: "Gallery",
      reserveBody:
        "An immersion into this floral series where transparency and movement reveal the vitality of each bouquet, beyond simple representation.",
      footerLinks: ["Home", "About", "Contact"],
    },
    uk: {
      title: "Квіти | Надія БОДНАР",
      description: "Квіткова серія Надії БОДНАР.",
      pageTag: "Колекція",
      heading: "Квіти",
      intro:
        "Акварелі, пронизані світлом, у яких квітка ніколи не є лише декоративною: вона стає подихом, матерією та ритмом. Жест лишається гнучким, повітряним, майже музичним.",
      selectEyebrow: "Добірка",
      selectTitle: "Делікатна мова, але не крихка",
      selectBody:
        "Ця серія розкриває прозорість, нашарування та щасливі випадковості акварелі. Квіткові композиції Надії БОДНАР мають справжню присутність і впевнену елегантність.",
      captions: [
        "Щедріша квіткова композиція між омріяним садом і легкою абстракцією.",
        "М’якша, майже медитативна робота, де квіти ніби пливуть у повітрі.",
        "Ширша композиція, у якій колір набирає глибини, не втрачаючи прозорості.",
        "Букет, підтриманий теплим світлом і чіткішою побудовою.",
        "Квіткова композиція в рожево-бузкових тонах.",
        "Гра прозорості та гілок у русі.",
        "Ніжна палітра з виразнішою графічною напругою.",
        "Щільніша композиція, майже занурювальна.",
        "Світла й дихаюча інтерпретація.",
        "Квіти, водяна матерія та сліди чорнила.",
        "Легкі контрасти та рослинний пульс.",
        "Більш очищена, майже зависла композиція.",
        "Тепліші тони та насиченіші нюанси.",
        "Більш жестова, нервова й текуча манера.",
        "Розмиті нашарування та живописна глибина.",
        "Квіткова серія у своєму найяскравішому звучанні.",
      ],
      reserveEyebrow: "Видимий резерв",
      reserveTitle: "Галерея",
      reserveBody:
        "Занурення у цю квіткову серію, де прозорість і рух розкривають життєву силу кожного букета, виходячи за межі простого зображення.",
      footerLinks: ["Головна", "Про мисткиню", "Контакти"],
    },
  }[lang];

  setPageMeta(copy.title, copy.description);
  setHTML(".eyebrow", copy.pageTag);
  setHTML(".split-hero h1", copy.heading);
  setHTML(".split-hero .hero-lead", copy.intro);
  setHTML("main > .page-section:nth-of-type(2) .section-head .eyebrow", copy.selectEyebrow);
  setHTML("main > .page-section:nth-of-type(2) .section-head h2", copy.selectTitle);
  setHTML("main > .page-section:nth-of-type(2) .section-head p", copy.selectBody);
  setGalleryCaptions(copy.captions);
  setHTML("main > .page-section:nth-of-type(3) .section-head .eyebrow", copy.reserveEyebrow);
  setHTML("main > .page-section:nth-of-type(3) .section-head h2", copy.reserveTitle);
  setHTML("main > .page-section:nth-of-type(3) .section-head p", copy.reserveBody);
  setAllHTML(".footer-links a", copy.footerLinks);
}

function applyPortraitsCopy(lang) {
  const copy = {
    fr: {
      title: "Portraits | Nadia BODNAR",
      description: "Collection de portraits de Nadia BODNAR.",
      pageTag: "Collection",
      heading: "Portraits",
      intro:
        "Les portraits de Nadia BODNAR &eacute;vitent l&rsquo;effet appuy&eacute;. Ils laissent venir la pr&eacute;sence, le silence, la fragilit&eacute; et la dignit&eacute; d&rsquo;un visage ou d&rsquo;une attitude.",
      panelEyebrows: ["Regard", "&Eacute;volution"],
      panelTitles: [
        "Une approche sensible de la figure humaine",
        "Pr&eacute;sences, attitudes, int&eacute;riorit&eacute;s",
      ],
      panelBodies: [
        "Cette collection s&rsquo;appuie sur la justesse du trait et la qualit&eacute; du vide autour du sujet. Les zones de silence participent autant au portrait que les d&eacute;tails eux-m&ecirc;mes.",
        "Les visages et les corps ne sont jamais trait&eacute;s comme des exercices de ressemblance pure. Chaque figure semble garder une part de distance, comme si le portrait devait aussi pr&eacute;server son myst&egrave;re.",
      ],
      captions: [
        "Une figure tenue par la retenue du geste et par la densit&eacute; du regard.",
        "Un portrait plus frontal, o&ugrave; la couleur accompagne la pr&eacute;sence sans la surjouer.",
        "Une autre figure, plus narrative, qui montre l'&eacute;tendue du registre figuratif.",
        "&laquo; Couleurs matinales &raquo;, un portrait plus int&eacute;rieur, construit par masses color&eacute;es et effacement.",
        "Sc&egrave;ne de regard et de m&eacute;moire, &agrave; la fronti&egrave;re entre portrait et instant v&eacute;cu.",
      ],
      reserveEyebrow: "R&eacute;serve visible",
      reserveTitle: "Galerie",
      reserveBody:
        "Cette section permet de découvrir la continuité du travail et la richesse des variations autour du visage et de la présence.",
      footerLinks: ["Accueil", "Floral", "Illustrations", "Contact"],
    },
    en: {
      title: "Portraits | Nadia BODNAR",
      description: "Portrait collection by Nadia BODNAR.",
      pageTag: "Collection",
      heading: "Portraits",
      intro:
        "Nadia BODNAR&rsquo;s portraits avoid insistence. They let presence, silence, fragility and dignity emerge through a face or an attitude.",
      panelEyebrows: ["Gaze", "Development"],
      panelTitles: ["A sensitive approach to the human figure", "Presences, attitudes, interior lives"],
      panelBodies: [
        "This collection relies on the accuracy of the line and the quality of the empty space around the subject. Areas of silence take part in the portrait as much as the details themselves.",
        "Faces and bodies are never treated as exercises in pure likeness. Each figure keeps a measure of distance, as if the portrait also needed to preserve its mystery.",
      ],
      captions: [
        "A figure held together by restraint of gesture and density of gaze.",
        "A more frontal portrait where colour supports presence without overstating it.",
        "Another, more narrative figure showing the breadth of the figurative register.",
        "&ldquo;Morning Colours&rdquo;, a more inward portrait built through colour masses and erasure.",
        "A scene of gaze and memory on the border between portrait and lived instant.",
      ],
      reserveEyebrow: "Visible reserve",
      reserveTitle: "Gallery",
      reserveBody:
        "This section reveals the continuity of the work and the rich variations around faces and presence.",
      footerLinks: ["Home", "Floral", "Illustrations", "Contact"],
    },
    uk: {
      title: "Портрети | Надія БОДНАР",
      description: "Серія портретів Надії БОДНАР.",
      pageTag: "Колекція",
      heading: "Портрети",
      intro:
        "Портрети Надії БОДНАР уникають натиску. Вони дають проявитися присутності, тиші, вразливості та гідності обличчя чи пози.",
      panelEyebrows: ["Погляд", "Розвиток"],
      panelTitles: ["Чутливий підхід до людської постаті", "Присутності, пози, внутрішні стани"],
      panelBodies: [
        "Ця серія тримається на точності лінії та якості порожнього простору довкола образу. Зони тиші тут так само важливі, як і самі деталі.",
        "Обличчя й тіла ніколи не трактуються як проста вправа на схожість. Кожна постать зберігає дистанцію, ніби портрет має берегти свою таємницю.",
      ],
      captions: [
        "Постать, утримана стриманістю жесту та щільністю погляду.",
        "Більш фронтальний портрет, де колір підтримує присутність без надмірності.",
        "Інша, більш оповідна постать, що показує широту фігуративного регістру.",
        "&laquo;Ранкові кольори&raquo; — більш внутрішній портрет, побудований кольоровими масами та стиранням.",
        "Сцена погляду й пам’яті на межі портрета та прожитої миті.",
      ],
      reserveEyebrow: "Видимий резерв",
      reserveTitle: "Галерея",
      reserveBody:
        "Цей розділ дозволяє відчути тяглість пошуку та багатство варіацій навколо обличчя й людської присутності.",
      footerLinks: ["Головна", "Квіти", "Ілюстрації", "Контакти"],
    },
  }[lang];

  setPageMeta(copy.title, copy.description);
  setHTML(".eyebrow", copy.pageTag);
  setHTML(".split-hero h1", copy.heading);
  setHTML(".split-hero .hero-lead", copy.intro);
  setAllHTML(".feature-grid .panel .eyebrow", copy.panelEyebrows);
  setAllHTML(".feature-grid .panel h2", copy.panelTitles);
  setAllHTML(".feature-grid .panel p", copy.panelBodies);
  setGalleryCaptions({
    "2_Portraits/portrait-aquarelle-42-homme-souriant.jpg": copy.captions[1],
    "2_Portraits/portrait-aquarelle-41-femme-tresse.jpg": copy.captions[2],
    "2_Portraits/portrait-aquarelle-46-nu-couleurs-matinales.jpg": copy.captions[3],
    "2_Portraits/portrait-aquarelle-49-visiteur-musee-regard-tableau.jpg": copy.captions[4],
  });
  setHTML("main > .page-section:nth-of-type(3) .section-head .eyebrow", copy.reserveEyebrow);
  setHTML("main > .page-section:nth-of-type(3) .section-head h2", copy.reserveTitle);
  setHTML("main > .page-section:nth-of-type(3) .section-head p", copy.reserveBody);
  setAllHTML(".footer-links a", copy.footerLinks);
}

function applyIllustrationsCopy(lang) {
  const copy = {
    fr: {
      title: "Illustrations | Nadia BODNAR",
      description: "Travail d'illustration de Nadia BODNAR pour un livre de po&eacute;sie.",
      pageTag: "Collection",
      heading: "Illustrations",
      intro:
        "Cette s&eacute;rie r&eacute;unit un travail d'illustration r&eacute;alis&eacute; pour un livre de po&eacute;sie. On y retrouve une &eacute;criture plus symbolique, plus narrative aussi, o&ugrave; l'image dialogue avec le texte sans perdre la d&eacute;licatesse propre &agrave; l'aquarelle.",
      eyebrow: "Livre illustr&eacute;",
      title2: "Un registre plus libre, entre image int&eacute;rieure et r&eacute;cit",
      body:
        "Ici, Nadia BODNAR quitte le seul motif observ&eacute; pour construire des sc&egrave;nes plus allusives. Les personnages, les architectures et les symboles y portent une part de conte, de m&eacute;moire et d'imaginaire.",
      captions: [
        "Une image de couverture qui annonce d'embl&eacute;e le ton po&eacute;tique et narratif de la s&eacute;rie.",
        "Deux figures abrit&eacute;es sous une architecture r&ecirc;v&eacute;e, entre enfance, refuge et d&eacute;placement.",
        "Une sc&egrave;ne plus symbolique, o&ugrave; l'objet, l'oiseau et la lumi&egrave;re ouvrent un espace d'interpr&eacute;tation.",
        "Une composition o&ugrave; la narration reste sugg&eacute;r&eacute;e, tenue par la couleur et par le rythme des formes.",
        "Le trait reste l&eacute;ger, mais l'image affirme une vraie pr&eacute;sence de conte contemporain.",
        "Une autre variation o&ugrave; l'aquarelle garde sa transparence tout en installant un climat plus construit.",
      ],
      reserveEyebrow: "R&eacute;serve visible",
      reserveTitle: "Galerie",
      reserveBody:
        "Cette série permet de découvrir la continuité du travail et la richesse des variations autour de l'illustration et du récit.",
      footerLinks: ["Accueil", "Portraits", "Paysages", "Contact"],
    },
    en: {
      title: "Illustrations | Nadia BODNAR",
      description: "Illustration work by Nadia BODNAR for a book of poetry.",
      pageTag: "Collection",
      heading: "Illustrations",
      intro:
        "This series brings together illustration work created for a poetry book. It reveals a more symbolic and narrative language, where the image speaks with the text without losing the delicacy of watercolour.",
      eyebrow: "Illustrated book",
      title2: "A freer register between inner image and narrative",
      body:
        "Here Nadia BODNAR moves away from the purely observed motif to build more allusive scenes. Characters, architecture and symbols all carry a share of tale, memory and imagination.",
      captions: [
        "A cover image that immediately sets the poetic and narrative tone of the series.",
        "Two figures sheltered beneath a dreamed architecture, between childhood, refuge and displacement.",
        "A more symbolic scene in which object, bird and light open a space for interpretation.",
        "A composition where narration remains suggested, held by colour and the rhythm of forms.",
        "The line stays light, yet the image asserts a real presence of contemporary tale.",
        "Another variation where watercolour keeps its transparency while establishing a more structured atmosphere.",
      ],
      reserveEyebrow: "Visible reserve",
      reserveTitle: "Gallery",
      reserveBody:
        "This series reveals the continuity of the work and the rich variations around illustration and narrative.",
      footerLinks: ["Home", "Portraits", "Landscapes", "Contact"],
    },
    uk: {
      title: "Ілюстрації | Надія БОДНАР",
      description: "Ілюстраційний цикл Надії БОДНАР для поетичної книжки.",
      pageTag: "Колекція",
      heading: "Ілюстрації",
      intro:
        "Ця серія об’єднує ілюстрації, створені для поетичної книжки. Тут відчувається більш символічна й оповідна мова, де зображення взаємодіє з текстом, не втрачаючи делікатності акварелі.",
      eyebrow: "Ілюстрована книжка",
      title2: "Вільніший регістр між внутрішнім образом і оповіддю",
      body:
        "Тут Надія БОДНАР відходить від самого лише спостереженого мотиву, щоб будувати натякові сцени. Персонажі, архітектури та символи несуть у собі казку, пам’ять і уяву.",
      captions: [
        "Обкладинка, яка відразу задає поетичний і оповідний тон усієї серії.",
        "Дві постаті під уявною архітектурою між дитинством, прихистком і переміщенням.",
        "Більш символічна сцена, де предмет, птах і світло відкривають простір для тлумачення.",
        "Композиція, у якій наратив лишається лише натяком і тримається кольором та ритмом форм.",
        "Лінія лишається легкою, але образ набуває справжньої присутності сучасної казки.",
        "Ще одна варіація, де акварель зберігає прозорість, створюючи водночас більш побудовану атмосферу.",
      ],
      reserveEyebrow: "Видимий резерв",
      reserveTitle: "Галерея",
      reserveBody:
        "Цей цикл дозволяє відчути тяглість пошуку та багатство варіацій навколо ілюстрації та оповіді.",
      footerLinks: ["Головна", "Портрети", "Пейзажі", "Контакти"],
    },
  }[lang];

  setPageMeta(copy.title, copy.description);
  setHTML(".eyebrow", copy.pageTag);
  setHTML(".split-hero h1", copy.heading);
  setHTML(".split-hero .hero-lead", copy.intro);
  setHTML("main > .page-section:nth-of-type(2) .section-head .eyebrow", copy.eyebrow);
  setHTML("main > .page-section:nth-of-type(2) .section-head h2", copy.title2);
  setHTML("main > .page-section:nth-of-type(2) .section-head p", copy.body);
  setGalleryCaptions(copy.captions);
  setHTML("main > .page-section:nth-of-type(3) .section-head .eyebrow", copy.reserveEyebrow);
  setHTML("main > .page-section:nth-of-type(3) .section-head h2", copy.reserveTitle);
  setHTML("main > .page-section:nth-of-type(3) .section-head p", copy.reserveBody);
  setAllHTML(".footer-links a", copy.footerLinks);
}

function applyPaysagesCopy(lang) {
  const copy = {
    fr: {
      title: "Paysages | Nadia BODNAR",
      description: "Collection paysages de Nadia BODNAR.",
      pageTag: "Collection",
      heading: "Paysages",
      intro:
        "Les paysages de Nadia BODNAR saisissent moins une vue qu&rsquo;une respiration. Les lieux y deviennent des climats &eacute;motionnels, travaill&eacute;s par les transparences et les &eacute;clats de lumi&egrave;re.",
      panelEyebrows: ["Ambiance", "Lieux habit&eacute;s"],
      panelTitles: ["Un paysage qui raconte aussi le temps", "Du motif vers l'atmosph&egrave;re"],
      panelBodies: [
        "L&rsquo;architecture, la v&eacute;g&eacute;tation et les passages de couleur se r&eacute;pondent dans une atmosph&egrave;re &agrave; la fois paisible et vibrante. Le motif devient un pr&eacute;texte &agrave; une &eacute;motion visuelle plus ample.",
        "Qu'il s'agisse d'un chemin, d'une fa&ccedil;ade ou d'un horizon plus ouvert, le paysage sert ici &agrave; faire monter une sensation de saison, d'heure et de silence.",
      ],
      captions: [
        "Une sc&egrave;ne plus lumineuse, o&ugrave; la profondeur na&icirc;t de la r&eacute;serve et des transparences.",
        "Un paysage travers&eacute; par l'air et la lumi&egrave;re, sans lourdeur descriptive.",
        "&laquo; Sur la route d'hiver &raquo;, une composition &eacute;pur&eacute;e o&ugrave; le froid devient lumi&egrave;re.",
        "Architecture, v&eacute;g&eacute;tation et lumi&egrave;re : un paysage sensible, entre observation et interpr&eacute;tation.",
      ],
      reserveEyebrow: "R&eacute;serve visible",
      reserveTitle: "Galerie",
      reserveBody:
        "Cette série de paysages témoigne de la recherche constante de l'artiste sur la lumière et l'atmosphère des lieux.",
      footerLinks: ["Accueil", "Illustrations", "Vie citadine", "Contact"],
    },
    en: {
      title: "Landscapes | Nadia BODNAR",
      description: "Landscape collection by Nadia BODNAR.",
      pageTag: "Collection",
      heading: "Landscapes",
      intro:
        "Nadia BODNAR&rsquo;s landscapes capture less a view than a breathing space. Places become emotional climates worked through transparencies and flashes of light.",
      panelEyebrows: ["Atmosphere", "Inhabited places"],
      panelTitles: ["A landscape that also tells time", "From motif to atmosphere"],
      panelBodies: [
        "Architecture, vegetation and passages of colour answer each other in an atmosphere that is both calm and vibrant. The motif becomes a pretext for a wider visual emotion.",
        "Whether it is a path, a fa&ccedil;ade or a more open horizon, landscape serves here to summon a sense of season, hour and silence.",
      ],
      captions: [
        "A brighter scene where depth emerges through reserve and transparency.",
        "A landscape carried by air and light, without descriptive heaviness.",
        "&ldquo;On the Winter Road&rdquo;, a stripped-down composition where cold becomes light.",
        "Architecture, vegetation and light: a sensitive landscape between observation and interpretation.",
      ],
      reserveEyebrow: "Visible reserve",
      reserveTitle: "Gallery",
      reserveBody:
        "This landscape series testifies to the artist's constant exploration of light and the atmosphere of places.",
      footerLinks: ["Home", "Illustrations", "City life", "Contact"],
    },
    uk: {
      title: "Пейзажі | Надія БОДНАР",
      description: "Пейзажна серія Надії БОДНАР.",
      pageTag: "Колекція",
      heading: "Пейзажі",
      intro:
        "Пейзажі Надії БОДНАР схоплюють не стільки вид, скільки подих простору. Місця тут стають емоційними кліматами, вибудуваними прозорістю та спалахами світла.",
      panelEyebrows: ["Атмосфера", "Заселені місця"],
      panelTitles: ["Пейзаж, який розповідає і про час", "Від мотиву до атмосфери"],
      panelBodies: [
        "Архітектура, рослинність і кольорові переходи відповідають одне одному в атмосфері, що водночас тиха й жива. Мотив стає приводом для ширшого візуального почуття.",
        "Чи це дорога, фасад, чи відкритіший обрій, пейзаж тут викликає відчуття пори року, години й тиші.",
      ],
      captions: [
        "Світліша сцена, де глибина народжується з резерву та прозорості.",
        "Пейзаж, пронизаний повітрям і світлом, без описової важкості.",
        "&laquo;На зимовій дорозі&raquo; — очищена композиція, у якій холод стає світлом.",
        "Архітектура, рослинність і світло: чутливий пейзаж між спостереженням та інтерпретацією.",
      ],
      reserveEyebrow: "Видимий резерв",
      reserveTitle: "Галерея",
      reserveBody:
        "Ця пейзажна серія свідчить про постійний пошук художницею світла та атмосфери різних місць.",
      footerLinks: ["Головна", "Ілюстрації", "Міське життя", "Контакти"],
    },
  }[lang];

  setPageMeta(copy.title, copy.description);
  setHTML(".eyebrow", copy.pageTag);
  setHTML(".split-hero h1", copy.heading);
  setHTML(".split-hero .hero-lead", copy.intro);
  setAllHTML(".feature-grid .panel .eyebrow", copy.panelEyebrows);
  setAllHTML(".feature-grid .panel h2", copy.panelTitles);
  setAllHTML(".feature-grid .panel p", copy.panelBodies);
  setGalleryCaptions(copy.captions);
  setHTML("main > .page-section:nth-of-type(3) .section-head .eyebrow", copy.reserveEyebrow);
  setHTML("main > .page-section:nth-of-type(3) .section-head h2", copy.reserveTitle);
  setHTML("main > .page-section:nth-of-type(3) .section-head p", copy.reserveBody);
  setAllHTML(".footer-links a", copy.footerLinks);
}

function applyCityCopy(lang) {
  const copy = {
    fr: {
      title: "Vie citadine | Nadia BODNAR",
      description: "Collection vie citadine figurative de Nadia BODNAR.",
      pageTag: "Collection",
      heading: "Vie citadine",
      intro:
        "La ville appara&icirc;t ici comme une sc&egrave;ne en mouvement. Silhouettes, reflets, foule, attente ou passage : Nadia BODNAR construit un r&eacute;cit urbain fluide, contemporain et imm&eacute;diatement habit&eacute;.",
      eyebrow: "S&eacute;quence urbaine",
      title2: "Des silhouettes qui racontent le monde d&rsquo;aujourd&rsquo;hui",
      body:
        "Cette s&eacute;rie montre un versant plus construit et plus nerveux du travail de Nadia BODNAR, o&ugrave; l'espace public devient presque un d&eacute;cor de th&eacute;&acirc;tre.",
      captions: [
        "&laquo; Paris face cach&eacute;e &raquo; montre une ville plus int&eacute;rieure, presque secr&egrave;te.",
        "Une composition r&eacute;cente o&ugrave; les figures et l'architecture s'organisent dans un m&ecirc;me mouvement.",
        "&laquo; Paris belle &eacute;poque &raquo;, une sc&egrave;ne urbaine plus narrative, charg&eacute;e d&rsquo;atmosph&egrave;re et d&rsquo;&eacute;l&eacute;gance.",
        "Une ville comme th&eacute;&acirc;tre du mouvement et des croisements.",
        "Une sc&egrave;ne figurative qui affirme le go&ucirc;t de Nadia BODNAR pour la narration urbaine.",
        "Pr&eacute;sence humaine, flux et reflets.",
        "Une densit&eacute; visuelle plus soutenue.",
        "Un cadrage urbain &agrave; la fois vif et atmosph&eacute;rique.",
        "Gestes rapides, silhouettes et contre-jours.",
        "Une lecture plus narrative de l&rsquo;espace public.",
        "Transparences et &eacute;nergie du passage.",
        "Figures en suspension dans la lumi&egrave;re.",
        "Une composition au rythme tr&egrave;s contemporain.",
        "Une tension calme entre architecture et pr&eacute;sence humaine.",
        "Un autre fragment de ville, plus spontan&eacute;, plus direct.",
      ],
      reserveEyebrow: "R&eacute;serve visible",
      reserveTitle: "Galerie",
      reserveBody:
        "Un panorama de sc&egrave;nes urbaines qui capturent le rythme, les ombres et les silhouettes de la ville, t&eacute;moignant d'une vision contemporaine et vivante.",
      footerLinks: ["Accueil", "Paysages", "Expositions", "Contact"],
    },
    en: {
      title: "City life | Nadia BODNAR",
      description: "Figurative city life collection by Nadia BODNAR.",
      pageTag: "Collection",
      heading: "City life",
      intro:
        "The city appears here as a moving stage. Silhouettes, reflections, crowds, waiting and passing through: Nadia BODNAR builds an urban narrative that is fluid, contemporary and immediately inhabited.",
      eyebrow: "Urban sequence",
      title2: "Silhouettes that speak about the world of today",
      body:
        "This series reveals a more constructed and more nervous side of Nadia BODNAR&rsquo;s work, where public space becomes almost theatrical scenery.",
      captions: [
        "&ldquo;Hidden Paris&rdquo; shows a city that feels more inward, almost secret.",
        "A recent composition where figures and architecture organise themselves in a single movement.",
        "&ldquo;Paris belle &eacute;poque&rdquo;, a more narrative urban scene charged with atmosphere and elegance.",
        "A city as a theatre of movement and crossings.",
        "A figurative scene that confirms Nadia BODNAR&rsquo;s taste for urban storytelling.",
        "Human presence, flow and reflections.",
        "A more sustained visual density.",
        "An urban framing that is both lively and atmospheric.",
        "Quick gestures, silhouettes and backlighting.",
        "A more narrative reading of public space.",
        "Transparency and the energy of passing through.",
        "Figures suspended in light.",
        "A composition with a very contemporary rhythm.",
        "A quiet tension between architecture and human presence.",
        "Another fragment of city, more spontaneous and more direct.",
      ],
      reserveEyebrow: "Visible reserve",
      reserveTitle: "Gallery",
      reserveBody:
        "A panorama of urban scenes capturing the rhythm, shadows and silhouettes of the city, testifying to a contemporary and living vision.",
      footerLinks: ["Home", "Landscapes", "Exhibitions", "Contact"],
    },
    uk: {
      title: "Міське життя | Надія БОДНАР",
      description: "Фігуративна серія міського життя Надії БОДНАР.",
      pageTag: "Колекція",
      heading: "Міське життя",
      intro:
        "Місто постає тут як сцена в русі. Силуети, відблиски, натовп, очікування чи перехід: Надія БОДНАР вибудовує міську оповідь, текучу, сучасну й одразу заселену людською присутністю.",
      eyebrow: "Міська послідовність",
      title2: "Силуети, що розповідають про сьогодення",
      body:
        "Ця серія показує більш побудований і нервовий бік роботи Надії БОДНАР, де публічний простір майже стає театральною декорацією.",
      captions: [
        "&laquo;Прихований Париж&raquo; показує більш внутрішнє, майже таємне місто.",
        "Недавня композиція, де постаті й архітектура організовуються в єдиному русі.",
        "&laquo;Paris belle &eacute;poque&raquo; — більш оповідна міська сцена, наповнена атмосферою та елегантністю.",
        "Місто як театр руху й перетинів.",
        "Фігуративна сцена, що підтверджує любов Надії БОДНАР до міської оповіді.",
        "Людська присутність, потік і відблиски.",
        "Більш насичена візуальна щільність.",
        "Міське кадрування, одночасно живе й атмосферне.",
        "Швидкі жести, силуети й контрове світло.",
        "Більш оповідне прочитання публічного простору.",
        "Прозорість і енергія проходу.",
        "Постаті, завислі у світлі.",
        "Композиція з дуже сучасним ритмом.",
        "Спокійна напруга між архітектурою та людською присутністю.",
        "Ще один уламок міста — спонтанніший і пряміший.",
      ],
      reserveEyebrow: "Видимий резерв",
      reserveTitle: "Галерея",
      reserveBody:
        "Панорама міських сцен, що фіксують ритм, тіні та силуети міста, свідчачи про сучасне й живе бачення.",
      footerLinks: ["Головна", "Пейзажі", "Виставки", "Контакти"],
    },
  }[lang];

  setPageMeta(copy.title, copy.description);
  setHTML(".eyebrow", copy.pageTag);
  setHTML(".split-hero h1", copy.heading);
  setHTML(".split-hero .hero-lead", copy.intro);
  setHTML("main > .page-section:nth-of-type(2) .section-head .eyebrow", copy.eyebrow);
  setHTML("main > .page-section:nth-of-type(2) .section-head h2", copy.title2);
  setHTML("main > .page-section:nth-of-type(2) .section-head p", copy.body);
  setGalleryCaptions(copy.captions);
  setHTML("main > .page-section:nth-of-type(3) .section-head .eyebrow", copy.reserveEyebrow);
  setHTML("main > .page-section:nth-of-type(3) .section-head h2", copy.reserveTitle);
  setHTML("main > .page-section:nth-of-type(3) .section-head p", copy.reserveBody);
  setAllHTML(".footer-links a", copy.footerLinks);
}

function applyExpositionsCopy(lang) {
  const copy = {
    fr: {
      title: "Expositions | Nadia BODNAR",
      description: "Salons, expositions et vernissages de Nadia BODNAR, avec photos et articles de presse.",
      pageTag: "Parcours public",
      heading: "Salons, expositions & vernissages",
      intro:
        "Cette page r&eacute;unit quelques accrochages document&eacute;s de Nadia BODNAR, avec photographies, lieux, ann&eacute;es et relais de presse.",
      eyebrow: "Rep&egrave;res",
      title2: "Quelques expositions d&eacute;j&agrave; document&eacute;es",
      body:
        "Retour en images sur les expositions et les vernissages de Nadia BODNAR.",
      eventMeta: ["Baho &bull; Vernissage le 30 mai 2026", "Narbonne &bull; Juin 2026", "Béziers &bull; 2025", "Montgermont &bull; 2025", "Perpignan &bull; 30 mai au 30 juin 2024", "Rivesaltes &bull; 2022", "Baho &bull; 2022"],
      eventTitles: ["Printemps des Arts 2026", "Vue sur Cours : 24 Bouquets de Saison", "Exposition à Béziers", "Exposition à Montgermont", "Palais des Rois de Majorque", "Médiathèque", "Printemps des Arts"],
      eventBodies: [
        "Pour la quatrième année, Nadia BODNAR est invitée par M. et Mme Ducasssy à exposer au Printemps des Arts de Baho, avec un vernissage annoncé le samedi 30 mai 2026.",
        "Au cœur du centre historique de Narbonne, la galerie Vue sur Cours accueille les aquarelles de la série « 24 Bouquets de Saison ». Une exploration des rythmes de la nature, des floraisons et des lumières au fil des saisons.",
        "Plusieurs tableaux exposés à Béziers, l'artiste devant un accrochage de ses oeuvres.",
        "Le tableau <em>Catalan de souche</em> a été sélectionné par le jury pour participer au 29e Salon de l'Aquarelle de Montgermont.",
        "L’exposition « Balade ensoleillée » s’est tenue dans les appartements royaux à la suite d’un concours sélectif. Le texte conservé mentionne le Département des Pyrénées-Orientales et l’équipe de Laurent Coll.",
        "Exposition présentée à Rivesaltes, documentée par une photographie d'accrochage et par deux relais de presse conservés.",
        "Un article de L’Indépendant documente cet événement autour d'une exposition majeure et de rencontres avec les artistes.",
      ],
      galleryCaptions: [
        "Vue du vernissage au Palais des Rois de Majorque, dans un cadre qui donne une autre ampleur &agrave; l'accrochage.",
        "Une image du lieu lui-m&ecirc;me, qui rappelle le caract&egrave;re singulier de cette exposition &agrave; Perpignan.",
      ],
      footerLinks: ["Accueil", "&Agrave; propos", "Contact"],
    },
    en: {
      title: "Exhibitions | Nadia BODNAR",
      description: "Shows, exhibitions and openings by Nadia BODNAR, with photographs and press articles.",
      pageTag: "Public path",
      heading: "Shows, exhibitions & openings",
      intro:
        "This page gathers several documented hangings by Nadia BODNAR, with photographs, places, years and press references.",
      eyebrow: "Key points",
      title2: "A few exhibitions already documented",
      body:
        "A look back at Nadia BODNAR's exhibitions and openings, in pictures.",
      eventMeta: ["Baho &bull; Opening on 30 May 2026", "Narbonne &bull; June 2026", "Béziers &bull; 2025", "Montgermont &bull; 2025", "Perpignan &bull; 30 May to 30 June 2024", "Rivesaltes &bull; 2022", "Baho &bull; 2022"],
      eventTitles: ["Printemps des Arts 2026", "Vue sur Cours: 24 Bouquets de Saison", "Exhibition in Béziers", "Exhibition in Montgermont", "Palace of the Kings of Majorca", "Media library", "Spring Arts Festival"],
      eventBodies: [
        "For the fourth year, Nadia BODNAR is invited by Mr and Mrs Ducasssy to exhibit at the Printemps des Arts in Baho, with the opening announced for Saturday 30 May 2026.",
        "In the heart of Narbonne's historic centre, the Vue sur Cours gallery presents watercolours from the series « 24 Bouquets de Saison ». The works explore the rhythms of nature, blossoms and changing light throughout the seasons.",
        "A preserved photograph shows Nadia BODNAR in front of a hanging of her works presented in Béziers.",
        "The painting <em>Catalan de souche</em> was selected by the jury for the 29th Watercolour Salon of Montgermont.",
        "The exhibition “Balade ensoleillée” was held in the king’s apartments after participation in a competition. The preserved text mentions the Pyrénées-Orientales Department and Laurent Coll’s team.",
        "An exhibition presented in Rivesaltes, documented through an installation photograph and two press mentions kept in the archive.",
        "An article in L’Indépendant documents this event around a major exhibition and meetings with artists.",
      ],
      galleryCaptions: [
        "View of the opening at the Palace of the Kings of Majorca, in a setting that gives the hanging a different scale.",
        "An image of the place itself, recalling the singular character of this exhibition in Perpignan.",
      ],
      footerLinks: ["Home", "About", "Contact", "Artmajeur"],
    },
    uk: {
      title: "Салони та виставки | Надія БОДНАР",
      description: "Салони, виставки та вернісажі Надії БОДНАР з фотографіями та пресою.",
      pageTag: "Публічний шлях",
      heading: "Салони, виставки та вернісажі",
      intro:
        "Ця сторінка об’єднує кілька задокументованих показів Надії БОДНАР: фотографії, місця, роки та згадки у пресі.",
      eyebrow: "Орієнтири",
      title2: "Кілька вже задокументованих виставок",
      body:
        "Світлини з виставок і вернісажів Надії БОДНАР.",
      eventMeta: [
        "Бао &bull; Вернісаж 30 травня 2026",
        "Нарбонна &bull; Червень 2026",
        "Безьє &bull; 2025",
        "Монжермонт &bull; 2025",
        "Перпіньян &bull; 30 травня - 30 червня 2024",
        "Рівезальт &bull; 2022",
        "Бао &bull; 2022",
      ],
      eventTitles: [
        "Весна мистецтв 2026",
        "Vue sur Cours: 24 Bouquets de Saison",
        "Виставка в Безьє",
        "Виставка в Монжермонті",
        "Палац королів Майорки",
        "Медіатека",
        "Весна мистецтв",
      ],
      eventBodies: [
        "Уже четвертий рік пан та пані Дюкасі запрошують Надію БОДНАР виставляти свої роботи на виставці «Весна мистецтв» у Бао. Вернісаж анонсовано на суботу, 30 травня 2026 року.",
        "У самому серці історичного центру Нарбонни галерея Vue sur Cours представляє акварелі із серії «24 Bouquets de Saison». Це живописне дослідження ритмів природи, цвітіння та світла впродовж різних пір року.",
        "Збережена фотографія показує Надію БОДНАР перед експозицією її робіт у Безьє.",
        "Картина <em>Catalan de souche</em> була відібрана журі для 29-го Акварельного салону в Монжермонті.",
        "Виставка «Balade ensoleillée» у королівських апартаментах відбулася після участі в конкурсі. Збережений текст згадує Департамент Pyrénées-Orientales та команду Laurent Coll.",
        "Виставка в Рівезальті, задокументована фотографією експозиції та двома згадками у пресі, що зберігаються в архіві.",
        "Стаття в L’Indépendant документує цю подію навколо великої виставки та зустрічей з митцями.",
      ],
      galleryCaptions: [
        "Вид вернісажу в Палаці королів Майорки, де сам простір надає експозиції іншого масштабу.",
        "Зображення самого місця, яке підкреслює особливий характер цієї виставки в Перпіньяні.",
      ],
      footerLinks: ["Головна", "Про мисткиню", "Контакти"],
    },
  }[lang];

  setPageMeta(copy.title, copy.description);
  setHTML(".eyebrow", copy.pageTag);
  setHTML(".split-hero h1", copy.heading);
  setHTML(".split-hero .hero-lead", copy.intro);
  setHTML("main > .page-section:nth-of-type(2) .section-head .eyebrow", copy.eyebrow);
  setHTML("main > .page-section:nth-of-type(2) .section-head h2", copy.title2);
  setHTML("main > .page-section:nth-of-type(2) .section-head p", copy.body);
  setAllHTML(".event-card .event-meta", copy.eventMeta);
  setAllHTML(".event-card h3", copy.eventTitles);
  setAllHTML(".event-card p", copy.eventBodies);
  setAllHTML("[data-exhibition-instagram]", Array(2).fill({ fr: "Publication Instagram", en: "Instagram post", uk: "Допис в Instagram" }[lang]));
  setText("[data-exhibition-gallery]", { fr: "La galerie", en: "The gallery", uk: "Галерея" }[lang]);
  setGalleryCaptions(copy.galleryCaptions);
  setAllHTML(".footer-links a", copy.footerLinks);
}

function applyPalaisCopy(lang) {
  const copy = {
    fr: {
      title: "Exposition au Palais des Rois de Majorque | Nadia Bodnar",
      description: "Article consacré à l'exposition de Nadia Bodnar au Palais des Rois de Majorque à Perpignan.",
      pageTag: "Article d'exposition",
      heading: "Palais des Rois de Majorque",
      intro: "Exposition &laquo; Balade ensoleill&eacute;e &raquo; &agrave; Perpignan, du 30 mai au 30 juin 2024, dans les appartements du roi.",
      eyebrow: "Contexte",
      title2: "Une exposition dans un lieu imposant",
      body: "Le texte conservé pour cet événement remercie le Conseil Général Départemental des Pyrénées-Orientales pour l'organisation du projet, ainsi que l'équipe de Laurent Coll pour la mise en place de l'accrochage. L'ensemble compose un moment important du parcours public de Nadia BODNAR : l'exposition prend place dans les appartements du roi, dans un cadre qui amplifie la lecture des aquarelles et leur dialogue avec l'architecture du lieu.",
      pressMeta: "Presse &bull; 2024",
      pressTitle: "Parution autour de l'exposition",
      pressBody: "Une coupure illustr&eacute;e qui accompagne le vernissage et documente la pr&eacute;sence de l'artiste dans ce lieu patrimonial.",
      quote: "Exposer ses tableaux dans le palais des rois de Majorque est imposant. Je suis de celles qui aiment participer &agrave; des comp&eacute;titions. C'est pourquoi j'ai envoy&eacute; des images de mes aquarelles &agrave; un concours de l'Etat et j'ai re&ccedil;u une proposition d'exposition dans les appartements du roi.",
      footerLinks: ["Accueil", "&Agrave; propos", "Expositions", "Contact"],
    },
    en: {
      title: "Exhibition at the Palace of the Kings of Majorca | Nadia Bodnar",
      description: "Article dedicated to Nadia Bodnar's exhibition at the Palace of the Kings of Majorca in Perpignan.",
      pageTag: "Exhibition article",
      heading: "Palace of the Kings of Majorca",
      intro: "Exhibition &ldquo;Balade ensoleill&eacute;e&rdquo; in Perpignan, from May 30 to June 30, 2024, in the king's apartments.",
      eyebrow: "Context",
      title2: "An exhibition in an imposing venue",
      body: "The text preserved for this event thanks the Conseil G&eacute;n&eacute;ral D&eacute;partemental des Pyr&eacute;n&eacute;es-Orientales for organizing the project, as well as Laurent Coll's team for setting up the exhibition. The whole constitutes an important moment in Nadia BODNAR's public career: the exhibition takes place in the king's apartments, in a setting that amplifies the reading of the watercolours and their dialogue with the architecture of the place.",
      pressMeta: "Press &bull; 2024",
      pressTitle: "Publication around the exhibition",
      pressBody: "An illustrated clipping that accompanies the opening and documents the artist's presence in this heritage site.",
      quote: "Exhibiting my paintings in the Palace of the Kings of Majorca is imposing. I am one of those who like to participate in competitions. That's why I sent images of my watercolours to a state competition and received a proposal for an exhibition in the king's apartments.",
      footerLinks: ["Home", "About", "Exhibitions", "Contact"],
    },
    uk: {
      title: "Виставка в Палаці королів Майорки | Надія Боднар",
      description: "Стаття, присвячена виставці Надії Боднар у Палаці королів Майорки в Перпіньяні.",
      pageTag: "Стаття про виставку",
      heading: "Палац королів Майорки",
      intro: "Виставка «Balade ensoleill&eacute;e» у Перпіньяні, з 30 травня по 30 червня 2024 року, в королівських апартаментах.",
      eyebrow: "Контекст",
      title2: "Виставка у величному місці",
      body: "Текст, збережений для цієї події, висловлює подяку Генеральній раді департаменту Східні Піренеї за організацію проєкту, а також команді Лорана Колля за підготовку експозиції. Все це становить важливий момент у публічному шляху Надії БОДНАР: виставка проходить у королівських апартаментах, у просторі, що підсилює сприйняття акварелей та їхній діалог з архітектурою місця.",
      pressMeta: "Преса &bull; 2024",
      pressTitle: "Публікація про виставку",
      pressBody: "Ілюстрована вирізка, що супроводжує вернісаж і фіксує присутність художниці в цьому об'єкті культурної спадщини.",
      quote: "Виставляти свої картини в Палаці королів Майорки — це вельми відповідально. Я з тих, хто любить брати участь у конкурсах. Тому я надіслала зображення своїх акварелей на державний конкурс і отримала пропозицію щодо виставки в королівських апартаментах.",
      footerLinks: ["Головна", "Про мисткиню", "Виставки", "Контакти"],
    },
  }[lang];

  setPageMeta(copy.title, copy.description);
  setHTML(".eyebrow", copy.pageTag);
  setHTML(".split-hero h1", copy.heading);
  setHTML(".split-hero .hero-lead", copy.intro);
  setHTML("main > .page-section:nth-of-type(2) .section-head .eyebrow", copy.eyebrow);
  setHTML("main > .page-section:nth-of-type(2) .section-head h2", copy.title2);
  setHTML("main > .page-section:nth-of-type(2) .section-head p", copy.body);
  setHTML(".press-card .event-meta", copy.pressMeta);
  setHTML(".press-card h3", copy.pressTitle);
  setHTML(".press-card p", copy.pressBody);
  setHTML(".article-quote p", copy.quote);
  setAllHTML(".footer-links a", copy.footerLinks);
}

function applyLatestCopy(lang) {
  const copy = LATEST_COPY[lang];
  setPageMeta(copy.title, copy.description);
  setText("[data-latest-eyebrow]", copy.eyebrow);
  setText("[data-latest-heading]", copy.heading);
  setText("[data-latest-intro]", copy.intro);
  setAllHTML(".footer-links a", copy.footerLinks);
}

function applyPageTranslations(pageKey, lang) {
  if (pageKey === "latest") {
    applyLatestCopy(lang);
    return;
  }

  if (pageKey === "index") {
    applyIndexCopy(lang);
    initHomeCarousel();
    renderHomeCarousel(lang);
    return;
  }

  if (pageKey === "about") {
    applyAboutCopy(lang);
    return;
  }

  if (pageKey === "contact") {
    applyContactCopy(lang);
    return;
  }

  if (pageKey === "floral") {
    applyFloralCopy(lang);
    return;
  }

  if (pageKey === "portraits") {
    applyPortraitsCopy(lang);
    return;
  }

  if (pageKey === "illustrations") {
    applyIllustrationsCopy(lang);
    return;
  }

  if (pageKey === "paysages") {
    applyPaysagesCopy(lang);
    return;
  }

  if (pageKey === "city") {
    applyCityCopy(lang);
    return;
  }

  if (pageKey === "expositions") {
    applyExpositionsCopy(lang);
    return;
  }

  if (pageKey === "palais") {
    applyPalaisCopy(lang);
  }
}

function getPreferredLanguage() {
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (SUPPORTED_LANGUAGES.includes(stored)) {
    return stored;
  }
  return "fr";
}

function setGalleryCaptions(captions) {
  document.querySelectorAll(".gallery-grid .gallery-item").forEach((figure, index) => {
    const image = figure.querySelector("img");
    const source = image?.getAttribute("src");
    const key = window.normalizeArtworkSrc?.(source) || source;
    const description = Array.isArray(captions) ? captions[index] : captions[key];
    if (description === undefined) return;
    figure.dataset.galleryCaption = decodeHTML(description);
    if (typeof window.buildArtworkMeta !== "function") {
      const caption = figure.querySelector(":scope > figcaption");
      if (caption) caption.innerHTML = description;
    }
  });
}

function buildArtworkMetaBlock(record, description) {
  const options = description === undefined ? {} : { description };
  return window.buildArtworkMeta?.(record, options) || null;
}

function enhanceStaticGalleryMetadata() {
  if (typeof window.getArtworkRecord !== "function" || typeof window.buildArtworkMeta !== "function") return;
  document.querySelectorAll(".gallery-grid .gallery-item").forEach((figure) => {
    const img = figure.querySelector("img");
    if (!img) return;
    const record = window.getArtworkRecord(img.getAttribute("src"));
    if (!figure.hasAttribute("data-gallery-caption")) {
      const caption = figure.querySelector(":scope > figcaption");
      const description = caption?.querySelector(".artwork-description") || (caption?.classList.contains("artwork-meta") ? null : caption);
      figure.dataset.galleryCaption = description?.textContent.trim() || window.getArtworkDescription?.(record) || "";
    }
    const block = window.buildArtworkMeta(record, { tagName: "figcaption", description: figure.dataset.galleryCaption });
    if (!block) return;
    figure.querySelectorAll(":scope > figcaption, :scope > .artwork-meta").forEach((node) => node.remove());
    figure.appendChild(block);
    if (record.alt) img.alt = record.alt;
    else if (record.title && (!img.alt || img.alt === "Aquarelle florale" || img.alt === "Portrait à l'aquarelle")) img.alt = record.title;
  });
}

function setLanguage(lang, persist) {
  currentLanguage = SUPPORTED_LANGUAGES.includes(lang) ? lang : "fr";
  if (persist) {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
  }

  const pageKey = getPageKey();
  applyCommonTranslations(currentLanguage);
  applyPageTranslations(pageKey, currentLanguage);
  syncCurrentYear();
  enhanceStaticGalleryMetadata();
  document.querySelectorAll("[data-artwork-sold]").forEach((node) => {
    node.textContent = window.getArtworkSoldLabel(currentLanguage);
  });
  prepareLightboxTriggers();
  updateLightboxLabels();
  document.querySelectorAll("[data-artwork-description]").forEach((node) => {
    const record = window.getArtworkRecord?.(node.dataset.artworkDescription);
    node.textContent = window.getArtworkDescription?.(record, currentLanguage) || "";
  });
}

const menuToggle = document.querySelector("[data-menu-toggle]");
const siteNav = document.querySelector("[data-site-nav]");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("is-open");
  });
}

createLanguageSwitcher();
// --- Lightbox Implementation ---
let lightboxOverlay = null;
let lightboxImages = [];
let currentLightboxIndex = -1;
let lightboxReturnFocus = null;
let lightboxPreviousOverflow = "";

const LIGHTBOX_IMAGES = ".gallery-grid img, .wall-grid img, .panel-image img, .event-card img, .hero-media img";
const LIGHTBOX_COPY = {
  fr: { title: "Agrandissement", open: "Agrandir", close: "Fermer la vue plein écran", previous: "Image précédente", next: "Image suivante" },
  en: { title: "Enlarged view", open: "Enlarge", close: "Close enlarged view", previous: "Previous image", next: "Next image" },
  uk: { title: "Збільшене зображення", open: "Збільшити", close: "Закрити збільшене зображення", previous: "Попереднє зображення", next: "Наступне зображення" },
};

function prepareLightboxTriggers() {
  document.querySelectorAll(LIGHTBOX_IMAGES).forEach((image) => {
    if (image.closest("a, .artwork-trigger")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "artwork-trigger";
    button.setAttribute("aria-haspopup", "dialog");
    image.before(button);
    button.appendChild(image);
  });
}

function updateLightboxLabels() {
  const copy = LIGHTBOX_COPY[currentLanguage] || LIGHTBOX_COPY.fr;
  document.querySelectorAll(".artwork-trigger").forEach((button) => {
    const name = button.querySelector("img")?.alt || copy.title;
    const label = `${copy.open} : ${name}`;
    button.setAttribute("aria-label", label);
    button.title = label;
  });
  if (!lightboxOverlay) return;
  lightboxOverlay.setAttribute("aria-label", copy.title);
  [[".lightbox-close", copy.close], [".lightbox-prev", copy.previous], [".lightbox-next", copy.next]].forEach(([selector, label]) => {
    const button = lightboxOverlay.querySelector(selector);
    button.setAttribute("aria-label", label);
    button.title = label;
  });
}

function initLightbox() {
  if (lightboxOverlay) return;

  lightboxOverlay = document.createElement("dialog");
  lightboxOverlay.className = "lightbox-overlay";
  lightboxOverlay.setAttribute("aria-hidden", "true");
  lightboxOverlay.setAttribute("aria-modal", "true");
  lightboxOverlay.innerHTML = `
    <div class="lightbox-content">
      <img class="lightbox-img" src="" alt="" />
      <div class="lightbox-meta-container"></div>
    </div>
    <button type="button" class="lightbox-close" autofocus aria-label="Fermer la vue plein écran">&times;</button>
    <button type="button" class="lightbox-nav lightbox-prev" aria-label="Image précédente">
      <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
    </button>
    <button type="button" class="lightbox-nav lightbox-next" aria-label="Image suivante">
      <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
    </button>
  `;

  document.body.appendChild(lightboxOverlay);
  lightboxOverlay.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeLightbox();
  });
  lightboxOverlay.addEventListener("close", () => {
    lightboxOverlay.classList.remove("is-active");
    lightboxOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = lightboxPreviousOverflow;
    lightboxReturnFocus?.focus({ preventScroll: true });
  });

  lightboxOverlay.addEventListener("click", (e) => {
    if (e.target.closest(".lightbox-prev")) {
      prevLightboxImage(e);
      return;
    }
    if (e.target.closest(".lightbox-next")) {
      nextLightboxImage(e);
      return;
    }
    if (e.target.classList.contains("lightbox-overlay") || 
        e.target.classList.contains("lightbox-content") || 
        e.target.classList.contains("lightbox-close")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!lightboxOverlay.classList.contains("is-active")) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); prevLightboxImage(); }
    if (e.key === "ArrowRight") { e.preventDefault(); nextLightboxImage(); }
    if (e.key === "Tab") {
      const buttons = Array.from(lightboxOverlay.querySelectorAll("button:not([disabled])"));
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  lightboxOverlay.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightboxOverlay.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
      nextLightboxImage();
    } else if (touchEndX > touchStartX + swipeThreshold) {
      prevLightboxImage();
    }
  }

  // Attach to all images in grids and cards
  document.addEventListener("click", (e) => {
    const img = e.target.closest(".artwork-trigger")?.querySelector("img") || e.target.closest("img");
    if (img && img.closest("a")) return; // Don't intercept links
    if (img && img.matches(LIGHTBOX_IMAGES)) {
      openLightbox(img);
    }
  });
}

function openLightbox(sourceImgElement) {
  lightboxImages = Array.from(document.querySelectorAll(LIGHTBOX_IMAGES)).filter(img => !img.closest("a, [inert]") && img.getAttribute("src"));
  currentLightboxIndex = lightboxImages.indexOf(sourceImgElement);
  if (currentLightboxIndex < 0) return;
  lightboxReturnFocus = sourceImgElement.closest(".artwork-trigger") || document.activeElement;
  lightboxPreviousOverflow = document.body.style.overflow;
  stopHomeCarouselAutoplay();
  
  updateLightboxView();

  lightboxOverlay.classList.add("is-active");
  lightboxOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lightboxOverlay.showModal();
  lightboxOverlay.querySelector(".lightbox-close").focus();
}

function updateLightboxView() {
  if (currentLightboxIndex < 0 || currentLightboxIndex >= lightboxImages.length) return;
  
  const sourceImg = lightboxImages[currentLightboxIndex];
  const img = lightboxOverlay.querySelector(".lightbox-img");
  img.src = sourceImg.dataset.originalSrc || sourceImg.src;
  img.alt = sourceImg.alt;

  const metaContainer = lightboxOverlay.querySelector(".lightbox-meta-container");
  if (metaContainer) {
    metaContainer.innerHTML = "";
    let metaAdded = false;

    if (typeof window.getArtworkRecord === "function") {
      const record = window.getArtworkRecord(sourceImg.dataset.originalSrc || sourceImg.src);
      if (record) {
        const metaBlock = buildArtworkMetaBlock(record, sourceImg.closest(".gallery-item")?.dataset.galleryCaption);
        if (metaBlock) {
          metaContainer.appendChild(metaBlock);
          metaAdded = true;
        }
      }
    }

    if (!metaAdded && sourceImg.parentElement) {
      const figcaption = sourceImg.closest("figure, .event-card, .panel-image, .hero-media")?.querySelector("figcaption");
      if (figcaption) {
        if (figcaption.classList.contains("artwork-meta")) {
          metaContainer.appendChild(figcaption.cloneNode(true));
        } else {
          const title = document.createElement("div");
          title.className = "artwork-title";
          title.innerHTML = figcaption.innerHTML;
          metaContainer.appendChild(title);
        }
        metaAdded = true;
      }
    }
  }
}

function prevLightboxImage(e) {
  if (e) e.stopPropagation();
  if (lightboxImages.length <= 1) return;
  currentLightboxIndex = (currentLightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
  updateLightboxView();
}

function nextLightboxImage(e) {
  if (e) e.stopPropagation();
  if (lightboxImages.length <= 1) return;
  currentLightboxIndex = (currentLightboxIndex + 1) % lightboxImages.length;
  updateLightboxView();
}

function closeLightbox() {
  if (lightboxOverlay.open) lightboxOverlay.close();
}

// --- Email Obfuscation ---
function initEmailProtection() {
  const contactTriggers = document.querySelectorAll("[data-contact-trigger]");
  contactTriggers.forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const user = "nadinebodnar67";
      const domain = "gmail.com";
      const email = user + "@" + domain;
      
      trigger.href = "mailto:" + email;
      trigger.textContent = email;
      trigger.removeAttribute("data-contact-trigger");
      
      // Navigate to mailto
      window.location.href = "mailto:" + email;
    });
  });
}

// --- Initialize ---
initLightbox();
initEmailProtection();
setLanguage(getPreferredLanguage(), false);
