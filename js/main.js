/* =====================================
   MAGIC STORE MAIN
===================================== */

(function () {

    "use strict";


    /* =================================
       HELPERS
    ================================= */

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        Array.from(parent.querySelectorAll(selector));


    const TOKEN_KEY = "magic-token";

    const LANGUAGE_KEY = "magic-language";

    const THEME_KEY = "magic-theme";


    function escapeHTML(value) {

        return String(value ?? "").replace(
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

            "downloads": "Downloads",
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

            "downloads": "التنزيلات",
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

            "downloads": "Downloads",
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

        return translations[getLanguage()][key] ||
               translations.fa[key] ||
               key;

    }


    /* =================================
       SPLASH SCREEN
    ================================= */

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
                    splash.parentNode.removeChild(splash);
                }

            }, 350);

        }

        // بدون وابستگی به window.load
        setTimeout(closeSplash, 1100);

    }


    /* =================================
       LANGUAGE
    ================================= */

    function applyLanguage(language) {

        if (!translations[language]) {
            language = "fa";
        }

        localStorage.setItem(LANGUAGE_KEY, language);

        const rtl = language === "fa" || language === "ar";

        document.documentElement.lang = language;

        document.documentElement.dir = rtl ? "rtl" : "ltr";


        $all("[data-i18n]").forEach(function (element) {

            const key = element.dataset.i18n;

            if (translations[language][key]) {

                element.textContent =
                    translations[language][key];

            }

        });


        const currentLanguage = $("#currentLanguage");

        if (currentLanguage) {
            currentLanguage.textContent = language.toUpperCase();
        }


        const languageMenu = $("#languageMenu");

        if (languageMenu) {

            $$("[data-lang]", languageMenu).forEach(function (button) {

                button.classList.toggle(
                    "active",
                    button.dataset.lang === language
                );

            });

        }


        const searchInput = $("#searchInput");

        const appsSearchInput = $("#appsSearchInput");

        if (searchInput) {
            searchInput.placeholder = tr("searchPlaceholder");
        }

        if (appsSearchInput) {
            appsSearchInput.placeholder = tr("searchPlaceholder");
        }


        const allButton = $('#categoryFilter [data-category="all"]');

        if (allButton) {
            allButton.textContent = tr("all");
        }

        updateNavigation();

        renderCategories();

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

        localStorage.setItem(THEME_KEY, theme);

        document.documentElement.setAttribute(
            "data-theme",
            theme
        );

        const button = $("#themeToggle");

        if (button) {

            button.setAttribute(
                "aria-label",
                theme === "dark" ? "Light theme" : "Dark theme"
            );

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
       PAGE NAVIGATION
    ================================= */

    let currentPage = "home";


    function navigate(page) {

        const pages = [
            "home",
            "apps",
            "movies",
            "account"
        ];

        if (!pages.includes(page)) {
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

            const active =
                link.dataset.pageLink === page;

            link.classList.toggle("active", active);

        });


        history.replaceState(null, "", "#" + page);


        const menu = $("#mobileMenu");

        if (menu) {
            menu.classList.remove("show");
        }


        if (page === "account") {
            loadAccount();
        }

        if (page === "apps") {
            loadApps();
        }


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    function updateNavigation() {

        $$("[data-page-link]").forEach(function (link) {

            link.classList.toggle(
                "active",
                link.dataset.pageLink === currentPage
            );

        });

    }


    function initializeNavigation() {

        $$("[data-page-link]").forEach(function (link) {

            link.addEventListener("click", function (event) {

                event.preventDefault();

                navigate(link.dataset.pageLink);

            });

        });


        const page = location.hash.replace("#", "");

        navigate(
            ["home", "apps", "movies", "account"].includes(page)
                ? page
                : "home"
        );

    }


    /* =================================
       MOBILE MENU
    ================================= */

    function initializeMobileMenu() {

        const button = $("#menuToggle");

        const menu = $("#mobileMenu");

        if (!button || !menu) return;


        button.addEventListener("click", function () {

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
       INSTALL PWA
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


        const installButton = $("#installButton");

        const shortcutButton = $("#shortcutButton");


        async function install() {

            if (!installPrompt) {

                showToast(
                    "برای نصب، از منوی مرورگر گزینه Add to Home Screen را انتخاب کن."
                );

                return;

            }

            installPrompt.prompt();

            await installPrompt.userChoice;

            installPrompt = null;

        }


        if (installButton) {

            installButton.addEventListener("click", install);

        }

        if (shortcutButton) {

            shortcutButton.addEventListener("click", install);

        }

    }


    /* =================================
       DATA
    ================================= */

    let categories = [];

    let apps = [];

    let selectedCategory = "all";


    /* =================================
       CATEGORIES
    ================================= */

    async function loadCategories() {

        try {

            const data = await MagicAPI.getCategories();

            categories = data.categories || [];

            renderCategories();

            renderCategoryFilter();

        } catch (error) {

            console.error("Categories:", error);

            const grid = $("#categoryGrid");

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

            grid.innerHTML = "";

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
                ? `<img src="${escapeHTML(category.icon_url)}" alt="">`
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

                selectedCategory = button.dataset.categoryId;

                navigate("apps");

                loadApps(selectedCategory);

            });

        });

    }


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
                    class="filter-chip ${selectedCategory == category.id ? "active" : ""}"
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

                selectedCategory = button.dataset.category;

                renderCategoryFilter();

                loadApps(
                    selectedCategory === "all"
                        ? null
                        : selectedCategory
                );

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


        const download = app.download_url
            ? `
                <a
                    class="app-download"
                    href="${escapeHTML(app.download_url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    ${escapeHTML(tr("downloads"))}
                </a>
            `
            : `
                <span class="app-version">
                    ${escapeHTML(tr("comingSoon"))}
                </span>
            `;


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
                            · ${Number(app.downloads_count || 0).toLocaleString()}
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

                    ${download}

                </div>

            </article>

        `;

    }


    function renderAppList(container, list) {

        if (!container) return;

        if (!list || !list.length) {

            container.innerHTML = `
                <div class="empty-state">
                    <div>⌕</div>
                    <h3>${escapeHTML(tr("empty"))}</h3>
                </div>
            `;

            return;

        }

        container.innerHTML = list.map(createAppCard).join("");

    }


    /* =================================
       LOAD APPLICATIONS
    ================================= */

    async function loadApps(categoryId = null) {

        const container = $("#allApps");

        if (!container) return;


        container.innerHTML = `
            <div class="loading-card"></div>
            <div class="loading-card"></div>
        `;


        try {

            const data = await MagicAPI.getApps(categoryId);

            apps = data.apps || [];

            renderAllApps();

        } catch (error) {

            console.error("Apps:", error);

            container.innerHTML = `
                <div class="empty-state">
                    <div>!</div>
                    <h3>${escapeHTML(tr("error"))}</h3>
                    <button class="btn-primary" id="retryApps">
                        تلاش مجدد
                    </button>
                </div>
            `;

            const retry = $("#retryApps");

            if (retry) {

                retry.addEventListener("click", function () {

                    loadApps(categoryId);

                });

            }

        }

    }


    function renderAllApps() {

        const container = $("#allApps");

        if (!container) return;


        const list = selectedCategory === "all"
            ? apps
            : apps.filter(function (app) {

                return String(app.category_id) ===
                       String(selectedCategory);

            });


        renderAppList(container, list);

    }


    /* =================================
       HOME APPS
    ================================= */

    function renderHomeApps() {

        const popular = $("#popularApps");

        const latest = $("#latestApps");


        if (!apps.length) {

            if (popular) popular.innerHTML = "";

            if (latest) latest.innerHTML = "";

            return;

        }


        const popularList = [...apps].sort(function (a, b) {

            return Number(b.downloads_count || 0) -
                   Number(a.downloads_count || 0);

        }).slice(0, 4);


        const latestList = [...apps].sort(function (a, b) {

            return new Date(b.created_at || 0) -
                   new Date(a.created_at || 0);

        }).slice(0, 4);


        renderAppList(popular, popularList);

        renderAppList(latest, latestList);

    }


    /* =================================
       SEARCH
    ================================= */

    async function performSearch(query) {

        query = query.trim();

        if (!query) {

            selectedCategory = "all";

            loadApps();

            return;

        }


        navigate("apps");


        const container = $("#allApps");

        if (!container) return;


        container.innerHTML = `
            <div class="loading-card"></div>
            <div class="loading-card"></div>
        `;


        try {

            const data = await MagicAPI.searchApps(query);

            apps = data.apps || [];

            selectedCategory = "all";

            renderCategoryFilter();

            renderAllApps();

        } catch (error) {

            console.error("Search:", error);

            container.innerHTML = `
                <div class="empty-state">
                    <div>!</div>
                    <h3>${escapeHTML(tr("error"))}</h3>
                </div>
            `;

        }

    }


    function initializeSearch() {

        const form = $("#searchForm");

        const input = $("#searchInput");

        const appsInput = $("#appsSearchInput");


        if (form && input) {

            form.addEventListener("submit", function (event) {

                event.preventDefault();

                performSearch(input.value);

            });

        }


        if (appsInput) {

            let timer;

            appsInput.addEventListener("input", function () {

                clearTimeout(timer);

                timer = setTimeout(function () {

                    performSearch(appsInput.value);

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


        const token = localStorage.getItem(TOKEN_KEY);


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


            $("#accountName").textContent =
                user.full_name || "User";

            $("#accountEmail").textContent =
                user.email || "";

            $("#accountId").textContent =
                user.id || "-";

            $("#accountRole").textContent =
                user.role || "user";


            const avatar = $("#accountAvatar");

            if (avatar) {

                if (user.avatar_url) {

                    avatar.innerHTML = `
                        <img
                            src="${escapeHTML(user.avatar_url)}"
                            alt=""
                            style="width:100%;height:100%;object-fit:cover;border-radius:inherit"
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

            console.error("Account:", error);

            localStorage.removeItem(TOKEN_KEY);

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

                console.error("Logout:", error);

                MagicAPI.removeToken();

            }


            showToast("با موفقیت از حساب خارج شدی.");

            await loadAccount();

            button.disabled = false;

        });

    }


    /* =================================
       INITIALIZATION
    ================================= */

    async function initialize() {

        // اسپلش مستقل از بارگذاری تصاویر و window.load
        initializeSplash();

        initializeLanguage();

        initializeTheme();

        initializeNavigation();

        initializeMobileMenu();

        initializeInstall();

        initializeSearch();

        initializeLogout();


        // بارگذاری اطلاعات از API
        await Promise.all([
            loadCategories(),
            loadApps()
        ]);


        renderHomeApps();

    }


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
