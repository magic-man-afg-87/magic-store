/* =========================================
   MAGIC STORE - MAIN JAVASCRIPT
========================================= */

/* =========================================
   CONFIGURATION
========================================= */

const API_BASE_URL = "https://magic-store-api.magic-man-afg-87.workers.dev";

const TOKEN_KEY = "magic-token";
const LANGUAGE_KEY = "magic-language";
const THEME_KEY = "magic-theme";


/* =========================================
   TRANSLATIONS
========================================= */

const translations = {

    en: {
        home: "Home",
        applications: "Applications",
        movies: "Movies",
        account: "Account",

        welcome: "Welcome to Magic Store",
        heroTitle: "Discover Your Digital World",
        heroSubtitle: "Find applications, games and digital tools.",
        exploreApps: "Explore Apps",

        searchPlaceholder: "Search applications...",
        search: "Search",

        categories: "Categories",
        popularApps: "Popular Applications",
        latestApps: "Latest Applications",
        viewAll: "View All",

        noApps: "No applications found.",
        loading: "Loading...",
        loadError: "Unable to load data.",
        retry: "Try Again",

        moviesTitle: "Movies & Entertainment",
        moviesSubtitle: "Your entertainment world is coming soon.",
        comingSoon: "Coming Soon",

        accountTitle: "Your Account",
        login: "Sign In",
        register: "Create Account",
        logout: "Sign Out",
        profile: "My Profile",
        notLoggedIn: "You are not signed in.",
        loginDescription: "Sign in to manage your account.",

        downloads: "Downloads",
        rating: "Rating",
        version: "Version",

        menu: "Menu",
        installApp: "Install App",
        addToHome: "Add to Home Screen",
        language: "Language",
        theme: "Appearance",
        lightTheme: "Light",
        darkTheme: "Dark",

        about: "About Us",
        contact: "Contact",
        privacy: "Privacy Policy",

        light: "Light",
        dark: "Dark",

        error: "Something went wrong.",
        logoutSuccess: "You have signed out successfully."
    },

    fa: {
        home: "خانه",
        applications: "اپلیکیشن‌ها",
        movies: "فیلم‌ها",
        account: "اکانت",

        welcome: "به مجیک استور خوش آمدید",
        heroTitle: "دنیای دیجیتال خود را کشف کنید",
        heroSubtitle: "برنامه‌ها، بازی‌ها و ابزارهای دیجیتال را پیدا کنید.",
        exploreApps: "مشاهده اپلیکیشن‌ها",

        searchPlaceholder: "جستجوی اپلیکیشن...",
        search: "جستجو",

        categories: "دسته‌بندی‌ها",
        popularApps: "اپلیکیشن‌های محبوب",
        latestApps: "جدیدترین اپلیکیشن‌ها",
        viewAll: "مشاهده همه",

        noApps: "اپلیکیشنی پیدا نشد.",
        loading: "در حال بارگذاری...",
        loadError: "دریافت اطلاعات ناموفق بود.",
        retry: "تلاش مجدد",

        moviesTitle: "فیلم و سرگرمی",
        moviesSubtitle: "دنیای سرگرمی به‌زودی در دسترس خواهد بود.",
        comingSoon: "به‌زودی",

        accountTitle: "حساب کاربری شما",
        login: "ورود",
        register: "ساخت حساب",
        logout: "خروج از حساب",
        profile: "پروفایل من",
        notLoggedIn: "هنوز وارد حساب نشده‌اید.",
        loginDescription: "برای مدیریت حساب خود وارد شوید.",

        downloads: "دانلود",
        rating: "امتیاز",
        version: "نسخه",

        menu: "منو",
        installApp: "نصب اپلیکیشن",
        addToHome: "افزودن به صفحه اصلی",
        language: "زبان",
        theme: "ظاهر",
        lightTheme: "روشن",
        darkTheme: "تاریک",

        about: "درباره ما",
        contact: "تماس با ما",
        privacy: "حریم خصوصی",

        light: "روشن",
        dark: "تاریک",

        error: "مشکلی رخ داده است.",
        logoutSuccess: "با موفقیت از حساب خارج شدید."
    },

    ar: {
        home: "الرئيسية",
        applications: "التطبيقات",
        movies: "الأفلام",
        account: "الحساب",

        welcome: "مرحباً بك في ماجيك ستور",
        heroTitle: "اكتشف عالمك الرقمي",
        heroSubtitle: "اكتشف التطبيقات والألعاب والأدوات الرقمية.",
        exploreApps: "استكشف التطبيقات",

        searchPlaceholder: "ابحث عن التطبيقات...",
        search: "بحث",

        categories: "التصنيفات",
        popularApps: "التطبيقات الشائعة",
        latestApps: "أحدث التطبيقات",
        viewAll: "عرض الكل",

        noApps: "لم يتم العثور على تطبيقات.",
        loading: "جار التحميل...",
        loadError: "تعذر تحميل البيانات.",
        retry: "حاول مرة أخرى",

        moviesTitle: "الأفلام والترفيه",
        moviesSubtitle: "عالم الترفيه قادم قريباً.",
        comingSoon: "قريباً",

        accountTitle: "حسابك",
        login: "تسجيل الدخول",
        register: "إنشاء حساب",
        logout: "تسجيل الخروج",
        profile: "ملفي الشخصي",
        notLoggedIn: "لم تقم بتسجيل الدخول.",
        loginDescription: "سجل الدخول لإدارة حسابك.",

        downloads: "التنزيلات",
        rating: "التقييم",
        version: "الإصدار",

        menu: "القائمة",
        installApp: "تثبيت التطبيق",
        addToHome: "إضافة إلى الشاشة الرئيسية",
        language: "اللغة",
        theme: "المظهر",
        lightTheme: "فاتح",
        darkTheme: "داكن",

        about: "من نحن",
        contact: "اتصل بنا",
        privacy: "الخصوصية",

        light: "فاتح",
        dark: "داكن",

        error: "حدث خطأ.",
        logoutSuccess: "تم تسجيل الخروج بنجاح."
    },

    de: {
        home: "Startseite",
        applications: "Apps",
        movies: "Filme",
        account: "Konto",

        welcome: "Willkommen im Magic Store",
        heroTitle: "Entdecke deine digitale Welt",
        heroSubtitle: "Finde Apps, Spiele und digitale Werkzeuge.",
        exploreApps: "Apps entdecken",

        searchPlaceholder: "Apps suchen...",
        search: "Suchen",

        categories: "Kategorien",
        popularApps: "Beliebte Apps",
        latestApps: "Neueste Apps",
        viewAll: "Alle anzeigen",

        noApps: "Keine Apps gefunden.",
        loading: "Wird geladen...",
        loadError: "Daten konnten nicht geladen werden.",
        retry: "Erneut versuchen",

        moviesTitle: "Filme und Unterhaltung",
        moviesSubtitle: "Deine Unterhaltungswelt kommt bald.",
        comingSoon: "Demnächst",

        accountTitle: "Dein Konto",
        login: "Anmelden",
        register: "Konto erstellen",
        logout: "Abmelden",
        profile: "Mein Profil",
        notLoggedIn: "Du bist nicht angemeldet.",
        loginDescription: "Melde dich an, um dein Konto zu verwalten.",

        downloads: "Downloads",
        rating: "Bewertung",
        version: "Version",

        menu: "Menü",
        installApp: "App installieren",
        addToHome: "Zum Startbildschirm hinzufügen",
        language: "Sprache",
        theme: "Darstellung",
        lightTheme: "Hell",
        darkTheme: "Dunkel",

        about: "Über uns",
        contact: "Kontakt",
        privacy: "Datenschutz",

        light: "Hell",
        dark: "Dunkel",

        error: "Ein Fehler ist aufgetreten.",
        logoutSuccess: "Du hast dich erfolgreich abgemeldet."
    }

};


