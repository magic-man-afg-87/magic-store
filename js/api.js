/* =====================================
   MAGIC STORE API
===================================== */

(function () {

    "use strict";

    const BASE_URL =
        "https://magic-store-api.magic-man-afg-87.workers.dev";

    const TOKEN_KEY = "magic-token";


    function getToken() {
        return localStorage.getItem(TOKEN_KEY);
    }


    function saveToken(token) {
        localStorage.setItem(TOKEN_KEY, token);
    }


    function removeToken() {
        localStorage.removeItem(TOKEN_KEY);
    }


    async function request(endpoint, options = {}) {

        const method = options.method || "GET";

        const headers = {
            "Accept": "application/json"
        };

        const token = getToken();

        if (token) {
            headers.Authorization = "Bearer " + token;
        }

        if (options.body) {
            headers["Content-Type"] = "application/json";
        }


        let response;

        try {

            response = await fetch(BASE_URL + endpoint, {
                method: method,
                headers: headers,
                body: options.body
                    ? JSON.stringify(options.body)
                    : undefined
            });

        } catch (error) {

            throw new Error(
                "ارتباط با سرور برقرار نشد. اتصال اینترنت و CORS را بررسی کن."
            );

        }


        let data;

        try {

            data = await response.json();

        } catch (error) {

            throw new Error(
                "پاسخ سرور معتبر نیست."
            );

        }


        if (!response.ok || data.success === false) {

            throw new Error(
                data.message ||
                data.error ||
                "خطا در ارتباط با سرور."
            );

        }

        return data;

    }


    /* =================================
       PUBLIC API
    ================================= */

    window.MagicAPI = {

        BASE_URL: BASE_URL,

        TOKEN_KEY: TOKEN_KEY,


        getToken: getToken,

        saveToken: saveToken,

        removeToken: removeToken,


        health: function () {

            return request("/api/health");

        },


        getCategories: function () {

            return request("/api/categories");

        },


        getApps: function (categoryId, limit) {

            let url = "/api/apps?limit=" + (limit || 100);

            if (
                categoryId &&
                categoryId !== "all"
            ) {

                url += "&category=" +
                    encodeURIComponent(categoryId);

            }

            return request(url);

        },


        searchApps: function (query) {

            return request(
                "/api/search?q=" +
                encodeURIComponent(query)
            );

        },


        getApp: function (slug) {

            return request(
                "/api/apps/" +
                encodeURIComponent(slug)
            );

        },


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


        me: function () {

            return request("/api/auth/me");

        },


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

        }

    };

})();
