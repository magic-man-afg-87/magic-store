(function () {

var translations = {

    en: {
        welcome: "Create Account",
        subtitle: "Join Magic Store and discover more.",
        nameLabel: "Full Name",
        emailLabel: "Email Address",
        passwordLabel: "Password",
        confirmLabel: "Confirm Password",
        termsText: "I agree to the",
        termsLink: "Terms & Privacy Policy",
        create: "Create Account",
        or: "OR",
        haveAccount: "Already have an account?",
        signIn: "Sign In",
        backHome: "← Back to Home",
        footer: "Your digital world starts here.",
        strength: "Password strength",
        weak: "Weak",
        medium: "Medium",
        strong: "Strong",
        namePlaceholder: "Your name",
        passwordPlaceholder: "Create a password",
        confirmPlaceholder: "Repeat your password",
        invalid: "Please complete all fields correctly.",
        shortPassword: "Password must contain at least 8 characters.",
        mismatch: "Passwords do not match.",
        termsError: "You must accept the terms.",
        backend: "Registration service is not connected yet."
    },

    fa: {
        welcome: "ساخت حساب کاربری",
        subtitle: "به مجیک استور بپیوند و بیشتر کشف کن.",
        nameLabel: "نام کامل",
        emailLabel: "آدرس ایمیل",
        passwordLabel: "رمز عبور",
        confirmLabel: "تکرار رمز عبور",
        termsText: "با موارد زیر موافقم:",
        termsLink: "قوانین و حریم خصوصی",
        create: "ساخت حساب",
        or: "یا",
        haveAccount: "قبلاً حساب کاربری داری؟",
        signIn: "وارد شو",
        backHome: "بازگشت به صفحه اصلی ←",
        footer: "دنیای دیجیتال تو از اینجا شروع می‌شود.",
        strength: "قدرت رمز عبور",
        weak: "ضعیف",
        medium: "متوسط",
        strong: "قوی",
        namePlaceholder: "نام خود را وارد کن",
        passwordPlaceholder: "یک رمز عبور بساز",
        confirmPlaceholder: "رمز عبور را تکرار کن",
        invalid: "لطفاً تمام فیلدها را درست تکمیل کن.",
        shortPassword: "رمز عبور باید حداقل ۸ کاراکتر باشد.",
        mismatch: "رمزهای عبور مطابقت ندارند.",
        termsError: "باید با قوانین موافقت کنی.",
        backend: "سرویس ثبت‌نام هنوز به سرور متصل نشده است."
    },

    ar: {
        welcome: "إنشاء حساب",
        subtitle: "انضم إلى Magic Store واكتشف المزيد.",
        nameLabel: "الاسم الكامل",
        emailLabel: "البريد الإلكتروني",
        passwordLabel: "كلمة المرور",
        confirmLabel: "تأكيد كلمة المرور",
        termsText: "أوافق على",
        termsLink: "الشروط وسياسة الخصوصية",
        create: "إنشاء حساب",
        or: "أو",
        haveAccount: "لديك حساب بالفعل؟",
        signIn: "تسجيل الدخول",
        backHome: "العودة إلى الرئيسية ←",
        footer: "عالمك الرقمي يبدأ من هنا.",
        strength: "قوة كلمة المرور",
        weak: "ضعيفة",
        medium: "متوسطة",
        strong: "قوية",
        namePlaceholder: "أدخل اسمك",
        passwordPlaceholder: "أنشئ كلمة مرور",
        confirmPlaceholder: "كرر كلمة المرور",
        invalid: "يرجى إكمال جميع الحقول بشكل صحيح.",
        shortPassword: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
        mismatch: "كلمتا المرور غير متطابقتين.",
        termsError: "يجب الموافقة على الشروط.",
        backend: "خدمة التسجيل غير متصلة بالخادم بعد."
    },

    de: {
        welcome: "Konto erstellen",
        subtitle: "Werde Teil von Magic Store und entdecke mehr.",
        nameLabel: "Vollständiger Name",
        emailLabel: "E-Mail-Adresse",
        passwordLabel: "Passwort",
        confirmLabel: "Passwort bestätigen",
        termsText: "Ich stimme den",
        termsLink: "Nutzungsbedingungen zu",
        create: "Konto erstellen",
        or: "ODER",
        haveAccount: "Du hast bereits ein Konto?",
        signIn: "Anmelden",
        backHome: "← Zurück zur Startseite",
        footer: "Deine digitale Welt beginnt hier.",
        strength: "Passwortstärke",
        weak: "Schwach",
        medium: "Mittel",
        strong: "Stark",
        namePlaceholder: "Dein Name",
        passwordPlaceholder: "Passwort erstellen",
        confirmPlaceholder: "Passwort wiederholen",
        invalid: "Bitte fülle alle Felder korrekt aus.",
        shortPassword: "Das Passwort muss mindestens 8 Zeichen enthalten.",
        mismatch: "Die Passwörter stimmen nicht überein.",
        termsError: "Du musst den Bedingungen zustimmen.",
        backend: "Der Registrierungsdienst ist noch nicht verbunden."
    }

};


var language = localStorage.getItem("magic-language") || "en";

if (!translations[language]) language = "en";


/* LANGUAGE */

function setLanguage(lang) {

    if (!translations[lang]) return;

    language = lang;

    localStorage.setItem("magic-language", lang);

    document.documentElement.lang = lang;

    document.documentElement.dir =
        (lang === "fa" || lang === "ar") ? "rtl" : "ltr";

    document.querySelectorAll("[data-reg]").forEach(function (element) {

        var key = element.getAttribute("data-reg");

        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }

    });

    document.getElementById("fullName").placeholder =
        translations[lang].namePlaceholder;

    document.getElementById("registerPassword").placeholder =
        translations[lang].passwordPlaceholder;

    document.getElementById("confirmPassword").placeholder =
        translations[lang].confirmPlaceholder;

    document.title =
        lang === "fa" ? "ثبت‌نام | مجیک استور" :
        lang === "ar" ? "إنشاء حساب | Magic Store" :
        lang === "de" ? "Registrieren | Magic Store" :
        "Create Account | Magic Store";

    updateStrength();

}


var languageToggle = document.getElementById("registerLanguageToggle");
var languageMenu = document.getElementById("registerLanguageMenu");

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


/* THEME */

var themeToggle = document.getElementById("registerThemeToggle");

function setTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("magic-theme", theme);

    var meta = document.querySelector('meta[name="theme-color"]');

    if (meta) {
        meta.content = theme === "dark" ? "#101817" : "#f5f6fa";
    }

}

