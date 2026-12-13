/* =====================================================
   MAGIC STORE - MAIN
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

function escapeHTML(value) {
    return String(value == null ? "" : value).replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]
    );
}

function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toast.timer);

    toast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

function getEventElement(target) {
    if (target instanceof Element) return target;

    return target && target.parentElement
        ? target.parentElement
        : null;
}


/* =====================================================
   SPLASH
===================================================== */

let splashInitialized = false;

function initializeSplash() {
    if (splashInitialized) return;

    splashInitialized = true;

    const splash = $("#splashScreen");
    if (!splash) return;

    setTimeout(() => {
        splash.classList.add("hide");

        setTimeout(() => {
            if (splash.parentNode) {
                splash.remove();
            }
        }, 350);

    }, 1000);
}


/* =====================================================
   LOTTIE ICON MANAGER
===================================================== */

const LottieIcons = (() => {

    const instances = new Map();

    function create(element) {
        if (!element || instances.has(element)) return;

        if (typeof window.lottie === "undefined") {
            console.error("Lottie library is not loaded.");
            return;
        }

        const path = element.dataset.animation;
        if (!path) return;

        const animation = window.lottie.loadAnimation({
            container: element,
            renderer: "svg",
            loop: false,
            autoplay: false,
            path
        });

        instances.set(element, animation);

        animation.addEventListener("DOMLoaded", () => {
            animation.goToAndPlay(0, true);
        });

        animation.addEventListener("data_failed", () => {
            console.error("Lottie file could not be loaded:", path);
        });

        element.addEventListener("click", () => {
            animation.goToAndPlay(0, true);
        });
    }

    function init(container = document) {
        if (!container) return;

        if (
            container.matches &&
            container.matches(".lottie-icon")
        ) {
            create(container);
        }

        container.querySelectorAll(".lottie-icon").forEach(create);
    }

    function play(element) {
        const animation = instances.get(element);

        if (animation) {
            animation.goToAndPlay(0, true);
        }
    }

    function stop(element) {
        const animation = instances.get(element);

        if (animation) {
            animation.stop();
        }
    }

    function destroy(element) {
        const animation = instances.get(element);
        if (!animation) return;

        animation.destroy();
        instances.delete(element);
    }

    function get(element) {
        return instances.get(element) || null;
    }

    return {
        init,
        play,
        stop,
        destroy,
        get
    };

})();


/* =====================================================
   MOBILE MENU
===================================================== */

function initializeMobileMenu() {

    const button = $("#menuToggle");
    const menu = $("#mobileMenu");
    const backdrop = $("#menuBackdrop");

    if (!button || !menu || !backdrop) return;

    function openMenu() {
        menu.classList.add("show");
        button.classList.add("active");
        backdrop.classList.add("show");

        document.body.classList.add("menu-open");

        button.setAttribute("aria-expanded", "true");
        button.setAttribute("aria-label", "بستن منو");
    }

    function closeMenu() {
        menu.classList.remove("show");
        button.classList.remove("active");
        backdrop.classList.remove("show");

        document.body.classList.remove("menu-open");

        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "باز کردن منو");
    }

    function toggleMenu() {
        if (menu.classList.contains("show")) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    button.addEventListener("click", event => {
        event.stopPropagation();
        toggleMenu();
    });

    backdrop.addEventListener("click", closeMenu);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    menu.addEventListener("click", event => {
        const target = getEventElement(event.target);
        if (!target) return;

        if (target.closest("[data-page-link]")) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1024) {
            closeMenu();
        }
    });

    window.MagicMenu = {
        open: openMenu,
        close: closeMenu,
        toggle: toggleMenu
    };
}


/* =====================================================
   NAVIGATION
===================================================== */

let currentPage = "home";

function navigate(page, updateHistory = false) {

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

    $$(".page-section").forEach(section => {
        section.classList.toggle(
            "active",
            section.id === "page-" + page
        );
    });

    $$("[data-page-link]").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.pageLink === page
        );
    });

    if (updateHistory) {
        const newHash = "#" + page;

        if (location.hash !== newHash) {
            history.pushState(
                { page },
                "",
                newHash
            );
        }
    }

    if (window.MagicMenu) {
        window.MagicMenu.close();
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

    $$("[data-page-link]").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            navigate(link.dataset.pageLink, true);
        });
    });

    const initialPage = location.hash.replace("#", "");

    navigate(initialPage || "home", false);

    window.addEventListener("popstate", () => {
        navigate(
            location.hash.replace("#", "") || "home",
            false
        );
    });
}


/* =====================================================
   PWA INSTALL
===================================================== */

let installPrompt = null;

function initializeInstall() {

    window.addEventListener("beforeinstallprompt", event => {
        event.preventDefault();
        installPrompt = event;
    });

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
            console.error("Install error:", error);
        }

        installPrompt = null;
    }

    const installButton = $("#installButton");
    const shortcutButton = $("#shortcutButton");

    if (installButton) {
        installButton.addEventListener("click", installApp);
    }

    if (shortcutButton) {
        shortcutButton.addEventListener("click", installApp);
    }
}


