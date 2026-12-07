/* =========================
   MAGIC STORE AUTH
========================= */

(function () {

    var translations = {

        en: {
            welcome: "Welcome Back",
            subtitle: "Sign in to continue to Magic Store.",
            emailLabel: "Email Address",
            passwordLabel: "Password",
            forgot: "Forgot password?",
            remember: "Remember me",
            signIn: "Sign In",
            or: "OR",
            noAccount: "Don't have an account?",
            createAccount: "Create Account",
            backHome: "← Back to Home",
            footerText: "Your digital world starts here.",
            emailPlaceholder: "name@example.com",
            passwordPlaceholder: "Enter your password",
            invalid: "Please enter a valid email and password.",
            backend: "The login service is not connected yet. Please try again later."
        },

        fa: {
            welcome: "خوش برگشتی",
            subtitle: "برای ادامه وارد حساب مجیک استور شو.",
            emailLabel: "آدرس ایمیل",
            passwordLabel: "رمز عبور",
            forgot: "رمز عبور را فراموش کردی؟",
            remember: "مرا به خاطر بسپار",
            signIn: "ورود به حساب",
            or: "یا",
            noAccount: "هنوز حساب کاربری نداری؟",
            createAccount: "ساخت حساب",
            backHome: "بازگشت به صفحه اصلی ←",
            footerText: "دنیای دیجیتال تو از اینجا شروع می‌شود.",
            emailPlaceholder: "name@example.com",
            passwordPlaceholder: "رمز عبور خود را وارد کن",
            invalid: "لطفاً ایمیل و رمز عبور معتبر وارد کن.",
            backend: "سرویس ورود هنوز به سرور متصل نشده است."
        },

        ar: {
            welcome: "مرحباً بعودتك",
            subtitle: "سجّل الدخول للمتابعة إلى Magic Store.",
            emailLabel: "البريد الإلكتروني",
            passwordLabel: "كلمة المرور",
            forgot: "نسيت كلمة المرور؟",
            remember: "تذكرني",
            signIn: "تسجيل الدخول",
            or: "أو",
            noAccount: "ليس لديك حساب؟",
            createAccount: "إنشاء حساب",
            backHome: "العودة إلى الرئيسية ←",
            footerText: "عالمك الرقمي يبدأ من هنا.",
            emailPlaceholder: "name@example.com",
            passwordPlaceholder: "أدخل كلمة المرور",
            invalid: "يرجى إدخال بريد إلكتروني وكلمة مرور صالحين.",
            backend: "خدمة تسجيل الدخول غير متصلة بالخادم بعد."
        },

        de: {
            welcome: "Willkommen zurück",
            subtitle: "Melde dich an, um Magic Store zu nutzen.",
            emailLabel: "E-Mail-Adresse",
            passwordLabel: "Passwort",
            forgot: "Passwort vergessen?",
            remember: "Angemeldet bleiben",
            signIn: "Anmelden",
            or: "ODER",
            noAccount: "Du hast noch kein Konto?",
            createAccount: "Konto erstellen",
            backHome: "← Zurück zur Startseite",
            footerText: "Deine digitale Welt beginnt hier.",
            emailPlaceholder: "name@example.com",
            passwordPlaceholder: "Passwort eingeben",
            invalid: "Bitte gib eine gültige E-Mail-Adresse und ein Passwort ein.",
            backend: "Der Anmeldedienst ist noch nicht mit dem Server verbunden."
        }

    };


    var language = localStorage.getItem("magic-language") || "en";

    if (!translations[language]) {
        language = "en";
    }


    /* =========================
       LANGUAGE
    ========================= */

    function setLanguage(lang) {

        if (!translations[lang]) return;

        language = lang;

        localStorage.setItem("magic-language", lang);

        document.documentElement.lang = lang;

        document.documentElement.dir =
            (lang === "fa" || lang === "ar") ? "rtl" : "ltr";

        document.querySelectorAll("[data-auth]").forEach(function (element) {

            var key = element.getAttribute("data-auth");

            if (translations[lang][key]) {
                element.textContent = translations[lang][key];
            }

        });


        var email = document.getElementById("email");
        var password = document.getElementById("password");

        email.placeholder = translations[lang].emailPlaceholder;
        password.placeholder = translations[lang].passwordPlaceholder;

        document.title =
            (lang === "fa" ? "ورود | مجیک استور" :
            lang === "ar" ? "تسجيل الدخول | Magic Store" :
            lang === "de" ? "Anmelden | Magic Store" :
            "Sign In | Magic Store");

    }


    var languageToggle = document.getElementById("authLanguageToggle");
    var languageMenu = document.getElementById("authLanguageMenu");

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


    /* =========================
       THEME
    ========================= */

    var themeToggle = document.getElementById("authThemeToggle");

    function setTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        localStorage.setItem("magic-theme", theme);

        var meta = document.querySelector('meta[name="theme-color"]');

        if (meta) {
            meta.setAttribute(
                "content",
                theme === "dark" ? "#101817" : "#f5f6fa"
            );
        }

    }


    var savedTheme = localStorage.getItem("magic-theme") || "light";

    setTheme(savedTheme);


    themeToggle.addEventListener("click", function () {

        var current =
            document.documentElement.getAttribute("data-theme");

        setTheme(current === "dark" ? "light" : "dark");

    });


    /* =========================
       PASSWORD VISIBILITY
    ========================= */

    var passwordInput = document.getElementById("password");
    var togglePassword = document.getElementById("togglePassword");

    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";

        } else {

            passwordInput.type = "password";

        }

    });


    /* =========================
       LOGIN FORM
    ========================= */

    var loginForm = document.getElementById("loginForm");
    var message = document.getElementById("loginMessage");

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var email = document.getElementById("email").value.trim();
        var password = passwordInput.value;

        message.className = "login-message";

        if (!email || !password || !email.includes("@")) {

            message.textContent = translations[language].invalid;

            message.classList.add("show", "error");

            return;

        }


        message.textContent = translations[language].backend;

        message.classList.add("show", "error");

    });


    /* =========================
       INITIALIZE
    ========================= */

    setLanguage(language);

})();
