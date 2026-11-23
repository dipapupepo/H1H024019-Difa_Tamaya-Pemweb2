
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/layananAuth";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [galat, setGalat] = useState("");
    const [memuat, setMemuat] = useState(false);

    const navigasi = useNavigate();

    const tanganiLogin = async (e) => {
        e.preventDefault();
        setGalat("");
        setMemuat(true);

        try {
            const hasil = await login(email, password);

            sessionStorage.setItem("token", hasil.data.token);

            navigasi("/mahasiswa");
        } catch (error) {
            setGalat(
                error.response?.data?.pesan ||
                error.response?.data?.message ||
                "Login gagal. Periksa email dan password."
            );
        } finally {
            setMemuat(false);
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "80px auto" }}>
            <h2>Login</h2>

            <form onSubmit={tanganiLogin}>
                <div style={{ marginBottom: "15px" }}>
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Masukkan email"
                        required
                        style={{ width: "100%", padding: "10px" }}
                    />
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Masukkan password"
                        required
                        style={{ width: "100%", padding: "10px" }}
                    />
                </div>

                {galat && (
                    <p style={{ color: "red" }}>{galat}</p>
                )}

                <button type="submit" disabled={memuat}>
                    {memuat ? "Memproses..." : "Login"}
                </button>
            </form>
        </div>
    );
}

export default Login;
