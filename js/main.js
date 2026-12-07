/* ==========================================
   MAGIC STORE - MAIN JAVASCRIPT
========================================== */


/* ==========================================
   TRANSLATIONS
========================================== */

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


/* ==========================================
   LANGUAGE SYSTEM
========================================== */

const languageNames = {
    en: "EN",
    fa: "FA",
    ar: "AR",
    de: "DE"
};


function getTranslation(object, path) {

    return path.split(".").reduce(function (value, key) {
        return value && value[key];
    }, object);

}


function applyLanguage(language) {

    if (!translations[language]) {
        language = "en";
    }

    const dictionary = translations[language];

    const html = document.documentElement;

    html.lang = language;

    html.dir = (
        language === "fa" ||
        language === "ar"
    ) ? "rtl" : "ltr";


    // Update language button

    const currentLanguage = document.getElementById("currentLanguage");

    if (currentLanguage) {
        currentLanguage.textContent = languageNames[language];
    }


    // Update text elements

    document.querySelectorAll("[data-i18n]").forEach(function (element) {

        const key = element.dataset.i18n;

        const value = getTranslation(dictionary, key);

        if (value !== undefined && value !== null) {
            element.textContent = value;
        }

    });


    // Update placeholders

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {

        const key = element.dataset.i18nPlaceholder;

        const value = getTranslation(dictionary, key);

        if (value !== undefined && value !== null) {
            element.placeholder = value;
        }

    });


    // Save language

    localStorage.setItem("magic-language", language);

}


/* ==========================================
   LANGUAGE MENU
========================================== */

const languageToggle = document.getElementById("languageToggle");

const languageMenu = document.getElementById("languageMenu");


function closeLanguageMenu() {

    if (!languageMenu || !languageToggle) return;

    languageMenu.classList.remove("show");

    languageToggle.setAttribute("aria-expanded", "false");

}


if (languageToggle && languageMenu) {

    languageToggle.addEventListener("click", function (event) {

        event.stopPropagation();

        const isOpen = languageMenu.classList.toggle("show");

        languageToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });


    languageMenu.querySelectorAll("[data-lang]").forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.stopPropagation();

            applyLanguage(button.dataset.lang);

            closeLanguageMenu();

        });

    });

}


/* ==========================================
   INITIAL LANGUAGE
========================================== */

const savedLanguage = localStorage.getItem("magic-language") || "en";

applyLanguage(savedLanguage);


/* ==========================================
   THEME SYSTEM
========================================== */

const themeToggle = document.getElementById("themeToggle");


function applyTheme(theme) {

    if (theme !== "light" && theme !== "dark") {
        theme = "light";
    }

    document.documentElement.dataset.theme = theme;

    localStorage.setItem("magic-theme", theme);


    // Browser theme color

    const themeColor = document.querySelector(
        'meta[name="theme-color"]'
    );

    if (themeColor) {

        themeColor.setAttribute(
            "content",
            theme === "dark" ? "#0D1420" : "#F5F7FA"
        );

    }

}


const savedTheme = localStorage.getItem("magic-theme") || "light";

applyTheme(savedTheme);


if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const currentTheme = document.documentElement.dataset.theme;

        const newTheme = currentTheme === "light"
            ? "dark"
            : "light";

        applyTheme(newTheme);

    });

}


/* ==========================================
   MOBILE MENU
========================================== */

const menuToggle = document.getElementById("menuToggle");

const mobileMenu = document.getElementById("mobileMenu");


function closeMobileMenu() {

    if (!mobileMenu || !menuToggle) return;

    mobileMenu.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open menu");

}


function toggleMobileMenu(event) {

    event.stopPropagation();

    const isOpen = mobileMenu.classList.toggle("show");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

}


if (menuToggle && mobileMenu) {

    menuToggle.addEventListener("click", toggleMobileMenu);


    // Close after clicking a link

    mobileMenu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", closeMobileMenu);

    });


    // Close when screen size changes

    window.addEventListener("resize", function () {

        if (window.innerWidth > 650) {
            closeMobileMenu();
        }

    });

}


/* ==========================================
   OUTSIDE CLICK
========================================== */

document.addEventListener("click", function (event) {

    // Close language menu

    if (!event.target.closest(".language-wrapper")) {
        closeLanguageMenu();
    }


    // Close mobile menu

    if (
        !event.target.closest(".mobile-menu") &&
        !event.target.closest(".menu-toggle")
    ) {
        closeMobileMenu();
    }

});


/* ==========================================
   SEARCH SYSTEM
========================================== */

const searchForm = document.getElementById("searchForm");


if (searchForm) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const searchInput = document.getElementById("searchInput");

        const query = searchInput.value.trim();

        if (query.length > 0) {

            window.location.href =
                "search.html?q=" + encodeURIComponent(query);

        }

    });

}


/* ==========================================
   SPLASH SCREEN
========================================== */

window.addEventListener("load", function () {

    const splash = document.getElementById("splashScreen");

    if (!splash) return;

    setTimeout(function () {

        splash.classList.add("hide");

        setTimeout(function () {

            splash.remove();

        }, 300);

    }, 350);

});


/* ==========================================
   INITIALIZATION
========================================== */

console.log("Magic Store initialized successfully.");
