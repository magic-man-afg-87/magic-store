/* =====================================================
   MAGIC STORE - SETTINGS
   Language / Translation / Direction / Theme
===================================================== */

(function () {

"use strict";


/* =====================================================
   HELPERS
===================================================== */

const $ = (selector, parent = document) =>
    parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    Array.from(parent.querySelectorAll(selector));


const LANGUAGE_KEY = "magic-language";
const THEME_KEY = "magic-theme";


/* =====================================================
   TRANSLATIONS
===================================================== */

const translations = {


/* =====================================================
   PERSIAN
===================================================== */

fa: {

    /* PAGE */

    "page.title": "Magic Store | فروشگاه دیجیتال",

    "page.description":
        "دانلود محصولات دیجیتال، اپلیکیشن‌ها و ابزارهای کاربردی در مجیک استور.",

    "page.home": "صفحه اصلی",
    "page.products": "صفحه محصولات",
    "page.tools": "صفحه ابزارها",
    "page.account": "صفحه حساب کاربری",


    /* NAVIGATION */

    "nav.home": "خانه",
    "nav.apps": "محصولات",
    "nav.movies": "ابزارها",
    "nav.account": "حساب",


    /* HERO */

    "hero.title": "دنیای دیجیتال",
    "hero.subtitle": "در دستان تو",

    "hero.description":
        "اپلیکیشن‌ها، بازی‌ها و سرگرمی‌های مورد علاقه‌ات را در یک مکان پیدا کن.",

    "hero.discoverApps": "کشف محصولات",
    "hero.watchMovies": "مشاهده ابزارها",


    /* LABELS */

    "label.explore": "کاوش",
    "label.trending": "محبوب‌ترین‌ها",
    "label.latest": "تازه‌واردها",
    "label.applications": "محصولات",
    "label.movieWorld": "دنیای ابزارها",
    "label.cinema": "کشف کن",
    "label.account": "حساب کاربری",


    /* SEARCH */

    "search": "جستجو",
    "searchPlaceholder": "جستجوی محصولات...",
    "search.appsPlaceholder": "جستجو در محصولات...",
    "search.apps": "جستجو در محصولات",


    /* HOME */

    "categories": "دسته‌بندی‌ها",
    "popular": "محصولات محبوب",
    "latest": "تازه‌ترین محصولات",
    "viewAll": "مشاهده همه",

    "loading": "در حال بارگذاری...",
    "empty": "محصولی پیدا نشد.",
    "error": "خطا در دریافت اطلاعات.",
    "noResults": "نتیجه‌ای پیدا نشد.",


    /* APPS */

    "apps.title": "محصولات",

    "apps.description":
        "محصولات مورد نیازت را پیدا و دانلود کن.",

    "apps.emptyTitle": "محصولی پیدا نشد",

    "apps.emptyDescription":
        "عبارت دیگری را امتحان کن.",


    /* MOVIES / TOOLS */

    "movies": "دنیای ابزارها",
    "comingSoon": "به‌زودی",

    "movies.title": "دنیای ابزارها",

    "movies.description":
        "ابزارهای کاربردی و مورد نیازت را کشف کن.",

    "movies.comingSoonTitle":
        "به‌زودی در Magic Store",

    "movies.comingSoonDescription":
        "بخش ابزارها در حال آماده‌سازی است. به‌زودی می‌توانی ابزارها را اینجا کشف کنی.",

    "movies.selected": "ابزارهای منتخب",

    "movies.emptyTitle":
        "هنوز ابزاری اضافه نشده",

    "movies.emptyDescription":
        "پس از راه‌اندازی سرویس ابزارها، محتوا در این قسمت نمایش داده می‌شود.",

    "movies.empty":
        "هنوز ابزاری اضافه نشده است.",


    /* FILTERS */

    "all": "همه",


    /* CARDS */

    "downloads": "دانلود",
    "download": "دانلود",
    "version": "نسخه",
    "details": "جزئیات",
    "card.install": "نصب",
    "card.download": "دانلود",
    "card.details": "جزئیات",
    "card.version": "نسخه",
    "card.comingSoon": "به‌زودی",
    "card.downloads": "دانلودها",


    /* ACCOUNT */

    "account": "حساب کاربری",

    "account.title": "حساب کاربری",

    "account.description":
        "حساب Magic Store خود را مدیریت کن.",

    "account.welcome":
        "به Magic Store خوش آمدی",

    "account.loginDescription":
        "برای دسترسی به امکانات حساب کاربری وارد شو یا یک حساب جدید بساز.",

    "account.userId": "شناسه کاربری",
    "account.id": "شناسه کاربری",
    "account.role": "نوع حساب",

    "account.manage": "مدیریت حساب",

    "loggedOut":
        "برای استفاده از امکانات حساب کاربری وارد شو.",


    /* AUTH */

    "login": "ورود به حساب",
    "register": "ساخت حساب",
    "logout": "خروج از حساب",


    /* MENU */

    "menu.version": "فروشگاه دیجیتال",

    "install": "نصب مجیک استور",
    "shortcut": "ساخت میانبر",


    /* ACCESSIBILITY */

    "accessibility.language": "انتخاب زبان",
    "accessibility.languages": "زبان‌ها",
    "accessibility.theme": "تغییر پوسته",

    "accessibility.openMenu": "باز کردن منو",
    "accessibility.closeMenu": "بستن منو",

    "accessibility.mainNavigation": "منوی اصلی",
    "accessibility.mobileNavigation": "منوی موبایل",
    "accessibility.footerNavigation": "پیوندهای فوتر",
    "accessibility.bottomNavigation": "منوی پایین صفحه",

    "accessibility.categoryFilter": "فیلتر دسته‌بندی",


    /* FOOTER */

    "footer.description":
        "دنیای دیجیتال خود را کشف کن.",

    "footer.about": "درباره ما",
    "footer.contact": "تماس با ما",
    "footer.privacy": "حریم خصوصی",

    "footer.copyright": "© 2026 Magic Store",


    /* GENERAL */

    "retry": "تلاش مجدد",
    "cancel": "لغو",
    "confirm": "تأیید",
    "back": "بازگشت",

    "language": "زبان",
    "theme": "پوسته",

    "toast.searchError": "خطا در جستجو.",
    "toast.loadError": "خطا در دریافت اطلاعات."

},



/* =====================================================
   ENGLISH
===================================================== */

en: {

    /* PAGE */

    "page.title": "Magic Store | Digital Store",

    "page.description":
        "Discover and download digital products, apps and useful tools on Magic Store.",

    "page.home": "Home page",
    "page.products": "Products page",
    "page.tools": "Tools page",
    "page.account": "Account page",


    /* NAVIGATION */

    "nav.home": "Home",
    "nav.apps": "Products",
    "nav.movies": "Tools",
    "nav.account": "Account",


    /* HERO */

    "hero.title": "Digital World",
    "hero.subtitle": "In Your Hands",

    "hero.description":
        "Find your favorite apps, games and entertainment in one place.",

    "hero.discoverApps": "Explore Products",
    "hero.watchMovies": "Explore Tools",


    /* LABELS */

    "label.explore": "EXPLORE",
    "label.trending": "TRENDING",
    "label.latest": "JUST ARRIVED",
    "label.applications": "PRODUCTS",
    "label.movieWorld": "TOOL WORLD",
    "label.cinema": "DISCOVER",
    "label.account": "YOUR ACCOUNT",


    /* SEARCH */

    "search": "Search",
    "searchPlaceholder": "Search products...",
    "search.appsPlaceholder": "Search products...",
    "search.apps": "Search products",


    /* HOME */

    "categories": "Categories",
    "popular": "Popular Products",
    "latest": "Latest Products",
    "viewAll": "View All",

    "loading": "Loading...",
    "empty": "No products found.",
    "error": "Unable to load data.",
    "noResults": "No results found.",


    /* APPS */

    "apps.title": "Products",

    "apps.description":
        "Find and download the products you need.",

    "apps.emptyTitle": "No products found",

    "apps.emptyDescription":
        "Try searching for something else.",


    /* MOVIES / TOOLS */

    "movies": "Tool World",
    "comingSoon": "Coming Soon",

    "movies.title": "Tool World",

    "movies.description":
        "Discover useful tools for your everyday needs.",

    "movies.comingSoonTitle":
        "Coming Soon to Magic Store",

    "movies.comingSoonDescription":
        "The tools section is being prepared. Soon you will be able to discover tools here.",

    "movies.selected": "Featured Tools",

    "movies.emptyTitle":
        "No tools have been added yet",

    "movies.emptyDescription":
        "Content will appear here once the tools service is launched.",

    "movies.empty":
        "No tools have been added yet.",


    /* FILTERS */

    "all": "All",


    /* CARDS */

    "downloads": "Downloads",
    "download": "Download",
    "version": "Version",
    "details": "Details",
    "card.install": "Install",
    "card.download": "Download",
    "card.details": "Details",
    "card.version": "Version",
    "card.comingSoon": "Coming Soon",
    "card.downloads": "Downloads",


    /* ACCOUNT */

    "account": "Account",

    "account.title": "Your Account",

    "account.description":
        "Manage your Magic Store account.",

    "account.welcome":
        "Welcome to Magic Store",

    "account.loginDescription":
        "Sign in or create a new account to access account features.",

    "account.userId": "User ID",
    "account.id": "User ID",
    "account.role": "Account Type",

    "account.manage": "Manage Account",

    "loggedOut":
        "Sign in to access account features.",


    /* AUTH */

    "login": "Sign In",
    "register": "Create Account",
    "logout": "Sign Out",


    /* MENU */

    "menu.version": "DIGITAL STORE",

    "install": "Install Magic Store",
    "shortcut": "Create Shortcut",


    /* ACCESSIBILITY */

    "accessibility.language": "Select Language",
    "accessibility.languages": "Languages",
    "accessibility.theme": "Change Theme",

    "accessibility.openMenu": "Open Menu",
    "accessibility.closeMenu": "Close Menu",

    "accessibility.mainNavigation": "Main Navigation",
    "accessibility.mobileNavigation": "Mobile Navigation",
    "accessibility.footerNavigation": "Footer Navigation",
    "accessibility.bottomNavigation": "Bottom Navigation",

    "accessibility.categoryFilter": "Category Filter",


    /* FOOTER */

    "footer.description":
        "Discover your digital world.",

    "footer.about": "About Us",
    "footer.contact": "Contact Us",
    "footer.privacy": "Privacy Policy",

    "footer.copyright": "© 2026 Magic Store",


    /* GENERAL */

    "retry": "Try Again",
    "cancel": "Cancel",
    "confirm": "Confirm",
    "back": "Back",

    "language": "Language",
    "theme": "Theme",

    "toast.searchError": "Search failed.",
    "toast.loadError": "Unable to load data."

},



/* =====================================================
   ARABIC
===================================================== */

ar: {

    /* PAGE */

    "page.title": "ماجيك ستور | المتجر الرقمي",

    "page.description":
        "اكتشف وحمّل المنتجات الرقمية والتطبيقات والأدوات المفيدة من ماجيك ستور.",

    "page.home": "الصفحة الرئيسية",
    "page.products": "صفحة المنتجات",
    "page.tools": "صفحة الأدوات",
    "page.account": "صفحة الحساب",


    /* NAVIGATION */

    "nav.home": "الرئيسية",
    "nav.apps": "المنتجات",
    "nav.movies": "الأدوات",
    "nav.account": "الحساب",


    /* HERO */

    "hero.title": "العالم الرقمي",
    "hero.subtitle": "بين يديك",

    "hero.description":
        "اكتشف تطبيقاتك وألعابك ووسائل الترفيه المفضلة في مكان واحد.",

    "hero.discoverApps": "اكتشف المنتجات",
    "hero.watchMovies": "اكتشف الأدوات",


    /* LABELS */

    "label.explore": "اكتشف",
    "label.trending": "الأكثر رواجاً",
    "label.latest": "وصل حديثاً",
    "label.applications": "المنتجات",
    "label.movieWorld": "عالم الأدوات",
    "label.cinema": "اكتشف",
    "label.account": "حسابك",


    /* SEARCH */

    "search": "بحث",
    "searchPlaceholder": "ابحث عن المنتجات...",
    "search.appsPlaceholder": "ابحث في المنتجات...",
    "search.apps": "البحث في المنتجات",


    /* HOME */

    "categories": "التصنيفات",
    "popular": "المنتجات الشائعة",
    "latest": "أحدث المنتجات",
    "viewAll": "عرض الكل",

    "loading": "جار التحميل...",
    "empty": "لم يتم العثور على منتجات.",
    "error": "تعذر تحميل البيانات.",
    "noResults": "لم يتم العثور على نتائج.",


    /* APPS */

    "apps.title": "المنتجات",

    "apps.description":
        "اعثر على المنتجات التي تحتاجها وقم بتنزيلها.",

    "apps.emptyTitle": "لم يتم العثور على منتجات",

    "apps.emptyDescription":
        "جرّب البحث عن شيء آخر.",


    /* MOVIES / TOOLS */

    "movies": "عالم الأدوات",
    "comingSoon": "قريباً",

    "movies.title": "عالم الأدوات",

    "movies.description":
        "اكتشف الأدوات المفيدة لاحتياجاتك اليومية.",

    "movies.comingSoonTitle":
        "قريباً في Magic Store",

    "movies.comingSoonDescription":
        "قسم الأدوات قيد الإعداد. ستتمكن قريباً من اكتشاف الأدوات هنا.",

    "movies.selected": "أدوات مختارة",

    "movies.emptyTitle":
        "لم تتم إضافة أدوات بعد",

    "movies.emptyDescription":
        "سيظهر المحتوى هنا بعد إطلاق خدمة الأدوات.",

    "movies.empty":
        "لم تتم إضافة أدوات بعد.",


    /* FILTERS */

    "all": "الكل",


    /* CARDS */

    "downloads": "التنزيلات",
    "download": "تنزيل",
    "version": "الإصدار",
    "details": "التفاصيل",
    "card.install": "تثبيت",
    "card.download": "تنزيل",
    "card.details": "التفاصيل",
    "card.version": "الإصدار",
    "card.comingSoon": "قريباً",
    "card.downloads": "التنزيلات",


    /* ACCOUNT */

    "account": "الحساب",

    "account.title": "حسابك",

    "account.description":
        "إدارة حسابك في Magic Store.",

    "account.welcome":
        "مرحباً بك في Magic Store",

    "account.loginDescription":
        "سجّل الدخول أو أنشئ حساباً جديداً للوصول إلى ميزات الحساب.",

    "account.userId": "معرّف المستخدم",
    "account.id": "معرّف المستخدم",
    "account.role": "نوع الحساب",

    "account.manage": "إدارة الحساب",

    "loggedOut":
        "سجّل الدخول للوصول إلى ميزات الحساب.",


    /* AUTH */

    "login": "تسجيل الدخول",
    "register": "إنشاء حساب",
    "logout": "تسجيل الخروج",


    /* MENU */

    "menu.version": "المتجر الرقمي",

    "install": "تثبيت ماجيك ستور",
    "shortcut": "إنشاء اختصار",


    /* ACCESSIBILITY */

    "accessibility.language": "اختيار اللغة",
    "accessibility.languages": "اللغات",
    "accessibility.theme": "تغيير المظهر",

    "accessibility.openMenu": "فتح القائمة",
    "accessibility.closeMenu": "إغلاق القائمة",

    "accessibility.mainNavigation": "القائمة الرئيسية",
    "accessibility.mobileNavigation": "قائمة الهاتف",
    "accessibility.footerNavigation": "روابط التذييل",
    "accessibility.bottomNavigation": "قائمة التنقل السفلية",

    "accessibility.categoryFilter": "تصفية التصنيفات",


    /* FOOTER */

    "footer.description":
        "اكتشف عالمك الرقمي.",

    "footer.about": "من نحن",
    "footer.contact": "اتصل بنا",
    "footer.privacy": "سياسة الخصوصية",

    "footer.copyright": "© 2026 Magic Store",


    /* GENERAL */

    "retry": "إعادة المحاولة",
    "cancel": "إلغاء",
    "confirm": "تأكيد",
    "back": "رجوع",

    "language": "اللغة",
    "theme": "المظهر",

    "toast.searchError": "حدث خطأ أثناء البحث.",
    "toast.loadError": "تعذر تحميل البيانات."

},



/* =====================================================
   GERMAN
===================================================== */

de: {

    /* PAGE */

    "page.title": "Magic Store | Digitaler Store",

    "page.description":
        "Entdecke und lade digitale Produkte, Apps und nützliche Tools bei Magic Store herunter.",

    "page.home": "Startseite",
    "page.products": "Produktseite",
    "page.tools": "Werkzeugseite",
    "page.account": "Kontoseite",


    /* NAVIGATION */

    "nav.home": "Startseite",
    "nav.apps": "Produkte",
    "nav.movies": "Werkzeuge",
    "nav.account": "Konto",


    /* HERO */

    "hero.title": "Digitale Welt",
    "hero.subtitle": "In deinen Händen",

    "hero.description":
        "Finde deine Lieblings-Apps, Spiele und Unterhaltung an einem Ort.",

    "hero.discoverApps": "Produkte entdecken",
    "hero.watchMovies": "Werkzeuge entdecken",


    /* LABELS */

    "label.explore": "ENTDECKEN",
    "label.trending": "IM TREND",
    "label.latest": "NEU EINGETROFFEN",
    "label.applications": "PRODUKTE",
    "label.movieWorld": "WERKZEUGWELT",
    "label.cinema": "ENTDECKEN",
    "label.account": "DEIN KONTO",


    /* SEARCH */

    "search": "Suchen",
    "searchPlaceholder": "Produkte suchen...",
    "search.appsPlaceholder": "Produkte durchsuchen...",
    "search.apps": "Produkte suchen",


    /* HOME */

    "categories": "Kategorien",
    "popular": "Beliebte Produkte",
    "latest": "Neueste Produkte",
    "viewAll": "Alle anzeigen",

    "loading": "Wird geladen...",
    "empty": "Keine Produkte gefunden.",
    "error": "Daten konnten nicht geladen werden.",
    "noResults": "Keine Ergebnisse gefunden.",


    /* APPS */

    "apps.title": "Produkte",

    "apps.description":
        "Finde und lade die Produkte herunter, die du benötigst.",

    "apps.emptyTitle": "Keine Produkte gefunden",

    "apps.emptyDescription":
        "Versuche es mit einer anderen Suchanfrage.",


    /* MOVIES / TOOLS */

    "movies": "Werkzeugwelt",
    "comingSoon": "Demnächst",

    "movies.title": "Werkzeugwelt",

    "movies.description":
        "Entdecke nützliche Werkzeuge für deinen Alltag.",

    "movies.comingSoonTitle":
        "Demnächst im Magic Store",

    "movies.comingSoonDescription":
        "Der Werkzeugbereich wird vorbereitet. Bald kannst du hier Werkzeuge entdecken.",

    "movies.selected": "Ausgewählte Werkzeuge",

    "movies.emptyTitle":
        "Es wurden noch keine Werkzeuge hinzugefügt",

    "movies.emptyDescription":
        "Nach dem Start des Werkzeugdienstes werden die Inhalte hier angezeigt.",

    "movies.empty":
        "Es wurden noch keine Werkzeuge hinzugefügt.",


    /* FILTERS */

    "all": "Alle",


    /* CARDS */

    "downloads": "Downloads",
    "download": "Herunterladen",
    "version": "Version",
    "details": "Details",
    "card.install": "Installieren",
    "card.download": "Herunterladen",
    "card.details": "Details",
    "card.version": "Version",
    "card.comingSoon": "Demnächst",
    "card.downloads": "Downloads",


    /* ACCOUNT */

    "account": "Konto",

    "account.title": "Dein Konto",

    "account.description":
        "Verwalte dein Magic Store-Konto.",

    "account.welcome":
        "Willkommen im Magic Store",

    "account.loginDescription":
        "Melde dich an oder erstelle ein neues Konto, um die Kontofunktionen zu nutzen.",

    "account.userId": "Benutzer-ID",
    "account.id": "Benutzer-ID",
    "account.role": "Kontotyp",

    "account.manage": "Konto verwalten",

    "loggedOut":
        "Melde dich an, um die Kontofunktionen zu nutzen.",


    /* AUTH */

    "login": "Anmelden",
    "register": "Konto erstellen",
    "logout": "Abmelden",


    /* MENU */

    "menu.version": "DIGITALER STORE",

    "install": "Magic Store installieren",
    "shortcut": "Verknüpfung erstellen",


    /* ACCESSIBILITY */

    "accessibility.language": "Sprache auswählen",
    "accessibility.languages": "Sprachen",
    "accessibility.theme": "Design ändern",

    "accessibility.openMenu": "Menü öffnen",
    "accessibility.closeMenu": "Menü schließen",

    "accessibility.mainNavigation": "Hauptnavigation",
    "accessibility.mobileNavigation": "Mobile Navigation",
    "accessibility.footerNavigation": "Footer-Navigation",
    "accessibility.bottomNavigation": "Untere Navigation",

    "accessibility.categoryFilter": "Kategoriefilter",


    /* FOOTER */

    "footer.description":
        "Entdecke deine digitale Welt.",

    "footer.about": "Über uns",
    "footer.contact": "Kontakt",
    "footer.privacy": "Datenschutz",

    "footer.copyright": "© 2026 Magic Store",


    /* GENERAL */

    "retry": "Erneut versuchen",
    "cancel": "Abbrechen",
    "confirm": "Bestätigen",
    "back": "Zurück",

    "language": "Sprache",
    "theme": "Design",

    "toast.searchError": "Fehler bei der Suche.",
    "toast.loadError": "Daten konnten nicht geladen werden."

}

};



/* =====================================================
   LANGUAGE
===================================================== */

function getLanguage() {

    try {

        const saved = localStorage.getItem(LANGUAGE_KEY);

        return translations[saved] ? saved : "fa";

    } catch (error) {

        return "fa";

    }

}


function translate(key, language = getLanguage()) {

    const dictionary = translations[language] || translations.fa;

    if (
        Object.prototype.hasOwnProperty.call(dictionary, key)
    ) {

        return dictionary[key];

    }

    if (
        Object.prototype.hasOwnProperty.call(translations.fa, key)
    ) {

        return translations.fa[key];

    }

    return key;

}



/* =====================================================
   SAFE TEXT UPDATE
===================================================== */

/*
    آیکون‌ها و عناصر داخلی را حذف نمی‌کند.

    برای متن ساده:
    <h2 data-i18n="popular">...</h2>

    برای متن کنار آیکون:
    <button>
        <svg></svg>
        <span data-i18n="login">...</span>
    </button>
*/

function setElementText(element, value) {

    if (!element) return;


    /* Explicit text target */

    const textTarget = element.querySelector("[data-i18n-text]");

    if (textTarget) {

        textTarget.textContent = value;

        return;

    }


    /* Element without child elements */

    if (!element.children.length) {

        element.textContent = value;

        return;

    }


    /* Preserve nested elements */

    const textNodes = Array.from(element.childNodes).filter(node =>

        node.nodeType === Node.TEXT_NODE &&
        node.textContent.trim().length > 0

    );


    if (textNodes.length) {

        textNodes[0].textContent = value;

        textNodes.slice(1).forEach(node => {

            node.textContent = "";

        });

        return;

    }


    /* No direct text node */

    element.appendChild(
        document.createTextNode(value)
    );

}



/* =====================================================
   TRANSLATE ELEMENT
===================================================== */

function translateElement(element, language) {

    if (!element || element.nodeType !== Node.ELEMENT_NODE) {
        return;
    }


    const dictionary = translations[language] || translations.fa;


    /* TEXT */

    if (element.hasAttribute("data-i18n")) {

        const key = element.dataset.i18n;

        if (
            Object.prototype.hasOwnProperty.call(dictionary, key)
        ) {

            setElementText(element, dictionary[key]);

        }

    }


    /* PLACEHOLDER */

    if (element.hasAttribute("data-i18n-placeholder")) {

        const key = element.dataset.i18nPlaceholder;

        element.setAttribute(
            "placeholder",
            translate(key, language)
        );

    }


    /* ARIA LABEL */

    if (element.hasAttribute("data-i18n-aria")) {

        const key = element.dataset.i18nAria;

        element.setAttribute(
            "aria-label",
            translate(key, language)
        );

    }


    /* TITLE */

    if (element.hasAttribute("data-i18n-title")) {

        const key = element.dataset.i18nTitle;

        element.setAttribute(
            "title",
            translate(key, language)
        );

    }


    /* ALT */

    if (element.hasAttribute("data-i18n-alt")) {

        const key = element.dataset.i18nAlt;

        element.setAttribute(
            "alt",
            translate(key, language)
        );

    }


    /* VALUE */

    if (element.hasAttribute("data-i18n-value")) {

        const key = element.dataset.i18nValue;

        element.value = translate(key, language);

    }


    /* CONTENT ATTRIBUTE */

    if (element.hasAttribute("data-i18n-content")) {

        const key = element.dataset.i18nContent;

        element.setAttribute(
            "content",
            translate(key, language)
        );

    }


    /* MULTIPLE ATTRIBUTES */

    if (element.hasAttribute("data-i18n-attr")) {

        const instructions = element.dataset.i18nAttr.split(";");

        instructions.forEach(instruction => {

            const parts = instruction.trim().split(":");

            const attribute = parts[0];
            const key = parts[1];

            if (!attribute || !key) return;

            element.setAttribute(
                attribute,
                translate(key, language)
            );

        });

    }

}



/* =====================================================
   TRANSLATE HTML
===================================================== */

function translateHTML(language = getLanguage()) {

    if (!translations[language]) {

        language = "fa";

    }


    /* DOCUMENT TITLE */

    const title = $("title[data-i18n]");

    if (title) {

        title.textContent = translate(
            title.dataset.i18n,
            language
        );

    }


    /* ALL TRANSLATABLE ELEMENTS */

    $$("[data-i18n], [data-i18n-placeholder], [data-i18n-aria], [data-i18n-title], [data-i18n-alt], [data-i18n-value], [data-i18n-content], [data-i18n-attr]")
        .forEach(element => {

            translateElement(element, language);

        });


    /* META DESCRIPTION */

    $$('meta[data-i18n-content]').forEach(element => {

        element.setAttribute(
            "content",
            translate(element.dataset.i18nContent, language)
        );

    });


    /* LANGUAGE BUTTON */

    const currentLanguage = $("#currentLanguage");

    if (currentLanguage) {

        currentLanguage.textContent = language.toUpperCase();

    }


    /* ACTIVE LANGUAGE */

    const menu = $("#languageMenu");

    if (menu) {

        $$("[data-lang]", menu).forEach(button => {

            const active = button.dataset.lang === language;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                active ? "true" : "false"
            );

        });

    }

}



/* =====================================================
   APPLY LANGUAGE
===================================================== */

function applyLanguage(language) {

    if (!translations[language]) {

        language = "fa";

    }


    /* SAVE */

    try {

        localStorage.setItem(LANGUAGE_KEY, language);

    } catch (error) {

        console.warn("Unable to save language:", error);

    }


    /* DIRECTION */

    const rtl = language === "fa" || language === "ar";

    const direction = rtl ? "rtl" : "ltr";

    document.documentElement.lang = language;

    document.documentElement.dir = direction;


    /* TRANSLATE */

    translateHTML(language);


    /* CLOSE LANGUAGE MENU */

    const menu = $("#languageMenu");

    const toggle = $("#languageToggle");

    if (menu) {

        menu.classList.remove("show");

    }

    if (toggle) {

        toggle.setAttribute("aria-expanded", "false");

    }


    /* NOTIFY OTHER SCRIPTS */

    document.dispatchEvent(

        new CustomEvent("magic:languagechange", {

            detail: {

                language,
                direction

            }

        })

    );

}



/* =====================================================
   REFRESH TRANSLATIONS
===================================================== */

function refreshTranslations() {

    translateHTML(getLanguage());

}



/* =====================================================
   DYNAMIC ELEMENT OBSERVER
===================================================== */

/*
    عناصر جدیدی که JavaScript به صفحه اضافه می‌کند
    در صورت داشتن data-i18n خودکار ترجمه می‌شوند.
*/

let translationObserver = null;


function initializeTranslationObserver() {

    if (translationObserver || !document.body) {

        return;

    }


    translationObserver = new MutationObserver(records => {

        const language = getLanguage();

        records.forEach(record => {

            record.addedNodes.forEach(node => {

                if (node.nodeType !== Node.ELEMENT_NODE) {

                    return;

                }


                translateElement(node, language);


                const children = node.querySelectorAll(

                    "[data-i18n], [data-i18n-placeholder], " +
                    "[data-i18n-aria], [data-i18n-title], " +
                    "[data-i18n-alt], [data-i18n-value], " +
                    "[data-i18n-content], [data-i18n-attr]"

                );


                children.forEach(element => {

                    translateElement(element, language);

                });

            });

        });

    });


    translationObserver.observe(document.body, {

        childList: true,
        subtree: true

    });

}



/* =====================================================
   LANGUAGE MENU
===================================================== */

function initializeLanguage() {

    const toggle = $("#languageToggle");

    const menu = $("#languageMenu");


    /* INITIAL LANGUAGE */

    applyLanguage(getLanguage());


    if (!toggle || !menu) {

        return;

    }


    if (toggle.dataset.languageReady === "true") {

        return;

    }

    toggle.dataset.languageReady = "true";


    /* TOGGLE MENU */

    toggle.addEventListener("click", event => {

        event.stopPropagation();

        const opened = menu.classList.toggle("show");

        toggle.setAttribute(
            "aria-expanded",
            opened ? "true" : "false"
        );

    });


    /* SELECT LANGUAGE */

    $$("[data-lang]", menu).forEach(button => {

        button.addEventListener("click", () => {

            applyLanguage(button.dataset.lang);

        });

    });


    /* CLICK OUTSIDE */

    document.addEventListener("click", event => {

        if (

            !menu.contains(event.target) &&
            !toggle.contains(event.target)

        ) {

            menu.classList.remove("show");

            toggle.setAttribute("aria-expanded", "false");

        }

    });


    /* ESCAPE */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            menu.classList.remove("show");

            toggle.setAttribute("aria-expanded", "false");

        }

    });

}