/* =====================================================
   APPLICATION DATA
===================================================== */

let categories = [];
let allApps = [];
let visibleApps = [];

let selectedCategory = "all";
let searchMode = false;

let searchTimer = null;
let searchRequestNumber = 0;


/* =====================================================
   LOAD CATEGORIES
===================================================== */

async function loadCategories() {

    const grid = $("#categoryGrid");

    try {
        const data = await MagicAPI.getCategories();

        categories = data.categories || [];

        renderCategories();
        renderCategoryFilter();

    } catch (error) {
        console.error("Categories API:", error);

        if (grid) {
            grid.innerHTML = `
                <p>${escapeHTML(
                    MagicSettings.translate("error")
                )}</p>
            `;
        }
    }
}


/* =====================================================
   RENDER CATEGORIES
===================================================== */

function renderCategories() {

    const grid = $("#categoryGrid");
    if (!grid) return;

    if (!categories.length) {
        grid.innerHTML = `
            <div class="empty-state">
                <p>${escapeHTML(
                    MagicSettings.translate("empty")
                )}</p>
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

    grid.innerHTML = categories.map((category, index) => {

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

    $$("[data-category-id]", grid).forEach(button => {

        button.addEventListener("click", () => {

            selectedCategory = button.dataset.categoryId;

            searchMode = false;

            const input = $("#appsSearchInput");
            if (input) input.value = "";

            renderCategoryFilter();

            navigate("apps", true);

            renderAllApps();
        });
    });
}


/* =====================================================
   CATEGORY FILTER
===================================================== */

function renderCategoryFilter() {

    const filter = $("#categoryFilter");
    if (!filter) return;

    let html = `
        <button
            class="filter-chip ${
                selectedCategory === "all" ? "active" : ""
            }"
            data-category="all"
            type="button"
        >
            ${escapeHTML(
                MagicSettings.translate("all")
            )}
        </button>
    `;

    categories.forEach(category => {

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

    $$("[data-category]", filter).forEach(button => {

        button.addEventListener("click", () => {

            selectedCategory = button.dataset.category;

            searchMode = false;

            const input = $("#appsSearchInput");
            if (input) input.value = "";

            renderCategoryFilter();
            renderAllApps();
        });
    });
}


/* =====================================================
   APP CARD
===================================================== */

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

    const downloadButton = app.download_url
        ? `
            <a
                class="app-download"
                href="${escapeHTML(app.download_url)}"
                target="_blank"
                rel="noopener noreferrer"
            >
                ${escapeHTML(
                    MagicSettings.translate("downloads")
                )}
            </a>
        `
        : `
            <span class="app-version">
                ${escapeHTML(
                    MagicSettings.translate("comingSoon")
                )}
            </span>
        `;

    return `
        <article
            class="app-card"
            data-app-slug="${escapeHTML(app.slug)}"
            role="link"
            tabindex="0"
            aria-label="${escapeHTML(app.name)}"
            style="cursor:pointer;"
        >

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
                    ${escapeHTML(
                        MagicSettings.translate("version")
                    )}
                    ${escapeHTML(app.version || "-")}
                </span>

                ${downloadButton}

            </div>

        </article>
    `;
}


/* =====================================================
   APP CARD NAVIGATION
===================================================== */

function openAppDetails(slug) {
    if (!slug) return;

    window.location.href =
        "./app.html?slug=" + encodeURIComponent(slug);
}

function initializeAppCardNavigation() {

    document.addEventListener("click", event => {

        const target = getEventElement(event.target);
        if (!target) return;

        const card = target.closest(
            ".app-card[data-app-slug]"
        );

        if (!card) return;

        if (
            target.closest(
                "a, button, input, select, textarea"
            )
        ) {
            return;
        }

        openAppDetails(card.dataset.appSlug);
    });

    document.addEventListener("keydown", event => {

        if (
            event.key !== "Enter" &&
            event.key !== " "
        ) {
            return;
        }

        const target = getEventElement(event.target);
        if (!target) return;

        const card = target.closest(
            ".app-card[data-app-slug]"
        );

        if (!card || target !== card) return;

        event.preventDefault();

        openAppDetails(card.dataset.appSlug);
    });
}


/* =====================================================
   APP RENDERING
===================================================== */

function renderAppList(container, list) {

    if (!container) return;

    if (!list || !list.length) {
        container.innerHTML = "";
        return;
    }

    container.innerHTML = list.map(createAppCard).join("");
}


function renderHomeApps() {

    const popular = $("#popularApps");
    const latest = $("#latestApps");

    if (!allApps.length) {
        renderAppList(popular, []);
        renderAppList(latest, []);
        return;
    }

    const popularList = [...allApps]
        .sort((a, b) => {
            return Number(b.downloads_count || 0) -
                Number(a.downloads_count || 0);
        })
        .slice(0, 4);

    const latestList = [...allApps]
        .sort((a, b) => {
            return new Date(b.created_at || 0) -
                new Date(a.created_at || 0);
        })
        .slice(0, 4);

    renderAppList(popular, popularList);
    renderAppList(latest, latestList);
}


function renderAllApps() {

    const container = $("#allApps");
    const empty = $("#appsEmpty");

    if (!container) return;

    if (!searchMode) {

        if (selectedCategory === "all") {
            visibleApps = [...allApps];
        } else {
            visibleApps = allApps.filter(app => {
                return String(app.category_id) ===
                    String(selectedCategory);
            });
        }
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

    renderAppList(container, visibleApps);
}


/* =====================================================
   LOAD APPLICATIONS
===================================================== */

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

        const data = await MagicAPI.getApps(null, 100);

        allApps = data.apps || [];
        visibleApps = [...allApps];

        selectedCategory = "all";
        searchMode = false;

        renderCategoryFilter();
        renderHomeApps();
        renderAllApps();

    } catch (error) {

        console.error("Apps API:", error);

        if (container) {

            container.innerHTML = `
                <div class="empty-state">

                    <div>!</div>

                    <h3>
                        ${escapeHTML(
                            MagicSettings.translate("error")
                        )}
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
                retry.addEventListener("click", loadApps);
            }
        }
    }
}