/* =========================================
   GLOBAL HELPERS
========================================= */

function $(selector, parent) {
    return (parent || document).querySelector(selector);
}

function $all(selector, parent) {
    return Array.from((parent || document).querySelectorAll(selector));
}

function getLanguage() {
    return localStorage.getItem(LANGUAGE_KEY) || "fa";
}

function getTheme() {
    return localStorage.getItem(THEME_KEY) || "light";
}

function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

function t(key) {
    const lang = getLanguage();

    return translations[lang]?.[key] ||
           translations.en[key] ||
           key;
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
        const map = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return map[char];
    });
}

function formatNumber(number) {
    const lang = getLanguage();

    return Number(number || 0).toLocaleString(lang);
}


/* =========================================
   API CLIENT
========================================= */

async function apiRequest(endpoint, options = {}) {

    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {})
    };

    const token = getToken();

    if (token) {
        headers.Authorization = "Bearer " + token;
    }

    const response = await fetch(API_BASE_URL + endpoint, {
        ...options,
        headers: headers
    });

    let data;

    try {
        data = await response.json();
    } catch (error) {
        throw new Error("Invalid server response");
    }

    if (!response.ok || data.success === false) {
        throw new Error(
            data.message || "Request failed: " + response.status
        );
    }

    return data;
}


