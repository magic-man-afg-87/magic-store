/* =====================================
MAGIC STORE APPLICATION PAGE
Version 1.0
===================================== */

(function () {

"use strict";


/* =====================================
   ELEMENTS
===================================== */

var loading = document.getElementById("loading");
var errorBox = document.getElementById("error");
var errorMessage = document.getElementById("errorMessage");
var appContent = document.getElementById("appContent");

var language = localStorage.getItem("magic-language") || "en";

var theme = localStorage.getItem("magic-theme") || "light";


/* =====================================
   API CONFIGURATION
===================================== */

var API_BASE_URL =
    "https://magic-store-api.magic-man-afg-87.workers.dev";


/* =====================================
   TRANSLATIONS
===================================== */

var translations = {

    en: {
        back: "Back to Store",
        loading: "Loading application information...",
        notFound: "Application Not Found",
        retry: "Try Again",
        size: "Application Size",
        version: "Version",
        downloads: "Downloads",
        download: "Download Application",
        noDownload: "Download Link Unavailable",
        about: "About Application",
        information: "Application Information",
        footer: "Your digital world starts here.",
        developer: "Developer: ",
        unknown: "Unknown",
        application: "Application",
        noDescription: "No description available.",
        noInformation: "No additional information available.",
        package: "Package Name: ",
        shortDescription: "Short Description: ",
        sizeUnknown: "Unknown",
        error: "Unable to load application information.",
        invalidSlug: "Application identifier is missing.",
        notAvailable: "Application not found.",
        networkError: "Unable to connect to the server."
    },

    fa: {
        back: "بازگشت به فروشگاه",
        loading: "در حال دریافت اطلاعات برنامه...",
        notFound: "برنامه پیدا نشد!",
        retry: "تلاش مجدد",
        size: "حجم برنامه",
        version: "نسخه",
        downloads: "تعداد دانلود",
        download: "دانلود برنامه",
        noDownload: "لینک دانلود موجود نیست",
        about: "درباره برنامه",
        information: "اطلاعات برنامه",
        footer: "دنیای دیجیتال تو از اینجا شروع می‌شود.",
        developer: "سازنده: ",
        unknown: "نامشخص",
        application: "برنامه",
        noDescription: "توضیحاتی برای این برنامه ثبت نشده است.",
        noInformation: "اطلاعات بیشتری ثبت نشده است.",
        package: "شناسه برنامه: ",
        shortDescription: "توضیحات کوتاه: ",
        sizeUnknown: "نامشخص",
        error: "دریافت اطلاعات برنامه با مشکل مواجه شد.",
        invalidSlug: "شناسه برنامه مشخص نشده است.",
        notAvailable: "برنامه پیدا نشد.",
        networkError: "ارتباط با سرور برقرار نشد."
    },

    ar: {
        back: "العودة إلى المتجر",
        loading: "جارٍ تحميل معلومات التطبيق...",
        notFound: "التطبيق غير موجود!",
        retry: "إعادة المحاولة",
        size: "حجم التطبيق",
        version: "الإصدار",
        downloads: "عدد التنزيلات",
        download: "تحميل التطبيق",
        noDownload: "رابط التحميل غير متوفر",
        about: "حول التطبيق",
        information: "معلومات التطبيق",
        footer: "عالمك الرقمي يبدأ من هنا.",
        developer: "المطور: ",
        unknown: "غير معروف",
        application: "تطبيق",
        noDescription: "لا توجد معلومات وصفية لهذا التطبيق.",
        noInformation: "لا توجد معلومات إضافية.",
        package: "معرف التطبيق: ",
        shortDescription: "وصف مختصر: ",
        sizeUnknown: "غير معروف",
        error: "تعذر تحميل معلومات التطبيق.",
        invalidSlug: "معرف التطبيق غير محدد.",
        notAvailable: "التطبيق غير موجود.",
        networkError: "تعذر الاتصال بالخادم."
    },

    de: {
        back: "Zurück zum Store",
        loading: "Anwendungsinformationen werden geladen...",
        notFound: "Anwendung nicht gefunden!",
        retry: "Erneut versuchen",
        size: "App-Größe",
        version: "Version",
        downloads: "Downloads",
        download: "Anwendung herunterladen",
        noDownload: "Download-Link nicht verfügbar",
        about: "Über die Anwendung",
        information: "Anwendungsinformationen",
        footer: "Deine digitale Welt beginnt hier.",
        developer: "Entwickler: ",
        unknown: "Unbekannt",
        application: "Anwendung",
        noDescription: "Keine Beschreibung verfügbar.",
        noInformation: "Keine weiteren Informationen verfügbar.",
        package: "Paketname: ",
        shortDescription: "Kurzbeschreibung: ",
        sizeUnknown: "Unbekannt",
        error: "Anwendungsinformationen konnten nicht geladen werden.",
        invalidSlug: "Die Anwendungskennung fehlt.",
        notAvailable: "Anwendung nicht gefunden.",
        networkError: "Verbindung zum Server nicht möglich."
    }

};


if (!translations[language]) {
    language = "en";
}


function t(key) {
    return translations[language][key] || key;
}


/* =====================================
   LANGUAGE
===================================== */

function setLanguage(lang) {

    if (!translations[lang]) return;

    language = lang;

    localStorage.setItem("magic-language", lang);

    document.documentElement.lang = lang;

    document.documentElement.dir =
        (lang === "fa" || lang === "ar") ? "rtl" : "ltr";


    document.querySelectorAll("[data-app]").forEach(function (element) {

        var key = element.getAttribute("data-app");

        if (translations[lang][key]) {
            element.textContent = t(key);
        }

    });


    if (document.getElementById("appContent").style.display === "block") {

        var appName = document.getElementById("appName");

        if (appName && appName.textContent) {
            document.title = appName.textContent + " | Magic Store";
        }

    } else {

        document.title = t("notFound") + " | Magic Store";

    }


    updateDownloadText();

    updateErrorText();

}


var languageToggle =
    document.getElementById("appLanguageToggle");

var languageMenu =
    document.getElementById("appLanguageMenu");


if (languageToggle && languageMenu) {

    languageToggle.addEventListener("click", function () {

        languageMenu.classList.toggle("show");

    });


    document.querySelectorAll("[data-lang]").forEach(function (button) {

        button.addEventListener("click", function () {

            setLanguage(this.getAttribute("data-lang"));

            languageMenu.classList.remove("show");

        });

    });


    document.addEventListener("click", function (event) {

        if (
            !languageToggle.contains(event.target) &&
            !languageMenu.contains(event.target)
        ) {

            languageMenu.classList.remove("show");

        }

    });

}


/* =====================================
   THEME
===================================== */

function setTheme(value) {

    if (value !== "light" && value !== "dark") {
        value = "light";
    }

    theme = value;

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    localStorage.setItem("magic-theme", theme);


    var meta = document.querySelector(
        'meta[name="theme-color"]'
    );

    if (meta) {

        meta.content =
            theme === "dark" ? "#101817" : "#f5f6fa";

    }

}


setTheme(theme);


var themeToggle =
    document.getElementById("appThemeToggle");


if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        setTheme(
            theme === "dark" ? "light" : "dark"
        );

    });

}


