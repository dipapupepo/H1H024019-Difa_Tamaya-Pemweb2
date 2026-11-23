
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import DaftarMahasiswa from "./pages/DaftarMahasiswa";

// Komponen untuk melindungi halaman
function ProtectedRoute({ children }) {
    const token = sessionStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

function App() {
    return (
        <Routes>
            {/* Halaman login */}
            <Route path="/login" element={<Login />} />

            {/* Halaman daftar mahasiswa */}
            <Route
                path="/mahasiswa"
                element={
                    <ProtectedRoute>
                        <DaftarMahasiswa />
                    </ProtectedRoute>
                }
            />

            {/* Halaman utama */}
            <Route
                path="/"
                element={<Navigate to="/mahasiswa" replace />}
            />

            {/* Halaman tidak ditemukan */}
            <Route
                path="*"
                element={<Navigate to="/login" replace />}
            />
        </Routes>
    );
}

export default App;
