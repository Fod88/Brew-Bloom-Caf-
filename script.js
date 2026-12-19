(() => {
  'use strict';

  /* ========================================================================
     1. Storage Keys & Safe LocalStorage Helpers
     ======================================================================== */
  const STORAGE_KEYS = {
    language: 'brew_bloom_lang',
    theme: 'brew_bloom_theme',
  };

  function readStorage(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_err) {
      // Ignore storage quota or restricted context errors gracefully
    }
  }

  /* ========================================================================
     2. Centralized Bilingual Translations (EN / AR)
     ======================================================================== */
  const translations = {
    en: {
      pageTitle: 'BREW & BLOOM — Specialty Coffee & Artisan Café Menu',
      skipToContent: 'Skip to main content',
      primaryNavAria: 'Primary Navigation',
      navHome: 'Home',
      navMenu: 'Menu',
      navAbout: 'About',
      navHours: 'Hours',
      langSwitchLabel: 'AR',
      langSwitchAria: 'Switch language to Arabic',
      themeDark: 'Dark',
      themeLight: 'Light',
      themeToDarkAria: 'Switch to dark theme',
      themeToLightAria: 'Switch to light theme',
      mobileMenuOpenAria: 'Open navigation menu',
      mobileMenuCloseAria: 'Close navigation menu',
      heroKicker: 'Specialty Coffee & Botanical Bakery',
      heroTitle: 'Slow-roasted warmth in every morning pour.',
      heroDescription:
        'Discover single-origin espresso, chilled velvet lattes, handmade pastries, and delicate botanical infusions crafted fresh every day at Brew & Bloom.',
      heroCta: 'Explore Menu',
      heroImageAlt: 'Barista pouring steamed milk into a ceramic cup at BREW & BLOOM espresso bar',
      highlightRoast: 'Small-Batch Roasted',
      highlightMenu: '16 Handcrafted Creations',
      highlightDaily: 'Fresh Daily',
      menuKicker: 'Seasonal Selection',
      menuTitle: 'Our Curated Menu',
      menuSubtitle:
        'Balanced espresso profiles, slow-steeped cold brews, and warm patisserie baked each morning.',
      filterGroupAria: 'Menu Categories',
      catAll: 'All Items',
      catHotCoffee: 'Hot Coffee',
      catColdCoffee: 'Cold Coffee',
      catDesserts: 'Desserts',
      catOtherDrinks: 'Other Drinks',
      currency: 'EGP',
      availableLabel: 'Available',
      unavailableLabel: 'Unavailable',
      showingSingle: 'Showing {count} item',
      showingPlural: 'Showing {count} items',
      emptyTitle: 'No available items in this category',
      emptyDescription:
        'Our baristas are preparing fresh batches. Explore all available drinks and desserts in the meantime.',
      emptyCta: 'View All Items',
      aboutKicker: 'Our Story',
      aboutTitle: 'Where deliberate roasting meets calm hospitality.',
      aboutParagraphOne:
        'Founded around a love for unhurried mornings, Brew & Bloom pairs traceable single-origin beans with warm patisserie and fragrant botanicals. Every cup is dialed in daily to honor clarity, natural sweetness, and velvety texture.',
      aboutParagraphTwo:
        'Whether you pause for a quiet V60 pour-over or gather over iced Spanish lattes and warm pastries, our space is designed to feel welcoming from the very first sip.',
      aboutImageAlt: 'Pour-over coffee brewing with a copper kettle over freshly ground specialty coffee',
      pillarOneTitle: 'Traceable Origins',
      pillarOneDesc: 'Ethically sourced harvests from Ethiopia, Colombia, and Brazil.',
      pillarTwoTitle: 'Small-Batch Roasting',
      pillarTwoDesc: 'Medium roast profiles crafted weekly for balanced caramel notes.',
      pillarThreeTitle: 'Artisan Patisserie',
      pillarThreeDesc: 'Laminated croissants and Basque desserts baked fresh each dawn.',
      footerDescription:
        'A contemporary specialty coffee house and botanical patisserie celebrating thoughtful craft in every cup.',
      footerHoursTitle: 'Opening Hours',
      hoursWeekdaysLabel: 'Sun – Thu',
      hoursWeekdaysTime: '7:30 AM – 11:00 PM',
      hoursWeekendLabel: 'Fri – Sat',
      hoursWeekendTime: '8:00 AM – 12:30 AM',
      footerSocialTitle: 'Follow Along',
      footerCopyright: '© 2026 BREW & BLOOM. All rights reserved.',
      announceThemeDark: 'Dark theme enabled.',
      announceThemeLight: 'Light theme enabled.',
      announceLangSwitch: 'Language switched to English.',
      announceFilter: 'Filtered menu: {category}, {count} items displayed.',
    },
    ar: {
      pageTitle: 'برو آند بلوم — قائمة القهوة المختصة والمخبوزات الحرفية',
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      primaryNavAria: 'التنقل الرئيسي',
      navHome: 'الرئيسية',
      navMenu: 'القائمة',
      navAbout: 'عن المقهى',
      navHours: 'ساعات العمل',
      langSwitchLabel: 'EN',
      langSwitchAria: 'التبديل إلى اللغة الإنجليزية',
      themeDark: 'داكن',
      themeLight: 'فاتح',
      themeToDarkAria: 'التبديل إلى الوضع الداكن',
      themeToLightAria: 'التبديل إلى الوضع الفاتح',
      mobileMenuOpenAria: 'فتح قائمة التنقل',
      mobileMenuCloseAria: 'إغلاق قائمة التنقل',
      heroKicker: 'قهوة مختصة ومخبوزات نباتية فاخرة',
      heroTitle: 'دفء التحميص المتأني في كل رشفة صباحية.',
      heroDescription:
        'اكتشف قهوة الإسبريسو أحادية المصدر، واللاتيه المثلج المخملي، والمعجنات المحضرة يدوياً، والمشروبات النباتية الفاخرة يومياً في برو آند بلوم.',
      heroCta: 'استكشف القائمة',
      heroImageAlt: 'باريستا يصب الحليب المبخر في كوب خزفي في بار قهوة برو آند بلوم',
      highlightRoast: 'تحميص بكميات صغيرة',
      highlightMenu: '١٦ صنفاً مختاراً بعناية',
      highlightDaily: 'تحضير طازج يومياً',
      menuKicker: 'اختيارات الموسم',
      menuTitle: 'قائمتنا المختارة',
      menuSubtitle:
        'نكهات إسبريسو متوازنة، وقهوة باردة منقوعة ببطء، وحلويات دافئة تُخبز كل صباح.',
      filterGroupAria: 'فئات القائمة',
      catAll: 'جميع الأصناف',
      catHotCoffee: 'قهوة ساخنة',
      catColdCoffee: 'قهوة باردة',
      catDesserts: 'حلويات',
      catOtherDrinks: 'مشروبات أخرى',
      currency: 'ج.م',
      availableLabel: 'متاح',
      unavailableLabel: 'غير متاح',
      showingSingle: 'عرض {count} صنف',
      showingPlural: 'عرض {count} أصناف',
      emptyTitle: 'لا توجد أصناف متاحة في هذه الفئة حالياً',
      emptyDescription:
        'يقوم فريقنا بتحضير دفعات طازجة الآن. يمكنك استكشاف جميع المشروبات والحلويات المتوفرة في القائمة الكاملة.',
      emptyCta: 'عرض جميع الأصناف',
      aboutKicker: 'قصتنا',
      aboutTitle: 'حيث يلتقي التحميص الدقيق بكرم الضيافة الهادئ.',
      aboutParagraphOne:
        'تأسس مقهى برو آند بلوم انطلاقاً من شغف الصباحات الهادئة، ليجمع بين حبوب القهوة أحادية المصدر الموثوقة، والحلويات الدافئة، والنكهات النباتية العطرية. نعاير كل كوب يومياً لإبراز النقاء والحلاوة الطبيعية والقوام المخملي.',
      aboutParagraphTwo:
        'سواء توقفت للاستمتاع بقهوة مقطرة هادئة أو التقيت بأصدقائك على سبانيش لاتيه مثلج، صُمم مكاننا ليمنحك الترحيب منذ الرشفة الأولى.',
      aboutImageAlt: 'تحضير القهوة المقطرة باستخدام إبريق نحاسي فوق بن مختص مطحون طازجاً',
      pillarOneTitle: 'مصادر موثوقة',
      pillarOneDesc: 'محاصيل مختارة بعناية من إثيوبيا وكولومبيا والبرازيل.',
      pillarTwoTitle: 'تحميص أسبوعي دقيق',
      pillarTwoDesc: 'درجات تحميص متوسطة تبرز حلاوة الكراميل وتوازن النكهة.',
      pillarThreeTitle: 'مخبوزات يومية فاخرة',
      pillarThreeDesc: 'كرواسون مورّق وتشيز كيك سان سيباستيان يُخبز كل فجر.',
      footerDescription:
        'بيت قهوة مختص ومعجنات نباتية معاصرة تحتفي بالإتقان والشغف في كل كوب.',
      footerHoursTitle: 'ساعات العمل',
      hoursWeekdaysLabel: 'الأحد – الخميس',
      hoursWeekdaysTime: '٧:٣٠ صباحاً – ١١:٠٠ مساءً',
      hoursWeekendLabel: 'الجمعة – السبت',
      hoursWeekendTime: '٨:٠٠ صباحاً – ١٢:٣٠ بعد منتصف الليل',
      footerSocialTitle: 'تابعنا',
      footerCopyright: '© ٢٠٢٦ برو آند بلوم. جميع الحقوق محفوظة.',
      announceThemeDark: 'تم تفعيل الوضع الداكن.',
      announceThemeLight: 'تم تفعيل الوضع الفاتح.',
      announceLangSwitch: 'تم التبديل إلى اللغة العربية.',
      announceFilter: 'تمت تصفية القائمة: {category}، عرض {count} أصناف.',
    },
  };

  /* Category key mapping to translation keys */
  const CATEGORY_TRANSLATION_KEY = {
    all: 'catAll',
    'hot-coffee': 'catHotCoffee',
    'cold-coffee': 'catColdCoffee',
    desserts: 'catDesserts',
    'other-drinks': 'catOtherDrinks',
  };

  /* ========================================================================
     3. Organized Product Data Array (16 Demo Products, 4 per Category)
     ======================================================================== */
  const products = [
    // --- Hot Coffee (4 items) ---
    {
      id: 1,
      name: {
        en: 'Caramel Velvet Latte',
        ar: 'لاتيه الكراميل المخملي',
      },
      description: {
        en: 'Double ristretto folded into steamed milk with house-simmered sea-salt caramel.',
        ar: 'جرعتا ريستريتو ممزوجتان بالحليب المبخر وكراميل الملح البحري المحضر منزلياً.',
      },
      price: 95,
      category: 'hot-coffee',
      image: 'images/caramel-latte.jpg',
      available: true,
    },
    {
      id: 2,
      name: {
        en: 'Cortado Clásico',
        ar: 'كورتادو كلاسيك',
      },
      description: {
        en: 'Equal parts rich double espresso and silky warm milk served in a Gibraltar glass.',
        ar: 'توازن مثالي بين الإسبريسو المزدوج الغني والحليب الدافئ الناعم في كوب كلاسيكي.',
      },
      price: 75,
      category: 'hot-coffee',
      image: 'images/cortado.svg',
      available: true,
    },
    {
      id: 3,
      name: {
        en: 'Artisan Flat White',
        ar: 'فلات وايت حرفي',
      },
      description: {
        en: 'Velvety microfoam poured delicately over roasted hazelnut-noted espresso.',
        ar: 'رغوة حليب دقيقة ومخملية تُصب بعناية فوق إسبريسو غني بإيحاءات البندق المحمص.',
      },
      price: 85,
      category: 'hot-coffee',
      image: 'images/flat-white.svg',
      available: true,
    },
    {
      id: 4,
      name: {
        en: 'Ethiopian V60 Pour-Over',
        ar: 'قهوة مقطرة إثيوبية V60',
      },
      description: {
        en: 'Hand-brewed Yirgacheffe single origin highlighting jasmine, peach, and bergamot.',
        ar: 'تقطير يدوي لبن ييرغاشيف الإثيوبي أحادي المصدر بإيحاءات الياسمين والخوخ والبرغموت.',
      },
      price: 110,
      category: 'hot-coffee',
      image: 'images/v60-pourover.svg',
      available: true,
    },

    // --- Cold Coffee (4 items) ---
    {
      id: 5,
      name: {
        en: 'Iced Spanish Latte',
        ar: 'سبانيش لاتيه مثلج',
      },
      description: {
        en: 'Signature espresso layered over chilled whole milk, sweet condensed cream, and ice.',
        ar: 'إسبريسو مميز يُصب فوق الحليب المبرد والكريمة المكثفة المحلاة ومكعبات الثلج.',
      },
      price: 105,
      category: 'cold-coffee',
      image: 'images/spanish-latte.jpg',
      available: true,
    },
    {
      id: 6,
      name: {
        en: 'Cold Brew Citrus Tonic',
        ar: 'كولد برو تونيك بالحمضيات',
      },
      description: {
        en: '18-hour cold-steeped coffee topped with crisp tonic water and blood orange zest.',
        ar: 'قهوة منقوعة على البارد لمدة ١٨ ساعة مع مياه التونيك الفوارة وقشر البرتقال الأحمر.',
      },
      price: 100,
      category: 'cold-coffee',
      image: 'images/cold-brew-tonic.svg',
      available: true,
    },
    {
      id: 7,
      name: {
        en: 'Iced Double Americano',
        ar: 'أمريكانو مثلج مزدوج',
      },
      description: {
        en: 'Bold double espresso pulled over crystal ice and chilled filtered spring water.',
        ar: 'جرعتا إسبريسو مركزة فوق مكعبات الثلج الصافية والمياه المفلترة المبردة.',
      },
      price: 75,
      category: 'cold-coffee',
      image: 'images/iced-americano.svg',
      available: true,
    },
    {
      id: 8,
      name: {
        en: 'Salted Caramel Frappé',
        ar: 'فرابيه الكراميل المملح',
      },
      description: {
        en: 'Chilled espresso blended creamy with dark caramel ribbons and flaky sea salt.',
        ar: 'إسبريسو مخفوق مع الثلج والحليب الكريمي وشرائط الكراميل الداكن ورشة ملح بحري.',
      },
      price: 115,
      category: 'cold-coffee',
      image: 'images/caramel-frappe.svg',
      available: true,
    },

    // --- Desserts (4 items) ---
    {
      id: 9,
      name: {
        en: 'Classic Espresso Tiramisu',
        ar: 'تيراميسو الإسبريسو الكلاسيكي',
      },
      description: {
        en: 'Savoiardi soaked in house espresso, layered with whipped mascarpone and dark cocoa.',
        ar: 'بسكويت سافوياردي مشرب بالإسبريسو مع طبقات الماسكاربوني المخفوقة والكاكاو الداكن.',
      },
      price: 135,
      category: 'desserts',
      image: 'images/classic-tiramisu.jpg',
      available: true,
    },
    {
      id: 10,
      name: {
        en: 'Pistachio Rose Croissant',
        ar: 'كرواسون الفستق والورد',
      },
      description: {
        en: 'Flaky French-butter pastry filled with roasted pistachio cream and dried rose petals.',
        ar: 'كرواسون مقرمش بالزبدة الفرنسية محشو بكريمة الفستق المحمص وبتلات الورد المجففة.',
      },
      price: 95,
      category: 'desserts',
      image: 'images/pistachio-croissant.svg',
      available: true,
    },
    {
      id: 11,
      name: {
        en: 'San Sebastián Cheesecake',
        ar: 'تشيز كيك سان سيباستيان',
      },
      description: {
        en: 'Caramelized Basque cheesecake with a molten cream center and warm dark ganache.',
        ar: 'تشيز كيك الباسك المكرمل بقلب كريمي ناعم ويقدم مع صلصة الشوكولاتة الداكنة الدافئة.',
      },
      price: 145,
      category: 'desserts',
      image: 'images/san-sebastian.svg',
      available: true,
    },
    {
      id: 12,
      name: {
        en: 'Warm Date & Walnut Loaf',
        ar: 'كيك التمر والجوز الدافئ',
      },
      description: {
        en: 'Tender spiced date cake studded with toasted walnuts and warm butterscotch glaze.',
        ar: 'كيكة التمر الطرية بالتوابل الدافئة مع الجوز المحمص وتغطية التوفي الغنية.',
      },
      price: 90,
      category: 'desserts',
      image: 'images/date-walnut-loaf.svg',
      available: true,
    },

    // --- Other Drinks (4 items) ---
    {
      id: 13,
      name: {
        en: 'Ceremonial Iced Matcha',
        ar: 'ماتشا احتفالية مثلجة',
      },
      description: {
        en: 'First-harvest Uji green tea whisked smoothly over creamy oat milk and clear ice.',
        ar: 'شاي ماتشا أوجي الياباني الفاخر مخفوق بنعومة فوق حليب الشوفان البارد والثلج.',
      },
      price: 120,
      category: 'other-drinks',
      image: 'images/ceremonial-matcha.jpg',
      available: true,
    },
    {
      id: 14,
      name: {
        en: 'Hibiscus & Rose Cooler',
        ar: 'مشروب الكركديه والورد الدمشقي',
      },
      description: {
        en: 'Ruby botanical hibiscus infusion brightened with Damascus rosewater and fresh mint.',
        ar: 'منقوع الكركديه الياقوتي المنعش بماء الورد الدمشقي وأوراق النعناع الطازجة.',
      },
      price: 80,
      category: 'other-drinks',
      image: 'images/hibiscus-cooler.svg',
      available: true,
    },
    {
      id: 15,
      name: {
        en: 'Spiced Cardamom Chai Latte',
        ar: 'شاي لاتيه بالهيل والتوابل',
      },
      description: {
        en: 'Assam black tea simmered with green cardamom, Ceylon cinnamon, and steamed milk.',
        ar: 'شاي أسام الأسود مطهو ببطء مع الهيل الأخضر والقرفة السيلانية والحليب المبخر.',
      },
      price: 90,
      category: 'other-drinks',
      image: 'images/cardamom-chai.svg',
      available: true,
    },
    {
      id: 16,
      name: {
        en: 'Valrhona Hot Chocolate',
        ar: 'هوت شوكليت فالرونا الداكن',
      },
      description: {
        en: '70% single-origin dark chocolate melted into steamed milk with toasted marshmallows.',
        ar: 'شوكولاتة داكنة فاخرة بنسبة ٧٠٪ مذابة في الحليب المبخر مع المارشميلو المحمص.',
      },
      price: 110,
      category: 'other-drinks',
      image: 'images/hot-chocolate.svg',
      available: true,
    },
  ];

  /* ========================================================================
     4. Application State & DOM References
     ======================================================================== */
  const state = {
    lang: readStorage(STORAGE_KEYS.language, 'en') === 'ar' ? 'ar' : 'en',
    theme: readStorage(STORAGE_KEYS.theme, 'light') === 'dark' ? 'dark' : 'light',
    category: 'all',
  };

  const dom = {
    html: document.documentElement,
    announcer: document.getElementById('sr-announcer'),
    langToggle: document.getElementById('lang-toggle'),
    langLabel: document.getElementById('lang-label'),
    themeToggle: document.getElementById('theme-toggle'),
    themeLabel: document.getElementById('theme-label'),
    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    mobileNav: document.getElementById('mobile-nav'),
    categoryFilters: document.getElementById('category-filters'),
    menuGrid: document.getElementById('menu-grid'),
    menuEmpty: document.getElementById('menu-empty'),
    menuCount: document.getElementById('menu-count'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    exploreMenuBtn: document.getElementById('explore-menu-btn'),
  };

  /* ========================================================================
     5. Formatting & Translation Helpers
     ======================================================================== */
  function t(key) {
    const dict = translations[state.lang] || translations.en;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : key;
  }

  function formatNumber(num) {
    if (state.lang === 'ar') {
      return Number(num).toLocaleString('ar-EG');
    }
    return String(num);
  }

  function formatPrice(amount) {
    return `${formatNumber(amount)} ${t('currency')}`;
  }

  function announce(message) {
    if (!dom.announcer) return;
    dom.announcer.textContent = '';
    window.setTimeout(() => {
      dom.announcer.textContent = message;
    }, 30);
  }

  /* ========================================================================
     6. Theme & Language Application
     ======================================================================== */
  function applyTheme(theme, shouldAnnounce = false) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    dom.html.setAttribute('data-theme', state.theme);
    writeStorage(STORAGE_KEYS.theme, state.theme);

    if (dom.themeToggle && dom.themeLabel) {
      const isDark = state.theme === 'dark';
      dom.themeToggle.setAttribute('aria-pressed', String(isDark));
      dom.themeToggle.setAttribute(
        'aria-label',
        isDark ? t('themeToLightAria') : t('themeToDarkAria')
      );
      dom.themeLabel.textContent = isDark ? t('themeLight') : t('themeDark');
    }

    if (shouldAnnounce) {
      announce(state.theme === 'dark' ? t('announceThemeDark') : t('announceThemeLight'));
    }
  }

  function applyTranslations() {
    dom.html.lang = state.lang;
    dom.html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');

    // Update text nodes marked with data-i18n
    const textElements = document.querySelectorAll('[data-i18n]');
    textElements.forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = t(key);
      }
    });

    // Update alt attributes marked with data-i18n-alt
    const altElements = document.querySelectorAll('[data-i18n-alt]');
    altElements.forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key) {
        el.setAttribute('alt', t(key));
      }
    });

    // Update aria-label attributes marked with data-i18n-aria
    const ariaElements = document.querySelectorAll('[data-i18n-aria]');
    ariaElements.forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) {
        el.setAttribute('aria-label', t(key));
      }
    });

    // Sync language toggle button text & aria-label
    if (dom.langToggle && dom.langLabel) {
      dom.langLabel.textContent = t('langSwitchLabel');
      dom.langToggle.setAttribute('aria-label', t('langSwitchAria'));
    }

    // Re-sync theme button text & aria-label for current language
    applyTheme(state.theme, false);

    // Sync mobile menu aria-label
    if (dom.mobileMenuToggle) {
      const expanded = dom.mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      dom.mobileMenuToggle.setAttribute(
        'aria-label',
        expanded ? t('mobileMenuCloseAria') : t('mobileMenuOpenAria')
      );
    }
  }

  function setLanguage(lang, shouldAnnounce = false) {
    state.lang = lang === 'ar' ? 'ar' : 'en';
    writeStorage(STORAGE_KEYS.language, state.lang);
    applyTranslations();
    renderMenu();
    if (shouldAnnounce) {
      announce(t('announceLangSwitch'));
    }
  }

  /* ========================================================================
     7. Safe DOM Product Rendering & Category Filtering
     ======================================================================== */
  function getFilteredProducts() {
    return products.filter((item) => {
      if (!item.available) return false;
      if (state.category === 'all') return true;
      return item.category === state.category;
    });
  }

  function createFallbackSvg() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 48 48');
    svg.setAttribute('width', '36');
    svg.setAttribute('height', '36');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.6');

    const path1 = document.createElementNS(svgNS, 'path');
    path1.setAttribute('d', 'M10 18h22v10a11 11 0 0 1-22 0V18Z');
    const path2 = document.createElementNS(svgNS, 'path');
    path2.setAttribute('d', 'M32 20h4a4 4 0 0 1 0 8h-4');
    const path3 = document.createElementNS(svgNS, 'path');
    path3.setAttribute('d', 'M8 38h26');

    svg.append(path1, path2, path3);
    return svg;
  }

  function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';

    // Media wrapper
    const media = document.createElement('div');
    media.className = 'product-media';

    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.name[state.lang] || product.name.en;
    img.loading = 'lazy';
    img.setAttribute('referrerpolicy', 'no-referrer');
    img.addEventListener('error', () => {
      media.classList.add('has-error');
    });

    const fallback = document.createElement('div');
    fallback.className = 'image-fallback';
    fallback.setAttribute('aria-hidden', 'true');
    const fallbackLabel = document.createElement('span');
    fallbackLabel.textContent = product.name[state.lang] || product.name.en;
    fallback.append(createFallbackSvg(), fallbackLabel);

    media.append(img, fallback);

    // Card content body
    const body = document.createElement('div');
    body.className = 'product-body';

    const categoryEl = document.createElement('p');
    categoryEl.className = 'product-category';
    const categoryKey = CATEGORY_TRANSLATION_KEY[product.category] || 'catAll';
    categoryEl.textContent = t(categoryKey);

    const titleEl = document.createElement('h3');
    titleEl.className = 'product-title';
    titleEl.textContent = product.name[state.lang] || product.name.en;

    const descEl = document.createElement('p');
    descEl.className = 'product-desc';
    descEl.textContent = product.description[state.lang] || product.description.en;

    const footer = document.createElement('div');
    footer.className = 'product-footer';

    const priceEl = document.createElement('span');
    priceEl.className = 'product-price';
    priceEl.textContent = formatPrice(product.price);

    const statusEl = document.createElement('span');
    statusEl.className = 'product-availability';
    statusEl.textContent = product.available ? t('availableLabel') : t('unavailableLabel');

    footer.append(priceEl, statusEl);
    body.append(categoryEl, titleEl, descEl, footer);
    card.append(media, body);

    return card;
  }

  function updateCountLabel(count) {
    if (!dom.menuCount) return;
    const template = count === 1 ? t('showingSingle') : t('showingPlural');
    dom.menuCount.textContent = template.replace('{count}', formatNumber(count));
  }

  function syncActiveFilterButton() {
    if (!dom.categoryFilters) return;
    const buttons = dom.categoryFilters.querySelectorAll('.filter-btn');
    buttons.forEach((btn) => {
      const isSelected = btn.getAttribute('data-category') === state.category;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });
  }

  function renderMenu() {
    if (!dom.menuGrid || !dom.menuEmpty) return;

    const visibleItems = getFilteredProducts();
    syncActiveFilterButton();
    updateCountLabel(visibleItems.length);

    dom.menuGrid.replaceChildren();

    if (visibleItems.length === 0) {
      dom.menuGrid.hidden = true;
      dom.menuEmpty.hidden = false;
      return;
    }

    dom.menuEmpty.hidden = true;
    dom.menuGrid.hidden = false;

    const fragment = document.createDocumentFragment();
    visibleItems.forEach((product) => {
      fragment.appendChild(createProductCard(product));
    });
    dom.menuGrid.appendChild(fragment);
  }

  function selectCategory(category, shouldAnnounce = true) {
    if (state.category === category) return;
    state.category = category;

    if (dom.menuGrid) {
      dom.menuGrid.classList.add('is-switching');
      window.setTimeout(() => {
        renderMenu();
        dom.menuGrid.classList.remove('is-switching');
        if (shouldAnnounce) {
          const catKey = CATEGORY_TRANSLATION_KEY[category] || 'catAll';
          const count = getFilteredProducts().length;
          announce(
            t('announceFilter')
              .replace('{category}', t(catKey))
              .replace('{count}', formatNumber(count))
          );
        }
      }, 110);
    } else {
      renderMenu();
    }
  }

  /* ========================================================================
     8. Mobile Navigation, Smooth Scroll & Reveal Animations
     ======================================================================== */
  function setMobileMenuOpen(isOpen) {
    if (!dom.mobileMenuToggle || !dom.mobileNav) return;
    dom.mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    dom.mobileMenuToggle.setAttribute(
      'aria-label',
      isOpen ? t('mobileMenuCloseAria') : t('mobileMenuOpenAria')
    );
    dom.mobileNav.hidden = !isOpen;
  }

  function initAnchorNavigation() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        // Social placeholders do not scroll to missing anchors
        if (link.hasAttribute('data-social')) {
          event.preventDefault();
          return;
        }

        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        setMobileMenuOpen(false);

        const prefersReduced =
          window.matchMedia &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        target.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    });
  }

  function initSectionReveals() {
    const sections = document.querySelectorAll('.reveal-section');
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    sections.forEach((section, index) => {
      // Keep first viewport hero immediately visible without delay
      if (index === 0) {
        section.classList.add('is-visible');
      } else {
        section.classList.add('reveal-pending');
        observer.observe(section);
      }
    });
  }

  /* ========================================================================
     9. Event Binding & Initialization
     ======================================================================== */
  function bindEvents() {
    if (dom.langToggle) {
      dom.langToggle.addEventListener('click', () => {
        const nextLang = state.lang === 'en' ? 'ar' : 'en';
        setLanguage(nextLang, true);
      });
    }

    if (dom.themeToggle) {
      dom.themeToggle.addEventListener('click', () => {
        const nextTheme = state.theme === 'light' ? 'dark' : 'light';
        applyTheme(nextTheme, true);
      });
    }

    if (dom.mobileMenuToggle) {
      dom.mobileMenuToggle.addEventListener('click', () => {
        const isOpen = dom.mobileMenuToggle.getAttribute('aria-expanded') === 'true';
        setMobileMenuOpen(!isOpen);
      });
    }

    if (dom.categoryFilters) {
      dom.categoryFilters.addEventListener('click', (event) => {
        const btn = event.target.closest('.filter-btn');
        if (!btn) return;
        const category = btn.getAttribute('data-category');
        if (category) {
          selectCategory(category, true);
        }
      });
    }

    if (dom.emptyResetBtn) {
      dom.emptyResetBtn.addEventListener('click', () => {
        selectCategory('all', true);
      });
    }

    // Close mobile menu when pressing Escape
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    });
  }

  function init() {
    applyTheme(state.theme, false);
    applyTranslations();
    renderMenu();
    bindEvents();
    initAnchorNavigation();
    initSectionReveals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
