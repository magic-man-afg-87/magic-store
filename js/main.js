/* =========================
   MAGIC STORE
   MAIN JAVASCRIPT
========================= */

const translations = {

    en: {
        nav: {
            home: "Home",
            categories: "Categories",
            explore: "Explore",
            about: "About"
        },

        hero: {
            eyebrow: "YOUR DIGITAL DESTINATION",
            title: "Discover a World of Amazing Apps",
            description: "Explore the best applications and games, all in one place.",
            button: "Explore Apps",
            secondary: "Discover More"
        },

        search: {
            placeholder: "Search apps and games...",
            button: "Search"
        },

        categories: {
            label: "EXPLORE",
            title: "Categories",
            games: "Games",
            tools: "Tools",
            social: "Social",
            productivity: "Productivity",
            entertainment: "Entertainment",
            education: "Education"
        },

        popular: {
            label: "TRENDING NOW",
            title: "Popular Apps"
        },

        games: {
            label: "GAME ZONE",
            title: "Popular Games"
        },

        latest: {
            label: "JUST ARRIVED",
            title: "Recently Added"
        },

        common: {
            viewAll: "View all →"
        },

        footer: {
            description: "Discover your digital world.",
            privacy: "Privacy",
            contact: "Contact"
        }
    },


    fa: {
        nav: {
            home: "خانه",
            categories: "دسته‌بندی‌ها",
            explore: "جستجو",
            about: "درباره ما"
        },

        hero: {
            eyebrow: "مقصد دیجیتال شما",
            title: "دنیایی از اپلیکیشن‌های شگفت‌انگیز",
            description: "بهترین برنامه‌ها و بازی‌ها را در یک مکان کشف کنید.",
            button: "مشاهده برنامه‌ها",
            secondary: "بیشتر بدانید"
        },

        search: {
            placeholder: "جستجوی برنامه و بازی...",
            button: "جستجو"
        },

        categories: {
            label: "کاوش کنید",
            title: "دسته‌بندی‌ها",
            games: "بازی‌ها",
            tools: "ابزارها",
            social: "شبکه اجتماعی",
            productivity: "بهره‌وری",
            entertainment: "سرگرمی",
            education: "آموزشی"
        },

        popular: {
            label: "محبوب این روزها",
            title: "برنامه‌های محبوب"
        },

        games: {
            label: "دنیای بازی",
            title: "بازی‌های محبوب"
        },

        latest: {
            label: "تازه رسیده",
            title: "تازه‌ترین برنامه‌ها"
        },

        common: {
            viewAll: "مشاهده همه ←"
        },

        footer: {
            description: "دنیای دیجیتال خود را کشف کنید.",
            privacy: "حریم خصوصی",
            contact: "تماس با ما"
        }
    },


    ar: {
        nav: {
            home: "الرئيسية",
            categories: "التصنيفات",
            explore: "استكشف",
            about: "حول الموقع"
        },

        hero: {
            eyebrow: "وجهتك الرقمية",
            title: "اكتشف عالماً من التطبيقات المذهلة",
            description: "استكشف أفضل التطبيقات والألعاب في مكان واحد.",
            button: "استكشف التطبيقات",
            secondary: "اكتشف المزيد"
        },

        search: {
            placeholder: "ابحث عن التطبيقات والألعاب...",
            button: "بحث"
        },

        categories: {
            label: "استكشف",
            title: "التصنيفات",
            games: "الألعاب",
            tools: "الأدوات",
            social: "اجتماعي",
            productivity: "الإنتاجية",
            entertainment: "الترفيه",
            education: "التعليم"
        },

        popular: {
            label: "الأكثر رواجاً",
            title: "التطبيقات الشائعة"
        },

        games: {
            label: "عالم الألعاب",
            title: "الألعاب الشائعة"
        },

        latest: {
            label: "وصل حديثاً",
            title: "أحدث التطبيقات"
        },

        common: {
            viewAll: "عرض الكل ←"
        },

        footer: {
            description: "اكتشف عالمك الرقمي.",
            privacy: "الخصوصية",
            contact: "اتصل بنا"
        }
    },


    de: {
        nav: {
            home: "Startseite",
            categories: "Kategorien",
            explore: "Entdecken",
            about: "Über uns"
        },

        hero: {
            eyebrow: "DEIN DIGITALES ZIEL",
            title: "Entdecke eine Welt voller Apps",
            description: "Entdecke die besten Apps und Spiele an einem Ort.",
            button: "Apps entdecken",
            secondary: "Mehr entdecken"
        },

        search: {
            placeholder: "Apps und Spiele suchen...",
            button: "Suchen"
        },

        categories: {
            label: "ENTDECKEN",
            title: "Kategorien",
            games: "Spiele",
            tools: "Werkzeuge",
            social: "Soziales",
            productivity: "Produktivität",
            entertainment: "Unterhaltung",
            education: "Bildung"
        },

        popular: {
            label: "JETZT BELIEBT",
            title: "Beliebte Apps"
        },

        games: {
            label: "SPIELEWELT",
            title: "Beliebte Spiele"
        },

        latest: {
            label: "NEU ANGEKOMMEN",
            title: "Neueste Apps"
        },

        common: {
            viewAll: "Alle anzeigen →"
        },

        footer: {
            description: "Entdecke deine digitale Welt.",
            privacy: "Datenschutz",
            contact: "Kontakt"
        }
    }

};


