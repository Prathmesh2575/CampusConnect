
import axios from "axios";

const API = axios.create({

    baseURL: import.meta.env.VITE_API_URL,

    timeout: 30000

});

// Attach JWT token

API.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => Promise.reject(error)

);

// Handle expired or invalid sessions

API.interceptors.response.use(

    (response) => response,

    (error) => {

        const status = error.response?.status;

        const requestUrl = error.config?.url || "";

        const isAuthRequest =
            requestUrl.includes("/auth/login") ||
            requestUrl.includes("/auth/register");

        if (status === 401 && !isAuthRequest) {

            localStorage.removeItem("token");
            localStorage.removeItem("user");

            if (window.location.pathname !== "/login") {

                window.location.replace("/login");

            }
        }

        return Promise.reject(error);
    }

);

export default API;