/* =====================================================
   THEME
===================================================== */

function applyTheme(theme) {

    if (theme !== "dark" && theme !== "light") {

        theme = "light";

    }


    /* SAVE */

    try {

        localStorage.setItem(THEME_KEY, theme);

    } catch (error) {

        console.warn("Unable to save theme:", error);

    }


    /* APPLY */

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );


    const button = $("#themeToggle");

    if (!button) {

        return;

    }


    /* ICON */

    const path = $("path", button);

    if (path) {

        path.setAttribute(

            "d",

            theme === "dark"

                ? "M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"

                : "M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.5 8.5 0 1 0 12 12z"

        );

    }


    /* ACCESSIBILITY */

    button.setAttribute(

        "aria-pressed",

        theme === "dark" ? "true" : "false"

    );

}



/* =====================================================
   INITIALIZE THEME
===================================================== */

function initializeTheme() {

    let savedTheme = "light";

    try {

        savedTheme = localStorage.getItem(THEME_KEY) || "light";

    } catch (error) {

        savedTheme = "light";

    }


    applyTheme(savedTheme);


    const button = $("#themeToggle");

    if (!button) {

        return;

    }


    if (button.dataset.themeReady === "true") {

        return;

    }

    button.dataset.themeReady = "true";


    button.addEventListener("click", () => {

        const current = document.documentElement.dataset.theme;

        applyTheme(

            current === "dark" ? "light" : "dark"

        );

    });

}



/* =====================================================
   INITIALIZATION
===================================================== */

function initialize() {

    initializeLanguage();

    initializeTheme();

    initializeTranslationObserver();

}



/* =====================================================
   PUBLIC API
===================================================== */

window.MagicSettings = {

    /* TRANSLATION */

    getLanguage,

    translate,

    tr: translate,

    applyLanguage,

    translateHTML,

    refreshTranslations,


    /* LANGUAGE */

    initializeLanguage,


    /* THEME */

    applyTheme,

    initializeTheme,


    /* INITIALIZATION */

    initialize,


    /* DICTIONARY */

    translations

};



/* =====================================================
   START
===================================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initialize,
        { once: true }
    );

} else {

    initialize();

}


})();