/* =========================
   LANGUAGE SYSTEM
========================= */

const languageNames = {
    en: "EN",
    fa: "FA",
    ar: "AR",
    de: "DE"
};

function getTranslation(object, path) {

    return path.split(".").reduce((value, key) => {
        return value && value[key];
    }, object);

}

function applyLanguage(language) {

    if (!translations[language]) {
        language = "en";
    }

    const dictionary = translations[language];

    document.documentElement.lang = language;

    document.documentElement.dir =
        (language === "fa" || language === "ar") ? "rtl" : "ltr";

    document.getElementById("currentLanguage").textContent =
        languageNames[language];

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        const value = getTranslation(dictionary, key);

        if (value) {
            element.textContent = value;
        }

    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.dataset.i18nPlaceholder;

        const value = getTranslation(dictionary, key);

        if (value) {
            element.placeholder = value;
        }

    });

    localStorage.setItem("magic-language", language);

}

const savedLanguage = localStorage.getItem("magic-language") || "en";

applyLanguage(savedLanguage);


/* =========================
   LANGUAGE MENU
========================= */

const languageToggle = document.getElementById("languageToggle");
const languageMenu = document.getElementById("languageMenu");

languageToggle.addEventListener("click", () => {

    languageMenu.classList.toggle("show");

});

languageMenu.querySelectorAll("[data-lang]").forEach(button => {

    button.addEventListener("click", () => {

        applyLanguage(button.dataset.lang);

        languageMenu.classList.remove("show");

    });

});

document.addEventListener("click", event => {

    if (!event.target.closest(".language-wrapper")) {
        languageMenu.classList.remove("show");
    }

});


/* =========================
   THEME SYSTEM
========================= */

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {

    document.documentElement.dataset.theme = theme;

    localStorage.setItem("magic-theme", theme);

    document.querySelector('meta[name="theme-color"]')
        .setAttribute(
            "content",
            theme === "dark" ? "#0D1420" : "#F5F7FA"
        );

}

const savedTheme = localStorage.getItem("magic-theme") || "light";

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {

    const current =
        document.documentElement.dataset.theme;

    applyTheme(current === "light" ? "dark" : "light");

});


/* =========================
   MOBILE MENU
========================= */

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", () => {

    mobileMenu.classList.toggle("show");

});

document.addEventListener("click", event => {

    if (
        !event.target.closest(".mobile-menu") &&
        !event.target.closest(".menu-toggle")
    ) {
        mobileMenu.classList.remove("show");
    }

});


/* =========================
   SEARCH
========================= */

const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", event => {

    event.preventDefault();

    const query =
        document.getElementById("searchInput").value.trim();

    if (query.length > 0) {

        window.location.href =
            "search.html?q=" + encodeURIComponent(query);

    }

});


/* =========================
   INITIALIZATION
========================= */

console.log("Magic Store initialized successfully.");
