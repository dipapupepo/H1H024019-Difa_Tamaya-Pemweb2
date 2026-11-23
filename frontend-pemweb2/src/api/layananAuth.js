
import klien from "./klien";

// Login pengguna
export const login = async (email, password) => {
    const dataLogin =
        import.meta.env.VITE_API_BACKEND === "fiber"
            ? { email, kata_sandi: password }
            : { email, password };

    const hasil = await klien.post("/auth/login", dataLogin);
    return hasil.data;
};

// Mengambil profil pengguna
export const ambilProfil = async () => {
    const hasil = await klien.get("/auth/profil");

    return hasil.data;
};

// Logout pengguna
export const logout = async () => {
    const hasil = await klien.post("/auth/logout");

    sessionStorage.removeItem("token");

    return hasil.data;
};
