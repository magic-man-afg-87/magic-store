/* =================================
   MAGIC STORE API
================================= */

(function () {

    const BASE_URL =
        "https://magic-store-api.magic-man-afg-87.workers.dev";

    const TOKEN_KEY = "magic-store-token";


    /* ===============================
       TOKEN
    =============================== */

    function getToken() {

        return localStorage.getItem(TOKEN_KEY);

    }


    function saveToken(token) {

        if (token) {
            localStorage.setItem(TOKEN_KEY, token);
        }

    }


    function removeToken() {

        localStorage.removeItem(TOKEN_KEY);

    }


    /* ===============================
       REQUEST
    =============================== */

    async function request(path, options = {}) {

        const headers = {
            "Content-Type": "application/json"
        };

        const token = getToken();

        if (token) {
            headers.Authorization = "Bearer " + token;
        }

        const response = await fetch(BASE_URL + path, {

            method: options.method || "GET",

            headers: headers,

            body: options.body
                ? JSON.stringify(options.body)
                : undefined

        });

        let data;

        try {
            data = await response.json();
        } catch (error) {
            throw new Error("پاسخ سرور معتبر نیست.");
        }

        if (!response.ok) {

            throw new Error(
                data.message || "خطا در ارتباط با سرور"
            );

        }

        return data;

    }


    /* ===============================
       API METHODS
    =============================== */

    const API = {


        /* HEALTH */

        health: function () {

            return request("/api/health");

        },


        /* CATEGORIES */

        categories: function () {

            return request("/api/categories");

        },


        /* APPS */

        apps: function (limit = 100, categoryId = null) {

            let url = "/api/apps?limit=" + limit;

            if (categoryId) {

                url += "&category=" +
                    encodeURIComponent(categoryId);

            }

            return request(url);

        },


        /* SEARCH */

        search: function (query) {

            return request(
                "/api/search?q=" +
                encodeURIComponent(query)
            );

        },


        /* APP DETAILS */

        appDetails: function (slug) {

            return request(
                "/api/apps/" +
                encodeURIComponent(slug)
            );

        },


        /* REGISTER */

        register: async function (
            fullName,
            email,
            password
        ) {

            const data = await request(
                "/api/auth/register",
                {
                    method: "POST",

                    body: {
                        full_name: fullName,
                        email: email,
                        password: password
                    }
                }
            );

            if (data.token) {
                saveToken(data.token);
            }

            return data;

        },


        /* LOGIN */

        login: async function (email, password) {

            const data = await request(
                "/api/auth/login",
                {
                    method: "POST",

                    body: {
                        email: email,
                        password: password
                    }
                }
            );

            if (data.token) {
                saveToken(data.token);
            }

            return data;

        },


        /* CURRENT USER */

        me: function () {

            return request("/api/auth/me");

        },


        /* LOGOUT */

        logout: async function () {

            try {

                await request(
                    "/api/auth/logout",
                    {
                        method: "POST"
                    }
                );

            } finally {

                removeToken();

            }

        },


        /* TOKEN */

        getToken: getToken,

        removeToken: removeToken

    };


    window.MagicAPI = API;

})();
