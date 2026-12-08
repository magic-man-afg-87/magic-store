/* =====================================
   MAGIC STORE AUTH
   Version 2.1
===================================== */

(function () {

    "use strict";

    var isRegister = !!document.getElementById("registerForm");

    var language = localStorage.getItem("magic-language") || "en";

    var translations = {

        en: {
            welcome: "Welcome",
            subtitle: "Your digital world starts here.",
            nameLabel: "Full Name",
            emailLabel: "Email Address",
            passwordLabel: "Password",
            confirmLabel: "Confirm Password",
            termsText: "I agree to the",
            termsLink: "Terms & Privacy Policy",
            create: "Create Account",
            signIn: "Sign In",
            haveAccount: "Already have an account?",
            noAccount: "Don't have an account?",
            createAccount: "Create Account",
            backHome: "Back to Home",
            remember: "Remember me",
            forgot: "Forgot password?",
            strength: "Password strength",
            weak: "Weak",
            medium: "Medium",
            strong: "Strong",
            or: "OR",
            footer: "Your digital world starts here.",
            invalid: "Please check your information.",
            shortPassword: "Password must contain at least 8 characters.",
            mismatch: "Passwords do not match.",
            termsError: "Please accept the terms.",
            successRegister: "Account created successfully.",
            successLogin: "Login successful.",
            serverError: "Something went wrong. Please try again.",
            alreadyLogged: "You are already logged in.",
            forgotUnavailable: "Password recovery is not available yet.",
            namePlaceholder: "Your name",
            emailPlaceholder: "name@example.com",
            passwordPlaceholder: "Enter your password",
            confirmPlaceholder: "Repeat your password"
        },

        fa: {
            welcome: "خوش آمدی",
            subtitle: "دنیای دیجیتال تو از اینجا شروع می‌شود.",
            nameLabel: "نام کامل",
            emailLabel: "آدرس ایمیل",
            passwordLabel: "رمز عبور",
            confirmLabel: "تکرار رمز عبور",
            termsText: "با موارد زیر موافقم:",
            termsLink: "قوانین و حریم خصوصی",
            create: "ساخت حساب",
            signIn: "ورود به حساب",
            haveAccount: "قبلاً حساب داری؟",
            noAccount: "هنوز حساب کاربری نداری؟",
            createAccount: "ساخت حساب",
            backHome: "بازگشت به صفحه اصلی",
            remember: "مرا به خاطر بسپار",
            forgot: "رمز عبور را فراموش کردی؟",
            strength: "قدرت رمز عبور",
            weak: "ضعیف",
            medium: "متوسط",
            strong: "قوی",
            or: "یا",
            footer: "دنیای دیجیتال تو از اینجا شروع می‌شود.",
            invalid: "لطفاً اطلاعات را بررسی کن.",
            shortPassword: "رمز عبور باید حداقل ۸ کاراکتر باشد.",
            mismatch: "رمزهای عبور مطابقت ندارند.",
            termsError: "لطفاً قوانین را بپذیر.",
            successRegister: "حساب کاربری با موفقیت ساخته شد.",
            successLogin: "با موفقیت وارد شدی.",
            serverError: "مشکلی رخ داد. دوباره تلاش کن.",
            alreadyLogged: "تو قبلاً وارد حساب شده‌ای.",
            forgotUnavailable: "بازیابی رمز عبور هنوز فعال نشده است.",
            namePlaceholder: "نام خود را وارد کن",
            emailPlaceholder: "name@example.com",
            passwordPlaceholder: "رمز عبور خود را وارد کن",
            confirmPlaceholder: "رمز عبور را تکرار کن"
        },

        ar: {
            welcome: "مرحباً بك",
            subtitle: "عالمك الرقمي يبدأ من هنا.",
            nameLabel: "الاسم الكامل",
            emailLabel: "البريد الإلكتروني",
            passwordLabel: "كلمة المرور",
            confirmLabel: "تأكيد كلمة المرور",
            termsText: "أوافق على",
            termsLink: "الشروط والخصوصية",
            create: "إنشاء حساب",
            signIn: "تسجيل الدخول",
            haveAccount: "لديك حساب بالفعل؟",
            noAccount: "ليس لديك حساب؟",
            createAccount: "إنشاء حساب",
            backHome: "العودة إلى الرئيسية",
            remember: "تذكرني",
            forgot: "نسيت كلمة المرور؟",
            strength: "قوة كلمة المرور",
            weak: "ضعيفة",
            medium: "متوسطة",
            strong: "قوية",
            or: "أو",
            footer: "عالمك الرقمي يبدأ من هنا.",
            invalid: "يرجى التحقق من المعلومات.",
            shortPassword: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
            mismatch: "كلمتا المرور غير متطابقتين.",
            termsError: "يرجى الموافقة على الشروط.",
            successRegister: "تم إنشاء الحساب بنجاح.",
            successLogin: "تم تسجيل الدخول بنجاح.",
            serverError: "حدث خطأ. حاول مرة أخرى.",
            alreadyLogged: "أنت مسجل الدخول بالفعل.",
            forgotUnavailable: "استعادة كلمة المرور غير متاحة حالياً.",
            namePlaceholder: "أدخل اسمك",
            emailPlaceholder: "name@example.com",
            passwordPlaceholder: "أدخل كلمة المرور",
            confirmPlaceholder: "كرر كلمة المرور"
        },

        de: {
            welcome: "Willkommen",
            subtitle: "Deine digitale Welt beginnt hier.",
            nameLabel: "Vollständiger Name",
            emailLabel: "E-Mail-Adresse",
            passwordLabel: "Passwort",
            confirmLabel: "Passwort bestätigen",
            termsText: "Ich stimme den",
            termsLink: "Nutzungsbedingungen zu",
            create: "Konto erstellen",
            signIn: "Anmelden",
            haveAccount: "Du hast bereits ein Konto?",
            noAccount: "Du hast noch kein Konto?",
            createAccount: "Konto erstellen",
            backHome: "Zurück zur Startseite",
            remember: "Angemeldet bleiben",
            forgot: "Passwort vergessen?",
            strength: "Passwortstärke",
            weak: "Schwach",
            medium: "Mittel",
            strong: "Stark",
            or: "ODER",
            footer: "Deine digitale Welt beginnt hier.",
            invalid: "Bitte überprüfe deine Angaben.",
            shortPassword: "Das Passwort muss mindestens 8 Zeichen enthalten.",
            mismatch: "Die Passwörter stimmen nicht überein.",
            termsError: "Bitte stimme den Bedingungen zu.",
            successRegister: "Konto erfolgreich erstellt.",
            successLogin: "Erfolgreich angemeldet.",
            serverError: "Ein Fehler ist aufgetreten.",
            alreadyLogged: "Du bist bereits angemeldet.",
            forgotUnavailable: "Die Passwortwiederherstellung ist noch nicht verfügbar.",
            namePlaceholder: "Dein Name",
            emailPlaceholder: "name@example.com",
            passwordPlaceholder: "Passwort eingeben",
            confirmPlaceholder: "Passwort wiederholen"
        }

    };


    if (!translations[language]) {
        language = "en";
    }


    var t = function (key) {
        return translations[language][key] || key;
    };


    /* =====================================
       MESSAGE
    ===================================== */

    function showMessage(element, message, type) {

        if (!element) return;

        element.textContent = message;

        element.className =
            (isRegister ? "register-message" : "login-message") +
            " show " + type;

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

        var selector = isRegister ? "[data-reg]" : "[data-auth]";

        document.querySelectorAll(selector).forEach(function (el) {

            var key = el.getAttribute(
                isRegister ? "data-reg" : "data-auth"
            );

            if (translations[lang][key]) {
                el.textContent = t(key);
            }

        });


        function placeholder(id, key) {

            var el = document.getElementById(id);

            if (el) {
                el.placeholder = t(key);
            }

        }


        if (isRegister) {

            placeholder("fullName", "namePlaceholder");
            placeholder("registerEmail", "emailPlaceholder");
            placeholder("registerPassword", "passwordPlaceholder");
            placeholder("confirmPassword", "confirmPlaceholder");

        } else {

            placeholder("email", "emailPlaceholder");
            placeholder("password", "passwordPlaceholder");

        }


        document.title = isRegister
            ? t("create") + " | Magic Store"
            : t("signIn") + " | Magic Store";


        updateStrength();

    }


    var languageToggle = document.getElementById(
        isRegister
            ? "registerLanguageToggle"
            : "authLanguageToggle"
    );

    var languageMenu = document.getElementById(
        isRegister
            ? "registerLanguageMenu"
            : "authLanguageMenu"
    );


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

    var themeToggle = document.getElementById(
        isRegister
            ? "registerThemeToggle"
            : "authThemeToggle"
    );


    function setTheme(theme) {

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


    setTheme(
        localStorage.getItem("magic-theme") || "light"
    );


    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            var current =
                document.documentElement.getAttribute("data-theme");

            setTheme(
                current === "dark" ? "light" : "dark"
            );

        });

    }


    /* =====================================
       PASSWORD VISIBILITY
    ===================================== */

    document.querySelectorAll(
        ".register-password-toggle, #togglePassword"
    ).forEach(function (button) {

        button.addEventListener("click", function () {

            var target =
                button.getAttribute("data-target") || "password";

            var input = document.getElementById(target);

            if (input) {

                input.type =
                    input.type === "password" ? "text" : "password";

            }

        });

    });


    /* =====================================
       PASSWORD STRENGTH
    ===================================== */

    var passwordInput = document.getElementById(
        "registerPassword"
    );

    var strengthBar = document.getElementById("strengthBar");

    var strengthText = document.getElementById("strengthText");


    function updateStrength() {

        if (!passwordInput || !strengthBar || !strengthText) {
            return;
        }

        var password = passwordInput.value;

        var score = 0;

        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;


        strengthBar.style.width =
            ["0%", "25%", "50%", "75%", "100%"][score];


        strengthText.textContent =
            password.length === 0
                ? t("strength")
                : score <= 1
                    ? t("weak")
                    : score <= 2
                        ? t("medium")
                        : t("strong");

    }


    if (passwordInput) {

        passwordInput.addEventListener(
            "input",
            updateStrength
        );

    }


    /* =====================================
       SESSION CHECK
    ===================================== */

    async function checkSession() {

        var token = window.MagicAPI.getToken();

        // توکنی وجود ندارد؛ کاربر می‌تواند وارد شود
        if (!token) return;


        try {

            // بررسی اعتبار نشست در سرور
            await window.MagicAPI.getMe();

            // نشست معتبر است؛ ورود دوباره لازم نیست
            window.location.replace("index.html");


        } catch (error) {

            console.error("Session check:", error);


            // فقط نشست نامعتبر پاک شود
            if (
                error.status === 401 ||
                error.status === 403
            ) {

                window.MagicAPI.removeToken();

            }

            // خطای اینترنت یا سرور توکن را پاک نمی‌کند

        }

    }


    checkSession();


    /* =====================================
       REGISTER
    ===================================== */

    if (isRegister) {

        var form = document.getElementById("registerForm");

        var message = document.getElementById("registerMessage");


        form.addEventListener("submit", async function (event) {

            event.preventDefault();


            var name =
                document.getElementById("fullName").value.trim();

            var email =
                document.getElementById("registerEmail").value.trim();

            var password = passwordInput.value;

            var confirm =
                document.getElementById("confirmPassword").value;

            var terms =
                document.getElementById("acceptTerms").checked;


            if (!name || !email || !email.includes("@")) {

                showMessage(message, t("invalid"), "error");

                return;

            }


            if (password.length < 8) {

                showMessage(message, t("shortPassword"), "error");

                return;

            }


            if (password !== confirm) {

                showMessage(message, t("mismatch"), "error");

                return;

            }


            if (!terms) {

                showMessage(message, t("termsError"), "error");

                return;

            }


            var button = form.querySelector(
                'button[type="submit"]'
            );

            button.disabled = true;


            try {

                await window.MagicAPI.register({

                    full_name: name,
                    email: email,
                    password: password

                });


                showMessage(
                    message,
                    t("successRegister"),
                    "success"
                );


                if (!window.MagicAPI.getToken()) {

                    setTimeout(function () {

                        window.location.href = "login.html";

                    }, 1200);

                    return;

                }


                setTimeout(function () {

                    window.location.replace("index.html");

                }, 900);


            } catch (error) {

                showMessage(
                    message,
                    error.message || t("serverError"),
                    "error"
                );

            } finally {

                button.disabled = false;

            }

        });

    }


    /* =====================================
       LOGIN
    ===================================== */

    if (!isRegister) {

        var form = document.getElementById("loginForm");

        var message = document.getElementById("loginMessage");


        form.addEventListener("submit", async function (event) {

            event.preventDefault();


            var email =
                document.getElementById("email").value.trim();

            var password =
                document.getElementById("password").value;


            if (!email || !email.includes("@") || !password) {

                showMessage(message, t("invalid"), "error");

                return;

            }


            var button = form.querySelector(
                'button[type="submit"]'
            );

            button.disabled = true;


            try {

                await window.MagicAPI.login({

                    email: email,
                    password: password

                });


                showMessage(
                    message,
                    t("successLogin"),
                    "success"
                );


                setTimeout(function () {

                    window.location.replace("index.html");

                }, 700);


            } catch (error) {

                showMessage(
                    message,
                    error.message || t("serverError"),
                    "error"
                );

            } finally {

                button.disabled = false;

            }

        });


        /* =====================================
           FORGOT PASSWORD
        ===================================== */

        var forgot = document.querySelector(".forgot-link");


        if (forgot) {

            forgot.addEventListener("click", function (event) {

                event.preventDefault();

                showMessage(
                    message,
                    t("forgotUnavailable"),
                    "error"
                );

            });

        }

    }


    /* =====================================
       INITIALIZE
    ===================================== */

    setLanguage(language);

})();
