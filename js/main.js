/* =====================================
   MAGIC STORE MAIN
===================================== */

(function () {

    "use strict";


    /* =================================
       HELPERS
    ================================= */

    const $ = function (selector, parent) {
        return (parent || document).querySelector(selector);
    };


    const $$ = function (selector, parent) {
        return Array.from(
            (parent || document).querySelectorAll(selector)
        );
    };


    const LANGUAGE_KEY = "magic-language";

    const THEME_KEY = "magic-theme";


    function escapeHTML(value) {

        return String(value == null ? "" : value).replace(
            /[&<>"']/g,
            function (char) {

                return {
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#039;"
                }[char];

            }
        );

    }


    function showToast(message) {

        const toast = $("#toast");

        if (!toast) return;

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toast.timer);

        toast.timer = setTimeout(function () {

            toast.classList.remove("show");

        }, 2800);

    }


    /* =================================
       TRANSLATIONS
    ================================= */

    const translations = {

        fa: {

            "nav.home": "خانه",
            "nav.apps": "اپلیکیشن‌ها",
            "nav.movies": "فیلم‌ها",
            "nav.account": "اکانت",

            "search": "جستجو",
            "searchPlaceholder": "جستجوی اپلیکیشن...",

            "categories": "دسته‌بندی‌ها",
            "popular": "اپلیکیشن‌های محبوب",
            "latest": "تازه‌ترین برنامه‌ها",

            "viewAll": "مشاهده همه ←",

            "loading": "در حال بارگذاری...",
            "empty": "برنامه‌ای پیدا نشد.",
            "error": "خطا در دریافت اطلاعات.",

            "login": "ورود به حساب",
            "register": "ساخت حساب",
            "logout": "خروج از حساب",

            "movies": "دنیای فیلم‌ها",
            "comingSoon": "به‌زودی",

            "all": "همه",
            "downloads": "دانلود",
            "version": "نسخه",

            "account": "حساب کاربری",

            "loggedOut": "برای استفاده از امکانات حساب کاربری وارد شو.",

            "install": "نصب مجیک استور",
            "shortcut": "ساخت میانبر"

        },


        en: {

            "nav.home": "Home",
            "nav.apps": "Applications",
            "nav.movies": "Movies",
            "nav.account": "Account",

            "search": "Search",
            "searchPlaceholder": "Search applications...",

            "categories": "Categories",
            "popular": "Popular Applications",
            "latest": "Latest Applications",

            "viewAll": "View All",

            "loading": "Loading...",
            "empty": "No applications found.",
            "error": "Unable to load data.",

            "login": "Sign In",
            "register": "Create Account",
            "logout": "Sign Out",

            "movies": "Movies",
            "comingSoon": "Coming Soon",

            "all": "All",
            "downloads": "Download",
            "version": "Version",

            "account": "Account",

            "loggedOut": "Sign in to manage your account.",

            "install": "Install Magic Store",
            "shortcut": "Create Shortcut"

        },


        ar: {

            "nav.home": "الرئيسية",
            "nav.apps": "التطبيقات",
            "nav.movies": "الأفلام",
            "nav.account": "الحساب",

            "search": "بحث",
            "searchPlaceholder": "ابحث عن التطبيقات...",

            "categories": "التصنيفات",
            "popular": "التطبيقات الشائعة",
            "latest": "أحدث التطبيقات",

            "viewAll": "عرض الكل",

            "loading": "جار التحميل...",
            "empty": "لم يتم العثور على تطبيقات.",
            "error": "تعذر تحميل البيانات.",

            "login": "تسجيل الدخول",
            "register": "إنشاء حساب",
            "logout": "تسجيل الخروج",

            "movies": "الأفلام",
            "comingSoon": "قريباً",

            "all": "الكل",
            "downloads": "تنزيل",
            "version": "الإصدار",

            "account": "الحساب",

            "loggedOut": "سجل الدخول لإدارة حسابك.",

            "install": "تثبيت ماجيك ستور",
            "shortcut": "إنشاء اختصار"

        },


        de: {

            "nav.home": "Startseite",
            "nav.apps": "Apps",
            "nav.movies": "Filme",
            "nav.account": "Konto",

            "search": "Suchen",
            "searchPlaceholder": "Apps suchen...",

            "categories": "Kategorien",
            "popular": "Beliebte Apps",
            "latest": "Neueste Apps",

            "viewAll": "Alle anzeigen",

            "loading": "Wird geladen...",
            "empty": "Keine Apps gefunden.",
            "error": "Daten konnten nicht geladen werden.",

            "login": "Anmelden",
            "register": "Konto erstellen",
            "logout": "Abmelden",

            "movies": "Filme",
            "comingSoon": "Demnächst",

            "all": "Alle",
            "downloads": "Download",
            "version": "Version",

            "account": "Konto",

            "loggedOut": "Melde dich an, um dein Konto zu verwalten.",

            "install": "Magic Store installieren",
            "shortcut": "Verknüpfung erstellen"

        }

    };


    function getLanguage() {

        const saved = localStorage.getItem(LANGUAGE_KEY);

        return translations[saved] ? saved : "fa";

    }


    function tr(key) {

        const language = getLanguage();

        return translations[language][key] ||
            translations.fa[key] ||
            key;

    }


    /* =================================
       SPLASH
    ================================= */

    function initializeSplash() {

        const splash = $("#splashScreen");

        if (!splash) return;

        setTimeout(function () {

            splash.classList.add("hide");

            setTimeout(function () {

                if (splash.parentNode) {
                    splash.parentNode.removeChild(splash);
                }

            }, 350);

        }, 1000);

    }


    /* =================================
       LANGUAGE
    ================================= */

    function applyLanguage(language) {

        if (!translations[language]) {
            language = "fa";
        }

        localStorage.setItem(
            LANGUAGE_KEY,
            language
        );


        const rtl =
            language === "fa" ||
            language === "ar";


        document.documentElement.lang = language;

        document.documentElement.dir =
            rtl ? "rtl" : "ltr";


        $$("[data-i18n]").forEach(function (element) {

            const key = element.dataset.i18n;

            const translated =
                translations[language][key];

            if (translated) {
                element.textContent = translated;
            }

        });


        const currentLanguage = $("#currentLanguage");

        if (currentLanguage) {

            currentLanguage.textContent =
                language.toUpperCase();

        }


        const menu = $("#languageMenu");

        if (menu) {

            $$("[data-lang]", menu).forEach(function (button) {

                button.classList.toggle(
                    "active",
                    button.dataset.lang === language
                );

            });

        }


        const searchInput = $("#searchInput");

        const appsSearchInput = $("#appsSearchInput");


        if (searchInput) {
            searchInput.placeholder =
                tr("searchPlaceholder");
        }

        if (appsSearchInput) {
            appsSearchInput.placeholder =
                tr("searchPlaceholder");
        }


        const mobileLinks = $$("#mobileMenu [data-page-link]");

        const mobileKeys = [
            "nav.home",
            "nav.apps",
            "nav.movies",
            "nav.account"
        ];

        mobileLinks.forEach(function (link, index) {

            if (translations[language][mobileKeys[index]]) {

                link.textContent =
                    translations[language][mobileKeys[index]];

            }

        });


        const bottomLinks = $$(".mobile-bottom-nav small");

        bottomLinks.forEach(function (element, index) {

            if (translations[language][mobileKeys[index]]) {

                element.textContent =
                    translations[language][mobileKeys[index]];

            }

        });


        renderCategoryFilter();

        renderHomeApps();

        renderAllApps();

    }


    function initializeLanguage() {

        applyLanguage(getLanguage());


        const toggle = $("#languageToggle");

        const menu = $("#languageMenu");

        if (!toggle || !menu) return;


        toggle.addEventListener("click", function (event) {

            event.stopPropagation();

            menu.classList.toggle("show");

        });


        $$("[data-lang]", menu).forEach(function (button) {

            button.addEventListener("click", function () {

                applyLanguage(button.dataset.lang);

                menu.classList.remove("show");

            });

        });


        document.addEventListener("click", function (event) {

            if (
                !menu.contains(event.target) &&
                !toggle.contains(event.target)
            ) {

                menu.classList.remove("show");

            }

        });

    }


    /* =================================
       THEME
    ================================= */

    function applyTheme(theme) {

        if (theme !== "dark" && theme !== "light") {
            theme = "light";
        }


        localStorage.setItem(
            THEME_KEY,
            theme
        );


        document.documentElement.setAttribute(
            "data-theme",
            theme
        );


        const button = $("#themeToggle");

        if (!button) return;


        const path = $("path", button);

        if (path) {

            path.setAttribute(
                "d",
                theme === "dark"
                    ? "M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"
                    : "M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.5 8.5 0 1 0 12 12z"
            );

        }

    }


    function initializeTheme() {

        applyTheme(
            localStorage.getItem(THEME_KEY) || "light"
        );


        const button = $("#themeToggle");

        if (!button) return;


        button.addEventListener("click", function () {

            const current =
                document.documentElement.dataset.theme;

            applyTheme(
                current === "dark" ? "light" : "dark"
            );

        });

    }


    /* =================================
       NAVIGATION
    ================================= */

    let currentPage = "home";


    function navigate(page, updateHistory) {

        const validPages = [
            "home",
            "apps",
            "movies",
            "account"
        ];


        if (!validPages.includes(page)) {
            page = "home";
        }


        currentPage = page;


        $$(".page-section").forEach(function (section) {

            section.classList.toggle(
                "active",
                section.id === "page-" + page
            );

        });


        $$("[data-page-link]").forEach(function (link) {

            link.classList.toggle(
                "active",
                link.dataset.pageLink === page
            );

        });


        if (updateHistory) {

            const newHash = "#" + page;

            if (location.hash !== newHash) {

                history.pushState(
                    { page: page },
                    "",
                    newHash
                );

            }

        }


        const menu = $("#mobileMenu");

        if (menu) {
            menu.classList.remove("show");
        }


        const menuButton = $("#menuToggle");

        if (menuButton) {
            menuButton.classList.remove("active");
        }


        if (page === "account") {
            loadAccount();
        }


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    function initializeNavigation() {

        $$("[data-page-link]").forEach(function (link) {

            link.addEventListener("click", function (event) {

                event.preventDefault();

                navigate(
                    link.dataset.pageLink,
                    true
                );

            });

        });


        const initialPage =
            location.hash.replace("#", "");


        navigate(
            initialPage || "home",
            false
        );


        window.addEventListener("popstate", function () {

            navigate(
                location.hash.replace("#", "") || "home",
                false
            );

        });

    }


    /* =================================
       MOBILE MENU
    ================================= */

    function initializeMobileMenu() {

        const button = $("#menuToggle");

        const menu = $("#mobileMenu");

        if (!button || !menu) return;


        button.addEventListener("click", function (event) {

            event.stopPropagation();

            menu.classList.toggle("show");

            button.classList.toggle("active");

        });


        document.addEventListener("click", function (event) {

            if (
                !menu.contains(event.target) &&
                !button.contains(event.target)
            ) {

                menu.classList.remove("show");

                button.classList.remove("active");

            }

        });

    }


    /* =================================
       PWA INSTALL
    ================================= */

    let installPrompt = null;


    function initializeInstall() {

        window.addEventListener(
            "beforeinstallprompt",
            function (event) {

                event.preventDefault();

                installPrompt = event;

            }
        );


        async function installApp() {

            if (!installPrompt) {

                showToast(
                    "برای نصب، از منوی مرورگر گزینه Add to Home Screen را انتخاب کن."
                );

                return;

            }


            try {

                await installPrompt.prompt();

                await installPrompt.userChoice;

            } catch (error) {

                console.error("Install:", error);

            }


            installPrompt = null;

        }


        const installButton = $("#installButton");

        const shortcutButton = $("#shortcutButton");


        if (installButton) {

            installButton.addEventListener(
                "click",
                installApp
            );

        }


        if (shortcutButton) {

            shortcutButton.addEventListener(
                "click",
                installApp
            );

        }

    }


    /* =================================
       APPLICATION DATA
    ================================= */

    let categories = [];

    let allApps = [];

    let visibleApps = [];

    let selectedCategory = "all";

    let searchMode = false;


    /* =================================
       CATEGORY DATA
    ================================= */

    async function loadCategories() {

        const grid = $("#categoryGrid");

        try {

            const data = await MagicAPI.getCategories();

            categories = data.categories || [];

            renderCategories();

            renderCategoryFilter();

        } catch (error) {

            console.error(
                "Categories API:",
                error
            );

            if (grid) {

                grid.innerHTML = `
                    <p>${escapeHTML(tr("error"))}</p>
                `;

            }

        }

    }


    function renderCategories() {

        const grid = $("#categoryGrid");

        if (!grid) return;


        if (!categories.length) {

            grid.innerHTML = `
                <div class="empty-state">
                    <p>${escapeHTML(tr("empty"))}</p>
                </div>
            `;

            return;

        }


        const colors = [
            "teal",
            "blue",
            "pink",
            "orange",
            "purple",
            "green"
        ];


        grid.innerHTML = categories.map(function (category, index) {

            const icon = category.icon_url

                ? `
                    <img
                        src="${escapeHTML(category.icon_url)}"
                        alt=""
                        loading="lazy"
                    >
                `

                : "▦";


            return `

                <button
                    class="category-card"
                    data-category-id="${escapeHTML(category.id)}"
                    type="button"
                >

                    <span class="category-icon ${colors[index % colors.length]}">
                        ${icon}
                    </span>

                    <span>
                        ${escapeHTML(category.name)}
                    </span>

                </button>

            `;

        }).join("");


        $$("[data-category-id]", grid).forEach(function (button) {

            button.addEventListener("click", function () {

                selectedCategory =
                    button.dataset.categoryId;

                searchMode = false;

                const searchInput = $("#appsSearchInput");

                if (searchInput) {
                    searchInput.value = "";
                }

                renderCategoryFilter();

                navigate("apps", true);

                renderAllApps();

            });

        });

    }


    /* =================================
       CATEGORY FILTER
    ================================= */

    function renderCategoryFilter() {

        const filter = $("#categoryFilter");

        if (!filter) return;


        let html = `

            <button
                class="filter-chip ${selectedCategory === "all" ? "active" : ""}"
                data-category="all"
                type="button"
            >
                ${escapeHTML(tr("all"))}
            </button>

        `;


        categories.forEach(function (category) {

            html += `

                <button
                    class="filter-chip ${
                        String(selectedCategory) === String(category.id)
                            ? "active"
                            : ""
                    }"
                    data-category="${escapeHTML(category.id)}"
                    type="button"
                >
                    ${escapeHTML(category.name)}
                </button>

            `;

        });


        filter.innerHTML = html;


        $$("[data-category]", filter).forEach(function (button) {

            button.addEventListener("click", function () {

                selectedCategory =
                    button.dataset.category;

                searchMode = false;

                const searchInput = $("#appsSearchInput");

                if (searchInput) {
                    searchInput.value = "";
                }

                renderCategoryFilter();

                renderAllApps();

            });

        });

    }


    /* =================================
       APP CARD
    ================================= */

    function createAppCard(app) {

        const icon = app.icon_url

            ? `
                <img
                    class="app-icon"
                    src="${escapeHTML(app.icon_url)}"
                    alt="${escapeHTML(app.name)}"
                    loading="lazy"
                >
            `

            : `
                <div class="app-icon app-icon-placeholder">
                    M
                </div>
            `;


        let downloadButton;


        if (app.download_url) {

            downloadButton = `

                <a
                    class="app-download"
                    href="${escapeHTML(app.download_url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    ${escapeHTML(tr("downloads"))}
                </a>

            `;

        } else {

            downloadButton = `

                <span class="app-version">
                    ${escapeHTML(tr("comingSoon"))}
                </span>

            `;

        }


        return `

            <article class="app-card">

                <div class="app-card-top">

                    ${icon}

                    <div class="app-info">

                        <h3>
                            ${escapeHTML(app.name)}
                        </h3>

                        <p>
                            ★ ${Number(app.average_rating || 0).toFixed(1)}
                            ·
                            ${Number(app.downloads_count || 0).toLocaleString()}
                        </p>

                    </div>

                </div>


                <p class="app-description">
                    ${escapeHTML(app.short_description || "")}
                </p>


                <div class="app-card-bottom">

                    <span class="app-version">

                        ${escapeHTML(tr("version"))}

                        ${escapeHTML(app.version || "-")}

                    </span>

                    ${downloadButton}

                </div>

            </article>

        `;

    }


    /* =================================
       APP RENDERING
    ================================= */

    function renderAppList(container, list) {

        if (!container) return;


        if (!list || !list.length) {

            container.innerHTML = "";

            return;

        }


        container.innerHTML = list.map(
            createAppCard
        ).join("");

    }


    function renderHomeApps() {

        const popular = $("#popularApps");

        const latest = $("#latestApps");


        if (!allApps.length) {

            renderAppList(popular, []);

            renderAppList(latest, []);

            return;

        }


        const popularList = [...allApps].sort(
            function (a, b) {

                return Number(b.downloads_count || 0) -
                    Number(a.downloads_count || 0);

            }
        ).slice(0, 4);


        const latestList = [...allApps].sort(
            function (a, b) {

                return new Date(b.created_at || 0) -
                    new Date(a.created_at || 0);

            }
        ).slice(0, 4);


        renderAppList(popular, popularList);

        renderAppList(latest, latestList);

    }


    function renderAllApps() {

        const container = $("#allApps");

        const empty = $("#appsEmpty");

        if (!container) return;


        if (searchMode) {

            visibleApps = [...visibleApps];

        } else if (selectedCategory === "all") {

            visibleApps = [...allApps];

        } else {

            visibleApps = allApps.filter(function (app) {

                return String(app.category_id) ===
                    String(selectedCategory);

            });

        }


        if (!visibleApps.length) {

            container.innerHTML = "";

            if (empty) {
                empty.classList.remove("hidden");
            }

            return;

        }


        if (empty) {
            empty.classList.add("hidden");
        }


        renderAppList(
            container,
            visibleApps
        );

    }


    /* =================================
       LOAD APPLICATIONS
    ================================= */

    async function loadApps() {

        const container = $("#allApps");

        if (container) {

            container.innerHTML = `
                <div class="loading-card"></div>
                <div class="loading-card"></div>
                <div class="loading-card"></div>
                <div class="loading-card"></div>
            `;

        }


        try {

            const data = await MagicAPI.getApps(
                null,
                100
            );


            allApps = data.apps || [];

            visibleApps = [...allApps];

            selectedCategory = "all";

            searchMode = false;


            renderCategoryFilter();

            renderHomeApps();

            renderAllApps();


        } catch (error) {

            console.error(
                "Apps API:",
                error
            );


            if (container) {

                container.innerHTML = `
                    <div class="empty-state">
                        <div>!</div>

                        <h3>
                            ${escapeHTML(tr("error"))}
                        </h3>

                        <button
                            class="btn-primary"
                            id="retryApps"
                            type="button"
                        >
                            تلاش مجدد
                        </button>

                    </div>
                `;


                const retry = $("#retryApps");

                if (retry) {

                    retry.addEventListener(
                        "click",
                        loadApps
                    );

                }

            }

        }

    }


    /* =================================
       SEARCH
    ================================= */

    let searchTimer = null;

    let searchRequestNumber = 0;


    async function performSearch(query) {

        query = query.trim();


        if (!query) {

            searchMode = false;

            selectedCategory = "all";

            visibleApps = [...allApps];

            renderCategoryFilter();

            renderAllApps();

            return;

        }


        navigate("apps", true);


        const container = $("#allApps");

        const empty = $("#appsEmpty");

        if (!container) return;


        if (empty) {
            empty.classList.add("hidden");
        }


        const requestNumber = ++searchRequestNumber;


        container.innerHTML = `
            <div class="loading-card"></div>
            <div class="loading-card"></div>
        `;


        try {

            const data = await MagicAPI.searchApps(query);


            // جلوگیری از جایگزین شدن نتیجه جستجوی جدید با نتیجه قدیمی
            if (requestNumber !== searchRequestNumber) {
                return;
            }


            searchMode = true;

            selectedCategory = "all";

            visibleApps = data.apps || [];

            renderCategoryFilter();

            renderAllApps();


        } catch (error) {

            if (requestNumber !== searchRequestNumber) {
                return;
            }


            console.error(
                "Search API:",
                error
            );


            container.innerHTML = `
                <div class="empty-state">
                    <div>!</div>

                    <h3>
                        ${escapeHTML(tr("error"))}
                    </h3>
                </div>
            `;

        }

    }


    function initializeSearch() {

        const form = $("#searchForm");

        const homeInput = $("#searchInput");

        const appsInput = $("#appsSearchInput");


        if (form && homeInput) {

            form.addEventListener("submit", function (event) {

                event.preventDefault();

                performSearch(homeInput.value);

            });

        }


        if (appsInput) {

            appsInput.addEventListener("input", function () {

                clearTimeout(searchTimer);

                const query = appsInput.value;


                searchTimer = setTimeout(function () {

                    performSearch(query);

                }, 400);

            });

        }

    }


    /* =================================
       ACCOUNT
    ================================= */

    async function loadAccount() {

        const loggedOut = $("#loggedOut");

        const loggedIn = $("#loggedIn");


        if (!loggedOut || !loggedIn) return;


        const token = MagicAPI.getToken();


        if (!token) {

            loggedOut.classList.remove("hidden");

            loggedIn.classList.add("hidden");

            return;

        }


        try {

            const data = await MagicAPI.me();

            const user = data.user;


            if (!user) {
                throw new Error("User not found");
            }


            const name = $("#accountName");

            const email = $("#accountEmail");

            const id = $("#accountId");

            const role = $("#accountRole");

            const avatar = $("#accountAvatar");


            if (name) {
                name.textContent = user.full_name || "User";
            }

            if (email) {
                email.textContent = user.email || "";
            }

            if (id) {
                id.textContent = user.id || "-";
            }

            if (role) {
                role.textContent = user.role || "user";
            }


            if (avatar) {

                if (user.avatar_url) {

                    avatar.innerHTML = `
                        <img
                            src="${escapeHTML(user.avatar_url)}"
                            alt=""
                            style="
                                width:100%;
                                height:100%;
                                object-fit:cover;
                                border-radius:inherit;
                            "
                        >
                    `;

                } else {

                    avatar.textContent =
                        (user.full_name || "M").charAt(0);

                }

            }


            loggedOut.classList.add("hidden");

            loggedIn.classList.remove("hidden");


        } catch (error) {

            console.error(
                "Account API:",
                error
            );


            MagicAPI.removeToken();

            loggedIn.classList.add("hidden");

            loggedOut.classList.remove("hidden");

        }

    }


    /* =================================
       LOGOUT
    ================================= */

    function initializeLogout() {

        const button = $("#logoutButton");

        if (!button) return;


        button.addEventListener("click", async function () {

            button.disabled = true;


            try {

                await MagicAPI.logout();

            } catch (error) {

                console.error(
                    "Logout:",
                    error
                );

                MagicAPI.removeToken();

            }


            await loadAccount();

            showToast("با موفقیت از حساب خارج شدی.");

            button.disabled = false;

        });

    }


    /* =================================
       INITIALIZATION
    ================================= */

    async function initialize() {

        initializeSplash();

        initializeLanguage();

        initializeTheme();

        initializeNavigation();

        initializeMobileMenu();

        initializeInstall();

        initializeSearch();

        initializeLogout();


        // دریافت هم‌زمان اطلاعات از سرور
        await Promise.all([
            loadCategories(),
            loadApps()
        ]);


        renderHomeApps();

        renderAllApps();

    }


    /* =================================
       START
    ================================= */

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
