
import { useEffect, useState } from "react";
import {
    ambilMahasiswa,
    tambahMahasiswa,
    hapusMahasiswa,
} from "../api/layananMahasiswa";

function DaftarMahasiswa() {
    const [mahasiswa, setMahasiswa] = useState([]);
    const [memuat, setMemuat] = useState(true);
    const [galat, setGalat] = useState("");
    const [cari, setCari] = useState("");
    const [halaman, setHalaman] = useState(1);
    const [meta, setMeta] = useState(null);

    const [form, setForm] = useState({
        program_studi_id: 1,
        nim: "",
        nama: "",
        email: "",
        angkatan: "",
        ipk: "",
    });

    const [pesan, setPesan] = useState("");
    const [validasi, setValidasi] = useState({});
    const [menyimpan, setMenyimpan] = useState(false);

    const muatMahasiswa = async () => {
        setMemuat(true);
        setGalat("");

        try {
            const hasil = await ambilMahasiswa({
                page: halaman,
                cari: cari,
                per_halaman: 10,
            });

            setMahasiswa(hasil.data || []);
            setMeta(hasil.meta || null);
        } catch (error) {
            setGalat(
                error.response?.data?.pesan ||
                error.response?.data?.message ||
                "Gagal mengambil data mahasiswa."
            );
        } finally {
            setMemuat(false);
        }
    };

    useEffect(() => {
        muatMahasiswa();
    }, [halaman, cari]);

    const ubahForm = (e) => {
        const { name, value } = e.target;

        setForm((sebelumnya) => ({
            ...sebelumnya,
            [name]: value,
        }));
    };

    const simpanMahasiswa = async (e) => {
        e.preventDefault();

        setPesan("");
        setValidasi({});
        setGalat("");
        setMenyimpan(true);

        try {
            const hasil = await tambahMahasiswa(form);

            setPesan(
                hasil.pesan || "Mahasiswa berhasil ditambahkan."
            );

            setForm({
                program_studi_id: 1,
                nim: "",
                nama: "",
                email: "",
                angkatan: "",
                ipk: "",
            });

            setHalaman(1);
            await muatMahasiswa();
        } catch (error) {
            if (error.response?.status === 422) {
                setValidasi(error.response.data.errors || {});
                setGalat(
                    error.response.data.pesan ||
                    error.response.data.message ||
                    "Periksa kembali data yang dimasukkan."
                );
            } else {
                setGalat(
                    error.response?.data?.pesan ||
                    error.response?.data?.message ||
                    "Gagal menambahkan mahasiswa."
                );
            }
        } finally {
            setMenyimpan(false);
        }
    };

    const hapusDataMahasiswa = async (id, nama) => {
        const konfirmasi = window.confirm(
            `Apakah kamu yakin ingin menghapus mahasiswa ${nama}?`
        );

        if (!konfirmasi) return;

        setPesan("");
        setGalat("");

        try {
            const hasil = await hapusMahasiswa(id);

            setPesan(
                hasil.pesan || "Mahasiswa berhasil dihapus."
            );

            await muatMahasiswa();
        } catch (error) {
            setGalat(
                error.response?.data?.pesan ||
                error.response?.data?.message ||
                "Gagal menghapus mahasiswa."
            );
        }
    };

    return (
        <div style={{ padding: "30px" }}>
            <h2>Tambah Mahasiswa</h2>

            {pesan && (
                <p style={{ color: "green" }}>{pesan}</p>
            )}

            {galat && (
                <p style={{ color: "red" }}>{galat}</p>
            )}

            <form
                onSubmit={simpanMahasiswa}
                style={{
                    display: "grid",
                    gap: "10px",
                    maxWidth: "450px",
                    marginBottom: "35px",
                }}
            >
                <input
                    type="text"
                    name="nim"
                    placeholder="NIM"
                    value={form.nim}
                    onChange={ubahForm}
                    required
                />
                {validasi.nim && (
                    <small style={{ color: "red" }}>
                        {validasi.nim[0]}
                    </small>
                )}

                <input
                    type="text"
                    name="nama"
                    placeholder="Nama mahasiswa"
                    value={form.nama}
                    onChange={ubahForm}
                    required
                />
                {validasi.nama && (
                    <small style={{ color: "red" }}>
                        {validasi.nama[0]}
                    </small>
                )}

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={ubahForm}
                    required
                />
                {validasi.email && (
                    <small style={{ color: "red" }}>
                        {validasi.email[0]}
                    </small>
                )}

                <input
                    type="number"
                    name="angkatan"
                    placeholder="Tahun angkatan"
                    value={form.angkatan}
                    onChange={ubahForm}
                    min="2000"
                    max="2100"
                    required
                />
                {validasi.angkatan && (
                    <small style={{ color: "red" }}>
                        {validasi.angkatan[0]}
                    </small>
                )}

                <input
                    type="number"
                    name="ipk"
                    placeholder="IPK (0 - 4)"
                    value={form.ipk}
                    onChange={ubahForm}
                    min="0"
                    max="4"
                    step="0.01"
                />
                {validasi.ipk && (
                    <small style={{ color: "red" }}>
                        {validasi.ipk[0]}
                    </small>
                )}

                <button type="submit" disabled={menyimpan}>
                    {menyimpan ? "Menyimpan..." : "Tambah Mahasiswa"}
                </button>
            </form>

            <h2>Daftar Mahasiswa</h2>

            <input
                type="text"
                placeholder="Cari mahasiswa..."
                value={cari}
                onChange={(e) => {
                    setCari(e.target.value);
                    setHalaman(1);
                }}
                style={{
                    padding: "10px",
                    marginBottom: "20px",
                }}
            />

            {memuat && <p>Memuat data mahasiswa...</p>}

            {!memuat && (
                <>
                    <table
                        border="1"
                        cellPadding="10"
                        style={{
                            width: "100%",
                            borderCollapse: "collapse",
                        }}
                    >
                        <thead>
                            <tr>
                                <th>NIM</th>
                                <th>Nama</th>
                                <th>Angkatan</th>
                                <th>IPK</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>

                        <tbody>
                            {mahasiswa.length > 0 ? (
                                mahasiswa.map((mhs) => (
                                    <tr key={mhs.id}>
                                        <td>{mhs.nim}</td>
                                        <td>{mhs.nama}</td>
                                        <td>{mhs.angkatan}</td>
                                        <td>{mhs.ipk}</td>
                                        <td>
                                            <button
                                                onClick={() =>
                                                    hapusDataMahasiswa(
                                                        mhs.id,
                                                        mhs.nama
                                                    )
                                                }
                                            >
                                                Hapus
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5">
                                        Data mahasiswa tidak ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    <div style={{ marginTop: "20px" }}>
                        <button
                            onClick={() => setHalaman((h) => h - 1)}
                            disabled={halaman <= 1}
                        >
                            Sebelumnya
                        </button>

                        <span style={{ margin: "0 15px" }}>
                            Halaman {meta?.current_page || halaman}
                            {" dari "}
                            {meta?.last_page || 1}
                        </span>

                        <button
                            onClick={() => setHalaman((h) => h + 1)}
                            disabled={halaman >= (meta?.last_page || 1)}
                        >
                            Selanjutnya
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default DaftarMahasiswa;