/* =========================================
   NOTIFICATION
========================================= */

function showToast(message, type = "info") {

    let toast = $("#magicToast");

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "magicToast";

        document.body.appendChild(toast);
    }

    toast.className = "magic-toast " + type;

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toast.hideTimer);

    toast.hideTimer = setTimeout(function () {

        toast.classList.remove("show");

    }, 3000);
}


/* =========================================
   SPLASH SCREEN
========================================= */

function initializeSplash() {

    const splash = $("#splashScreen");

    if (!splash) return;

    let closed = false;

    function closeSplash() {

        if (closed) return;

        closed = true;

        splash.classList.add("hide");

        setTimeout(function () {

            if (splash.parentNode) {
                splash.remove();
            }

        }, 400);
    }

    setTimeout(closeSplash, 1500);

    window.addEventListener("load", closeSplash, {
        once: true
    });
}


/* =========================================
   LANGUAGE SYSTEM
========================================= */

function applyLanguage(language) {

    if (!translations[language]) {
        language = "fa";
    }

    localStorage.setItem(LANGUAGE_KEY, language);

    const isRTL = language === "fa" || language === "ar";

    document.documentElement.lang = language;

    document.documentElement.dir = isRTL ? "rtl" : "ltr";

    document.documentElement.setAttribute("data-language", language);

    $all("[data-i18n]").forEach(function (element) {

        const key = element.dataset.i18n;

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }

    });

    $all("[data-i18n-placeholder]").forEach(function (element) {

        const key = element.dataset.i18nPlaceholder;

        if (translations[language][key]) {
            element.placeholder = translations[language][key];
        }

    });

    const currentLanguage = $("#currentLanguage");

    if (currentLanguage) {
        currentLanguage.textContent = language.toUpperCase();
    }

    const languageMenu = $("#languageMenu");

    if (languageMenu) {

        $all("[data-language]", languageMenu).forEach(function (item) {

            item.classList.toggle(
                "active",
                item.dataset.language === language
            );

        });

    }

    updateDynamicTranslations();

    renderCategories(window.storeCategories || []);

    renderApps(window.storeApps || []);

    updateNavigation();

}


function initializeLanguage() {

    applyLanguage(getLanguage());

    const toggle = $("#languageToggle");

    const menu = $("#languageMenu");

    if (toggle && menu) {

        toggle.addEventListener("click", function (event) {

            event.stopPropagation();

            menu.classList.toggle("show");

        });

    }

    $all("[data-language]").forEach(function (item) {

        item.addEventListener("click", function () {

            const language = item.dataset.language;

            if (!translations[language]) return;

            applyLanguage(language);

            if (menu) {
                menu.classList.remove("show");
            }

        });

    });

    document.addEventListener("click", function (event) {

        if (
            menu &&
            !menu.contains(event.target) &&
            !toggle?.contains(event.target)
        ) {
            menu.classList.remove("show");
        }

    });

}


/* =========================================
   DYNAMIC TRANSLATIONS
========================================= */