/* =====================================
   CROSS PAGE SYNC
===================================== */

window.addEventListener("storage", function (event) {

    if (event.key === "magic-language" && event.newValue) {

        setLanguage(event.newValue);

    }

    if (event.key === "magic-theme" && event.newValue) {

        setTheme(event.newValue);

    }

});


/* =====================================
   HELPERS
===================================== */

function setText(id, value) {

    var element = document.getElementById(id);

    if (element) {
        element.textContent = value || "-";
    }

}


function formatSize(size) {

    if (size === null || size === undefined || size === "") {
        return t("sizeUnknown");
    }

    return size + " MB";

}


function formatNumber(number) {

    return Number(number || 0).toLocaleString(language);

}


function validDownloadURL(url) {

    if (!url) return null;

    try {

        var parsed = new URL(url);

        if (
            parsed.protocol !== "https:" &&
            parsed.protocol !== "http:"
        ) {
            return null;
        }

        return parsed.href;

    } catch (error) {

        return null;

    }

}


function getAppSlug() {

    var params = new URLSearchParams(
        window.location.search
    );

    return params.get("slug");

}


/* =====================================
   DOWNLOAD BUTTON
===================================== */

var currentApp = null;


function updateDownloadText() {

    var button = document.getElementById("downloadButton");

    if (!button) return;

    if (
        currentApp &&
        validDownloadURL(currentApp.download_url)
    ) {

        button.textContent = t("download");

    } else {

        button.textContent = t("noDownload");

    }

}


