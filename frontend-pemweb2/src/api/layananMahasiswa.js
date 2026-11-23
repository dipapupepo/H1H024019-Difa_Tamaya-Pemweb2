
import klien from "./klien";

// Mengambil seluruh data mahasiswa
export const ambilMahasiswa = async (parameter = {}) => {
    const hasil = await klien.get("/mahasiswa", {
        params: parameter,
    });

    const respons = hasil.data;
    const meta = respons.meta || {};

    return {
        ...respons,
        meta: {
            current_page:
                meta.current_page ?? meta.halaman ?? 1,

            per_page:
                meta.per_page ?? meta.per_halaman ?? 10,

            total:
                meta.total ?? 0,

            last_page:
                meta.last_page ?? meta.total_halaman ?? 1,
        },
    };
};

// Mengambil detail mahasiswa berdasarkan ID
export const ambilDetailMahasiswa = async (id) => {
    const hasil = await klien.get(`/mahasiswa/${id}`);

    return hasil.data;
};

// Menambahkan data mahasiswa
export const tambahMahasiswa = async (data) => {
    const dataKirim =
        import.meta.env.VITE_API_BACKEND === "fiber"
            ? {
                  ...data,
                  program_studi_id: Number(data.program_studi_id),
                  angkatan: Number(data.angkatan),
                  ipk: data.ipk === "" ? 0 : Number(data.ipk),
              }
            : data;

    const hasil = await klien.post("/mahasiswa", dataKirim);

    return hasil.data;
};

// Menghapus data mahasiswa
export const hapusMahasiswa = async (id) => {
    const hasil = await klien.delete(`/mahasiswa/${id}`);

    return hasil.data;
};
