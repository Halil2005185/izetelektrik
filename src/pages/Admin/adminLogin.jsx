import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setpassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function hadleLoginForm(e) {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await axios.post(`${import.meta.env.VITE_STRAPI_URL}/admin/login`, {
                email,
                password,
            });
            localStorage.setItem("adminToken", res.data.data.token);
            setTimeout(() => {
                navigate("/admin/adminMain");
            }, 1000);
        } catch (err) {
            setError("E-posta veya şifre hatalı. Lütfen tekrar deneyin.");
            console.log(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-bg flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Card */}
                <div className="bg-white rounded-2xl shadow-card-hover border border-card-border p-8">
                    {/* Logo */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-4 shadow-card">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h1 className="font-display text-2xl font-bold text-heading">Admin Girişi</h1>
                        <p className="text-sm text-muted mt-1">Yönetim paneline hoş geldiniz</p>
                    </div>

                    {/* Error Alert */}
                    {error && (
                        <div className="mb-5 px-4 py-3 rounded-xl text-sm flex items-center gap-2 bg-red-50 border border-red-200 text-red-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M12 3a9 9 0 110 18A9 9 0 0112 3z" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <form onSubmit={hadleLoginForm} className="flex flex-col gap-5">
                        {/* Email */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-body" htmlFor="admin-email">E-posta</label>
                            <input
                                id="admin-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@example.com"
                                required
                                className="w-full rounded-xl px-4 py-3 text-sm border border-input-border bg-bg text-input-text outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                            />
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-body" htmlFor="admin-password">Şifre</label>
                            <input
                                id="admin-password"
                                type="password"
                                value={password}
                                onChange={(e) => setpassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                className="w-full rounded-xl px-4 py-3 text-sm border border-input-border bg-bg text-input-text outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 rounded-xl font-semibold text-sm text-white bg-primary hover:bg-primary-dark shadow-card hover:shadow-card-hover transition-all duration-200 flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                    </svg>
                                    Giriş Yapılıyor...
                                </>
                            ) : (
                                "Giriş Yap"
                            )}
                        </button>
                    </form>
                </div>

                {/* Back link */}
                <div className="text-center mt-5">
                    <a href="/" className="text-sm text-muted hover:text-primary transition-colors">
                        ← Ana sayfaya dön
                    </a>
                </div>
            </div>
        </div>
    );
}
export default AdminLogin;