function updateDynamicTranslations() {

    const searchInput = $("#searchInput");

    if (searchInput) {
        searchInput.placeholder = t("searchPlaceholder");
    }

    const searchButton = $("#searchButton");

    if (searchButton) {
        searchButton.textContent = t("search");
    }

    const movieTitle = $("#moviesTitle");

    if (movieTitle) {
        movieTitle.textContent = t("moviesTitle");
    }

    const movieSubtitle = $("#moviesSubtitle");

    if (movieSubtitle) {
        movieSubtitle.textContent = t("moviesSubtitle");
    }

}


/* =========================================
   THEME SYSTEM
========================================= */

function applyTheme(theme) {

    if (theme !== "dark" && theme !== "light") {
        theme = "light";
    }

    localStorage.setItem(THEME_KEY, theme);

    document.documentElement.setAttribute("data-theme", theme);

    const themeToggle = $("#themeToggle");

    if (themeToggle) {

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark" ? t("lightTheme") : t("darkTheme")
        );

    }

    const themeIcon = $("#themeIcon");

    if (themeIcon) {

        themeIcon.textContent =
            theme === "dark" ? "☀" : "☾";

    }

}


function initializeTheme() {

    applyTheme(getTheme());

    const button = $("#themeToggle");

    if (!button) return;

    button.addEventListener("click", function () {

        const newTheme =
            getTheme() === "dark" ? "light" : "dark";

        applyTheme(newTheme);

    });

}


/* =========================================
   NAVIGATION
========================================= */

