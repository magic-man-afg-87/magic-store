/* =====================================
   MAGIC STORE API
   Version 2.0
===================================== */

(function () {

    "use strict";

    const BASE_URL =
        "https://magic-store-api.magic-man-afg-87.workers.dev";

    const TOKEN_KEY = "magic-token";


    /* =====================================
       TOKEN MANAGEMENT
    ===================================== */

    function getToken() {

        return localStorage.getItem(TOKEN_KEY);

    }


    function saveToken(token) {

        if (!token) return;

        localStorage.setItem(TOKEN_KEY, token);

    }


    function removeToken() {

        localStorage.removeItem(TOKEN_KEY);

    }


    function clearToken() {

        removeToken();

    }


    function isLoggedIn() {

        return !!getToken();

    }


    /* =====================================
       ERROR HANDLING
    ===================================== */

    function createError(message, status, data) {

        const error = new Error(
            message || "خطای ناشناخته"
        );

        error.status = status || 0;

        error.data = data || null;

        return error;

    }


    /* =====================================
       REQUEST SYSTEM
    ===================================== */

    async function request(endpoint, options) {

        options = options || {};

        const method = options.method || "GET";

        const headers = {

            "Accept": "application/json"

        };


        const token = getToken();

        if (token) {

            headers["Authorization"] =
                "Bearer " + token;

        }


        let body;

        if (
            options.body !== undefined &&
            options.body !== null
        ) {

            headers["Content-Type"] =
                "application/json";

            body = JSON.stringify(options.body);

        }


        if (options.headers) {

            Object.keys(options.headers).forEach(function (key) {

                headers[key] = options.headers[key];

            });

        }


        let response;

        try {

            response = await fetch(
                BASE_URL + endpoint,
                {
                    method: method,
                    headers: headers,
                    body: body,
                    signal: options.signal
                }
            );

        } catch (error) {

            throw createError(
                "ارتباط با سرور برقرار نشد. اینترنت را بررسی کن.",
                0
            );

        }


        let data = null;

        const responseText = await response.text();

        if (responseText) {

            try {

                data = JSON.parse(responseText);

            } catch (error) {

                throw createError(
                    "پاسخ سرور معتبر نیست.",
                    response.status
                );

            }

        }


        if (!response.ok) {

            throw createError(
                data && (
                    data.message ||
                    data.error
                ) || "خطا در ارتباط با سرور.",
                response.status,
                data
            );

        }


        if (data && data.success === false) {

            throw createError(
                data.message ||
                data.error ||
                "عملیات انجام نشد.",
                response.status,
                data
            );

        }


        return data;

    }


    /* =====================================
       AUTH TOKEN RESPONSE
    ===================================== */

    function handleAuthResponse(data) {

        if (!data) return;

        let token = data.token;

        if (
            !token &&
            data.data &&
            data.data.token
        ) {

            token = data.data.token;

        }

        if (token) {

            saveToken(token);

        }

    }


    /* =====================================
       AUTHENTICATION
    ===================================== */

    async function register(fullName, email, password) {

        /*
         * پشتیبانی از هر دو حالت:
         *
         * register(name, email, password)
         *
         * register({
         *   full_name: name,
         *   email: email,
         *   password: password
         * })
         */

        let userData;

        if (
            typeof fullName === "object" &&
            fullName !== null
        ) {

            userData = {

                full_name: fullName.full_name,
                email: fullName.email,
                password: fullName.password

            };

        } else {

            userData = {

                full_name: fullName,
                email: email,
                password: password

            };

        }


        const data = await request(
            "/api/auth/register",
            {
                method: "POST",
                body: userData
            }
        );


        handleAuthResponse(data);

        return data;

    }


    async function login(email, password) {

        /*
         * پشتیبانی از هر دو حالت:
         *
         * login(email, password)
         *
         * login({
         *   email: email,
         *   password: password
         * })
         */

        let userData;

        if (
            typeof email === "object" &&
            email !== null
        ) {

            userData = {

                email: email.email,
                password: email.password

            };

        } else {

            userData = {

                email: email,
                password: password

            };

        }


        const data = await request(
            "/api/auth/login",
            {
                method: "POST",
                body: userData
            }
        );


        handleAuthResponse(data);

        return data;

    }


    function getMe() {

        return request("/api/auth/me");

    }


    async function logout() {

        try {

            return await request(
                "/api/auth/logout",
                {
                    method: "POST"
                }
            );

        } finally {

            removeToken();

        }

    }


    /* =====================================
       CATEGORIES
    ===================================== */

    function getCategories() {

        return request("/api/categories");

    }


    /* =====================================
       APPLICATIONS
    ===================================== */

    function getApps(categoryId, limit) {

        let url =
            "/api/apps?limit=" +
            encodeURIComponent(limit || 100);


        if (
            categoryId &&
            categoryId !== "all"
        ) {

            url += "&category=" +
                encodeURIComponent(categoryId);

        }


        return request(url);

    }


    function searchApps(query) {

        return request(
            "/api/search?q=" +
            encodeURIComponent(query || "")
        );

    }


    function getApp(slug) {

        return request(
            "/api/apps/" +
            encodeURIComponent(slug)
        );

    }


    /* =====================================
       SERVER STATUS
    ===================================== */

    function health() {

        return request("/api/health");

    }


    /* =====================================
       PUBLIC API
    ===================================== */

    window.MagicAPI = {

        /* Configuration */

        BASE_URL: BASE_URL,

        TOKEN_KEY: TOKEN_KEY,


        /* Token */

        getToken: getToken,

        saveToken: saveToken,

        removeToken: removeToken,

        clearToken: clearToken,

        isLoggedIn: isLoggedIn,


        /* Authentication */

        register: register,

        login: login,

        me: getMe,

        getMe: getMe,

        logout: logout,


        /* Categories */

        getCategories: getCategories,


        /* Applications */

        getApps: getApps,

        searchApps: searchApps,

        getApp: getApp,


        /* Server */

        health: health,


        /* Generic request */

        request: request,


        /* Current user */

        getCurrentUser: getMe

    };

})();
