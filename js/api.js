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

        const headers = {
            "Content-Type": "application/json"
        };

        const token = getToken();

        if (token) {
            headers.Authorization = "Bearer " + token;
        }

        const response = await fetch(BASE_URL + endpoint, {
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

        if (!response.ok || data.success === false) {
            throw new Error(
                data.message || "خطا در ارتباط با سرور"
            );
        }

        return data;
    }


    window.MagicAPI = {

        BASE_URL: BASE_URL,

        getToken: getToken,

        saveToken: saveToken,

        removeToken: removeToken,


        health: function () {
            return request("/api/health");
        },


        getCategories: function () {
            return request("/api/categories");
        },


        getApps: function (categoryId = null, limit = 100) {

            let url = "/api/apps?limit=" + limit;

            if (categoryId && categoryId !== "all") {
                url += "&category=" + encodeURIComponent(categoryId);
            }

            return request(url);
        },


        searchApps: function (query) {

            return request(
                "/api/search?q=" + encodeURIComponent(query)
            );
        },


        getApp: function (slug) {

            return request(
                "/api/apps/" + encodeURIComponent(slug)
            );
        },


        register: function (fullName, email, password) {

            return request("/api/auth/register", {
                method: "POST",
                body: {
                    full_name: fullName,
                    email: email,
                    password: password
                }
            });
        },


        login: async function (email, password) {

            const data = await request("/api/auth/login", {
                method: "POST",
                body: {
                    email: email,
                    password: password
                }
            });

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

                await request("/api/auth/logout", {
                    method: "POST"
                });

            } finally {

                removeToken();

            }

        }

    };

})();
