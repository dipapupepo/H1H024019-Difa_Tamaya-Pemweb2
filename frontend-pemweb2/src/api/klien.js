
import axios from "axios";

// Pilihan backend: laravel atau fiber
const backend = import.meta.env.VITE_API_BACKEND || "laravel";

// Menentukan alamat API berdasarkan pilihan backend
const baseURL =
    backend === "fiber"
        ? import.meta.env.VITE_API_FIBER
        : import.meta.env.VITE_API_LARAVEL;

const klien = axios.create({
    baseURL,
    headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...(backend === "fiber" ? { "X-Api-Key": "kuliah123" } : {}),
},
    timeout: 10000,
});

// Interceptor request
klien.interceptors.request.use(
    (konfigurasi) => {
        const token = sessionStorage.getItem("token");

        if (token) {
            konfigurasi.headers.Authorization = `Bearer ${token}`;
        }

        return konfigurasi;
    },
    (galat) => Promise.reject(galat)
);

// Interceptor response
klien.interceptors.response.use(
    (respons) => respons,
    (galat) => {
        if (galat.response?.status === 401) {
            sessionStorage.removeItem("token");

            if (window.location.pathname !== "/login") {
                window.location.href = "/login";
            }
        }

        return Promise.reject(galat);
    }
);

export default klien;