/* =====================================================
   SEARCH
===================================================== */

async function performSearch(query) {

    query = query.trim();

    if (!query) {

        searchRequestNumber++;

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

        console.error("Search API:", error);

        container.innerHTML = `
            <div class="empty-state">
                <div>!</div>

                <h3>
                    ${escapeHTML(
                        MagicSettings.translate("error")
                    )}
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

        form.addEventListener("submit", event => {
            event.preventDefault();

            performSearch(homeInput.value);
        });
    }

    if (appsInput) {

        appsInput.addEventListener("input", () => {

            clearTimeout(searchTimer);

            const query = appsInput.value;

            searchTimer = setTimeout(() => {
                performSearch(query);
            }, 400);
        });
    }
}


/* =====================================================
   ACCOUNT
===================================================== */

let accountRequestNumber = 0;

async function loadAccount() {

    const loggedOut = $("#loggedOut");
    const loggedIn = $("#loggedIn");

    if (!loggedOut || !loggedIn) return;

    const requestNumber = ++accountRequestNumber;
    const token = MagicAPI.getToken();

    if (!token) {

        loggedOut.classList.remove("hidden");
        loggedIn.classList.add("hidden");

        return;
    }

    try {

        const data = await MagicAPI.me();

        if (requestNumber !== accountRequestNumber) {
            return;
        }

        const user =
            data.user ||
            (data.data && data.data.user) ||
            data.data;

        if (!user) {
            throw new Error("User data not found");
        }

        const accountName = $("#accountName");
        const accountEmail = $("#accountEmail");
        const accountId = $("#accountId");
        const accountRole = $("#accountRole");
        const accountAvatar = $("#accountAvatar");

        const name = user.full_name || user.name || "کاربر";

        if (accountName) {
            accountName.textContent = name;
        }

        if (accountEmail) {
            accountEmail.textContent = user.email || "";
        }

        if (accountId) {
            accountId.textContent = user.id || "-";
        }

        if (accountRole) {
            accountRole.textContent = user.role || "User";
        }

        if (accountAvatar) {
            accountAvatar.textContent =
                name.charAt(0).toUpperCase();
        }

        loggedOut.classList.add("hidden");
        loggedIn.classList.remove("hidden");

    } catch (error) {

        if (requestNumber !== accountRequestNumber) {
            return;
        }

        console.error("Account error:", error);

        if (
            error.status === 401 ||
            error.status === 403
        ) {

            MagicAPI.removeToken();

            loggedIn.classList.add("hidden");
            loggedOut.classList.remove("hidden");
        }
    }
}


/* =====================================================
   LOGOUT
===================================================== */

function initializeLogout() {

    const button = $("#logoutButton");
    if (!button) return;

    button.addEventListener("click", async () => {

        if (button.disabled) return;

        button.disabled = true;

        try {
            await MagicAPI.logout();
        } catch (error) {
            console.error("Logout error:", error);
        }

        MagicAPI.removeToken();

        accountRequestNumber++;

        await loadAccount();

        showToast("با موفقیت از حساب خارج شدی.");

        button.disabled = false;
    });
}


/* =====================================================
   LANGUAGE CHANGE EVENT
===================================================== */

document.addEventListener("magic:languagechange", () => {

    renderCategoryFilter();
    renderHomeApps();
    renderAllApps();

});


/* =====================================================
   INITIALIZATION
===================================================== */

async function initialize() {

    initializeSplash();

    MagicSettings.initializeLanguage();
    MagicSettings.initializeTheme();

    initializeMobileMenu();
    initializeNavigation();

    initializeInstall();
    initializeSearch();

    initializeAppCardNavigation();
    initializeLogout();

    LottieIcons.init();

    loadAccount();

    await Promise.all([
        loadCategories(),
        loadApps()
    ]);

    renderHomeApps();
    renderAllApps();
}


/* =====================================================
   GLOBAL API
===================================================== */

window.MagicStore = {

    navigate,

    showToast,

    refreshApps: loadApps,

    refreshCategories: loadCategories,

    LottieIcons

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