function showSection(sectionName) {

    const validSections = [
        "home",
        "apps",
        "movies",
        "account"
    ];

    if (!validSections.includes(sectionName)) {
        sectionName = "home";
    }

    $all("[data-section]").forEach(function (section) {

        const name = section.dataset.section;

        section.classList.toggle(
            "active",
            name === sectionName
        );

    });

    $all("[data-nav]").forEach(function (button) {

        const name = button.dataset.nav;

        button.classList.toggle(
            "active",
            name === sectionName
        );

    });

    window.currentSection = sectionName;

    updateNavigation();

    if (sectionName === "account") {
        loadAccount();
    }

    if (sectionName === "apps") {
        loadApps();
    }

    if (sectionName === "movies") {
        initializeMovies();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    history.replaceState(
        null,
        "",
        "#" + sectionName
    );

}


function updateNavigation() {

    const labels = {
        home: "home",
        apps: "applications",
        movies: "movies",
        account: "account"
    };

    $all("[data-nav]").forEach(function (button) {

        const key = labels[button.dataset.nav];

        const label = $("[data-nav-label]", button);

        if (label && key) {
            label.textContent = t(key);
        }

    });

}


function initializeNavigation() {

    $all("[data-nav]").forEach(function (button) {

        button.addEventListener("click", function () {

            showSection(button.dataset.nav);

            closeMobileMenu();

        });

    });

    $all("[data-go-section]").forEach(function (button) {

        button.addEventListener("click", function () {

            showSection(button.dataset.goSection);

        });

    });

    const hash = location.hash.replace("#", "");

    const initialSection = [
        "home",
        "apps",
        "movies",
        "account"
    ].includes(hash) ? hash : "home";

    showSection(initialSection);

}


/* =========================================
   MOBILE MENU
========================================= */

function initializeMobileMenu() {

    const toggle = $("#menuToggle");

    const menu = $("#mobileMenu");

    if (!toggle || !menu) return;

    toggle.addEventListener("click", function (event) {

        event.stopPropagation();

        menu.classList.toggle("show");

        toggle.classList.toggle("active");

    });

    document.addEventListener("click", function (event) {

        if (
            !menu.contains(event.target) &&
            !toggle.contains(event.target)
        ) {
            closeMobileMenu();
        }

    });

}


function closeMobileMenu() {

    const menu = $("#mobileMenu");

    const toggle = $("#menuToggle");

    if (menu) {
        menu.classList.remove("show");
    }

    if (toggle) {
        toggle.classList.remove("active");
    }

}


/* =========================================
   CATEGORIES
========================================= */

window.storeCategories = [];

async function loadCategories() {

    const container = $("#categoriesContainer");

    if (!container) return;

    try {

        const data = await apiRequest("/api/categories");

        window.storeCategories = data.categories || [];

        renderCategories(window.storeCategories);

    } catch (error) {

        console.error("Categories error:", error);

        container.innerHTML = `
            <p class="empty-message">
                ${escapeHTML(t("loadError"))}
            </p>
        `;

    }

}


function renderCategories(categories) {

    const container = $("#categoriesContainer");

    if (!container) return;

    if (!categories || categories.length === 0) {

        container.innerHTML = "";

        return;
    }

    container.innerHTML = categories.map(function (category) {

        return `
            <button
                class="category-card"
                data-category-id="${escapeHTML(category.id)}"
                type="button"
            >

                <span class="category-icon">
                    ${category.icon_url
                        ? `<img src="${escapeHTML(category.icon_url)}" alt="">`
                        : "▦"
                    }
                </span>

                <span class="category-name">
                    ${escapeHTML(category.name)}
                </span>

            </button>
        `;

    }).join("");

    $all("[data-category-id]", container).forEach(function (button) {

        button.addEventListener("click", function () {

            loadApps(button.dataset.categoryId);

            showSection("apps");

        });

    });

}


/* =========================================
   APPLICATIONS
========================================= */

window.storeApps = [];

let currentCategoryId = null;

async function loadApps(categoryId = null) {

    const container = $("#appsContainer");

    if (!container) return;

    currentCategoryId = categoryId;

    container.innerHTML = `
        <div class="loading-message">
            ${escapeHTML(t("loading"))}
        </div>
    `;

    try {

        let endpoint = "/api/apps?limit=100";

        if (categoryId) {

            endpoint += "&category=" +
                encodeURIComponent(categoryId);

        }

        const data = await apiRequest(endpoint);

        window.storeApps = data.apps || [];

        renderApps(window.storeApps);

    } catch (error) {

        console.error("Apps error:", error);

        container.innerHTML = `
            <div class="empty-message">
                <p>${escapeHTML(t("loadError"))}</p>

                <button id="retryApps" type="button">
                    ${escapeHTML(t("retry"))}
                </button>
            </div>
        `;

        const retry = $("#retryApps");

        if (retry) {

            retry.addEventListener("click", function () {

                loadApps(currentCategoryId);

            });

        }

    }

}


function renderApps(apps) {

    const container = $("#appsContainer");

    if (!container) return;

    if (!apps || apps.length === 0) {

        container.innerHTML = `
            <div class="empty-message">
                ${escapeHTML(t("noApps"))}
            </div>
        `;

        return;
    }

    container.innerHTML = apps.map(function (app) {

        const icon = app.icon_url
            ? `<img src="${escapeHTML(app.icon_url)}" alt="${escapeHTML(app.name)}" loading="lazy">`
            : `<span class="app-placeholder">M</span>`;

        return `

            <article
                class="app-card"
                data-app-slug="${escapeHTML(app.slug)}"
            >

                <div class="app-icon">
                    ${icon}
                </div>

                <div class="app-info">

                    <h3>${escapeHTML(app.name)}</h3>

                    <p>
                        ${escapeHTML(app.short_description || "")}
                    </p>

                    <div class="app-meta">

                        <span>
                            ★ ${Number(app.average_rating || 0).toFixed(1)}
                        </span>

                        <span>
                            ${formatNumber(app.downloads_count)}
                            ${escapeHTML(t("downloads"))}
                        </span>

                    </div>

                </div>

                <button
                    class="app-open-button"
                    type="button"
                    data-open-app="${escapeHTML(app.slug)}"
                >
                    ${escapeHTML(t("viewAll"))}
                </button>

            </article>

        `;

    }).join("");

    $all("[data-open-app]", container).forEach(function (button) {

        button.addEventListener("click", function () {

            openApp(button.dataset.openApp);

        });

    });

    $all("[data-app-slug]", container).forEach(function (card) {

        card.addEventListener("click", function (event) {

            if (event.target.closest("button")) return;

            openApp(card.dataset.appSlug);

        });

    });

}


/* =========================================
   APP DETAILS
========================================= */

async function openApp(slug) {

    if (!slug) return;

    try {

        const data = await apiRequest(
            "/api/apps/" + encodeURIComponent(slug)
        );

        const app = data.app;

        if (!app) {
            throw new Error("Application not found");
        }

        let modal = $("#appDetailsModal");

        if (!modal) {

            modal = document.createElement("div");

            modal.id = "appDetailsModal";

            modal.className = "app-modal";

            document.body.appendChild(modal);

        }

        const icon = app.icon_url
            ? `<img src="${escapeHTML(app.icon_url)}" alt="">`
            : `<span>M</span>`;

        modal.innerHTML = `

            <div class="app-modal-content">

                <button
                    type="button"
                    class="modal-close"
                    id="closeAppModal"
                >
                    ×
                </button>

                <div class="app-modal-icon">
                    ${icon}
                </div>

                <h2>${escapeHTML(app.name)}</h2>

                <p>
                    ${escapeHTML(app.short_description || "")}
                </p>

                <p class="app-description">
                    ${escapeHTML(app.description || "")}
                </p>

                <div class="app-details-meta">

                    <span>
                        ${escapeHTML(t("version"))}:
                        ${escapeHTML(app.version || "-")}
                    </span>

                    <span>
                        ★ ${Number(app.average_rating || 0).toFixed(1)}
                    </span>

                    <span>
                        ${formatNumber(app.downloads_count)}
                        ${escapeHTML(t("downloads"))}
                    </span>

                </div>

                <a
                    class="download-button"
                    href="${escapeHTML(app.download_url || "#")}"
                    target="_blank"
                    rel="noopener noreferrer"
                    ${app.download_url ? "" : "aria-disabled='true'"}
                >
                    ${escapeHTML(t("exploreApps"))}
                </a>

            </div>

        `;

        modal.classList.add("show");

        const closeButton = $("#closeAppModal");

        if (closeButton) {

            closeButton.addEventListener("click", function () {

                modal.classList.remove("show");

            });

        }

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {
                modal.classList.remove("show");
            }

        });

    } catch (error) {

        console.error("App details error:", error);

        showToast(t("loadError"), "error");

    }

}