setTheme(localStorage.getItem("magic-theme") || "light");

themeToggle.addEventListener("click", function () {

    var current =
        document.documentElement.getAttribute("data-theme");

    setTheme(current === "dark" ? "light" : "dark");

});


/* PASSWORD VISIBILITY */

document.querySelectorAll(".register-password-toggle").forEach(function (button) {

    button.addEventListener("click", function () {

        var input = document.getElementById(
            button.getAttribute("data-target")
        );

        input.type = input.type === "password" ? "text" : "password";

    });

});


/* PASSWORD STRENGTH */

var passwordInput = document.getElementById("registerPassword");
var strengthBar = document.getElementById("strengthBar");
var strengthText = document.getElementById("strengthText");

function updateStrength() {

    var password = passwordInput.value;
    var score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    strengthBar.style.width =
        score === 0 ? "0%" :
        score === 1 ? "25%" :
        score === 2 ? "50%" :
        score === 3 ? "75%" : "100%";

    var labels = translations[language];

    strengthText.textContent =
        password.length === 0 ? labels.strength :
        score <= 1 ? labels.weak :
        score <= 2 ? labels.medium : labels.strong;

}

passwordInput.addEventListener("input", updateStrength);


/* REGISTER FORM */

var form = document.getElementById("registerForm");
var message = document.getElementById("registerMessage");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    var name = document.getElementById("fullName").value.trim();
    var email = document.getElementById("registerEmail").value.trim();
    var password = passwordInput.value;
    var confirm = document.getElementById("confirmPassword").value;
    var terms = document.getElementById("acceptTerms").checked;

    var labels = translations[language];

    message.className = "register-message";

    if (!name || !email || !email.includes("@")) {

        showError(labels.invalid);
        return;

    }

    if (password.length < 8) {

        showError(labels.shortPassword);
        return;

    }

    if (password !== confirm) {

        showError(labels.mismatch);
        return;

    }

    if (!terms) {

        showError(labels.termsError);
        return;

    }

    showError(labels.backend);

});


function showError(text) {

    message.textContent = text;

    message.className = "register-message show error";

}


/* INITIALIZE */

setLanguage(language);

})();