/* =====================================
   ERROR
===================================== */

function showError(message) {

    loading.style.display = "none";

    appContent.style.display = "none";

    errorBox.style.display = "block";

    errorMessage.textContent = message;

}


function updateErrorText() {

    if (errorBox.style.display === "block") {

        if (!getAppSlug()) {

            errorMessage.textContent = t("invalidSlug");

        } else {

            errorMessage.textContent = t("notAvailable");

        }

    }

}


/* =====================================
   RENDER APPLICATION
===================================== */

function renderApp(app) {

    currentApp = app;

    setText("appName", app.name);

    setText(
        "developer",
        t("developer") + (app.developer_name || t("unknown"))
    );

    setText(
        "category",
        app.category_name || t("application")
    );

    setText(
        "appSize",
        formatSize(app.size_mb)
    );

    setText(
        "appVersion",
        app.version || t("unknown")
    );

    setText(
        "appDownloads",
        formatNumber(app.downloads_count)
    );


    /* ICON */

    var icon = document.getElementById("appIcon");

    icon.onerror = function () {

        this.onerror = null;

        this.src =
            "data:image/svg+xml," +
            encodeURIComponent(
                '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="100%" height="100%" rx="20" fill="#64748b"/><text x="50%" y="55%" text-anchor="middle" fill="white" font-size="35">M</text></svg>'
            );

    };

    icon.src = app.icon_url || "";


    /* DESCRIPTION */

    setText(
        "appDescription",
        app.description ||
        app.short_description ||
        t("noDescription")
    );


    /* INFORMATION */

    var info = [];

    if (app.package_name) {

        info.push(
            t("package") + app.package_name
        );

    }

    if (app.short_description) {

        info.push(
            t("shortDescription") + app.short_description
        );

    }

    setText(
        "appInfo",
        info.length ? info.join("\n\n") : t("noInformation")
    );


    /* DOWNLOAD */

    var downloadButton =
        document.getElementById("downloadButton");

    var downloadURL =
        validDownloadURL(app.download_url);


    if (downloadURL) {

        downloadButton.href = downloadURL;

        downloadButton.classList.remove("disabled");

    } else {

        downloadButton.removeAttribute("href");

        downloadButton.classList.add("disabled");

    }

    updateDownloadText();


    /* PAGE TITLE */

    document.title =
        app.name + " | Magic Store";


    loading.style.display = "none";

    errorBox.style.display = "none";

    appContent.style.display = "block";

}


/* =====================================
   LOAD APPLICATION
===================================== */

async function loadApp() {

    loading.style.display = "block";

    errorBox.style.display = "none";

    appContent.style.display = "none";


    var slug = getAppSlug();


    if (!slug) {

        showError(t("invalidSlug"));

        return;

    }


    try {

        var url =
            API_BASE_URL +
            "/api/apps/" +
            encodeURIComponent(slug);


        var response = await fetch(url, {
            method: "GET"
        });


        var data = await response.json();


        if (!response.ok || !data.success || !data.app) {

            throw new Error(
                data.message || t("notAvailable")
            );

        }


        renderApp(data.app);


    } catch (error) {

        console.error("Application Loading Error:", error);

        showError(
            error.message || t("networkError")
        );

    }

}


/* =====================================
   RETRY
===================================== */

var retryButton =
    document.getElementById("retryButton");


if (retryButton) {

    retryButton.addEventListener("click", function () {

        loadApp();

    });

}


/* =====================================
   INITIALIZE
===================================== */

setLanguage(language);

setTheme(theme);

loadApp();

})();