/* =========================================
   SEARCH
========================================= */

function initializeSearch() {

    const form = $("#searchForm");

    const input = $("#searchInput");

    if (!form || !input) return;

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        const query = input.value.trim();

        if (!query) return;

        await searchApps(query);

    });

}


async function searchApps(query) {

    const container = $("#appsContainer");

    if (!container) return;

    showSection("apps");

    container.innerHTML = `
        <div class="loading-message">
            ${escapeHTML(t("loading"))}
        </div>
    `;

    try {

        const data = await apiRequest(
            "/api/search?q=" + encodeURIComponent(query)
        );

        renderApps(data.apps || []);

    } catch (error) {

        console.error("Search error:", error);

        container.innerHTML = `
            <div class="empty-message">
                ${escapeHTML(t("loadError"))}
            </div>
        `;

    }

}


/* =========================================
   ACCOUNT
========================================= */

async function loadAccount() {

    const container = $("#accountContainer");

    if (!container) return;

    const token = getToken();

    if (!token) {

        renderLoggedOutAccount();

        return;
    }

    container.innerHTML = `
        <div class="loading-message">
            ${escapeHTML(t("loading"))}
        </div>
    `;

    try {

        const data = await apiRequest("/api/auth/me");

        renderLoggedInAccount(data.user);

    } catch (error) {

        console.error("Account error:", error);

        localStorage.removeItem(TOKEN_KEY);

        renderLoggedOutAccount();

    }

}


function renderLoggedOutAccount() {

    const container = $("#accountContainer");

    if (!container) return;

    container.innerHTML = `

        <div class="account-card">

            <div class="account-avatar">
                👤
            </div>

            <h2>${escapeHTML(t("accountTitle"))}</h2>

            <p>${escapeHTML(t("notLoggedIn"))}</p>

            <div class="account-buttons">

                <a href="login.html" class="primary-button">
                    ${escapeHTML(t("login"))}
                </a>

                <a href="register.html" class="secondary-button">
                    ${escapeHTML(t("register"))}
                </a>

            </div>

        </div>

    `;

}


function renderLoggedInAccount(user) {

    const container = $("#accountContainer");

    if (!container) return;

    const avatar = user.avatar_url
        ? `<img src="${escapeHTML(user.avatar_url)}" alt="">`
        : "👤";

    container.innerHTML = `

        <div class="account-card">

            <div class="account-avatar">
                ${avatar}
            </div>

            <h2>${escapeHTML(user.full_name)}</h2>

            <p>${escapeHTML(user.email)}</p>

            <span class="account-role">
                ${escapeHTML(user.role)}
            </span>

            <div class="account-buttons">

                <a href="profile.html" class="secondary-button">
                    ${escapeHTML(t("profile"))}
                </a>

                <button
                    id="logoutButton"
                    class="logout-button"
                    type="button"
                >
                    ${escapeHTML(t("logout"))}
                </button>

            </div>

        </div>

    `;

    const logoutButton = $("#logoutButton");

    if (logoutButton) {

        logoutButton.addEventListener("click", logout);

    }

}


/* =========================================
   LOGOUT
========================================= */

async function logout() {

    const token = getToken();

    if (!token) {

        localStorage.removeItem(TOKEN_KEY);

        renderLoggedOutAccount();

        return;
    }

    try {

        await apiRequest("/api/auth/logout", {
            method: "POST"
        });

    } catch (error) {

        console.error("Logout error:", error);

    }

    localStorage.removeItem(TOKEN_KEY);

    showToast(t("logoutSuccess"), "success");

    renderLoggedOutAccount();

}


/* =========================================
   MOVIES SECTION
========================================= */

function initializeMovies() {

    const container = $("#moviesContainer");

    if (!container) return;

    container.innerHTML = `

        <div class="coming-soon-card">

            <div class="coming-soon-icon">
                ▶
            </div>

            <h2>${escapeHTML(t("moviesTitle"))}</h2>

            <p>${escapeHTML(t("moviesSubtitle"))}</p>

            <span class="coming-soon-badge">
                ${escapeHTML(t("comingSoon"))}
            </span>

        </div>

    `;

}


/* =========================================
   PWA INSTALL
========================================= */

let deferredInstallPrompt = null;

function initializeInstall() {

    window.addEventListener("beforeinstallprompt", function (event) {

        event.preventDefault();

        deferredInstallPrompt = event;

    });

    const installButton = $("#installApp");

    if (!installButton) return;

    installButton.addEventListener("click", async function () {

        if (!deferredInstallPrompt) {

            showToast(
                "Install is not available in this browser.",
                "info"
            );

            return;
        }

        deferredInstallPrompt.prompt();

        await deferredInstallPrompt.userChoice;

        deferredInstallPrompt = null;

    });

}


/* =========================================
   ADD TO HOME SCREEN
========================================= */

function initializeAddToHome() {

    const button = $("#addToHome");

    if (!button) return;

    button.addEventListener("click", async function () {

        if (deferredInstallPrompt) {

            deferredInstallPrompt.prompt();

            await deferredInstallPrompt.userChoice;

            deferredInstallPrompt = null;

        } else {

            showToast(
                "Use your browser menu to add this site to your home screen.",
                "info"
            );

        }

    });

}


/* =========================================
   HEADER SCROLL
========================================= */

function initializeHeaderScroll() {

    const header = $(".header");

    if (!header) return;

    window.addEventListener("scroll", function () {

        header.classList.toggle(
            "scrolled",
            window.scrollY > 20
        );

    }, { passive: true });

}


/* =========================================
   INITIALIZE APPLICATION
========================================= */

function initializeMagicStore() {

    initializeSplash();

    initializeLanguage();

    initializeTheme();

    initializeNavigation();

    initializeMobileMenu();

    initializeSearch();

    initializeInstall();

    initializeAddToHome();

    initializeHeaderScroll();

    loadCategories();

    loadApps();

    initializeMovies();

}


/* =========================================
   START
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeMagicStore
    );

} else {

    initializeMagicStore();

}
