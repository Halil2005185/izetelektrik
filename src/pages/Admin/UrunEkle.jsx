import { useState, useEffect } from "react";
import AdminSidebar from "../../components/AdminSidebar/adminSidebar";
import axios from "axios";

function UrunEkle() {
    const [name, setName] = useState("");
    const [productCode, setproductCode] = useState("");
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [categories, setCategories] = useState([]);
    const [image, setImage] = useState(null);
    const [isNew, setIsNew] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        axios
            .get(`${import.meta.env.VITE_STRAPI_URL}/api/categories`)
            .then((res) => setCategories(res.data.data))
            .catch((err) => {
                // console.log(err)
            });
    }, []);

    function handleCategoryChange(id) {
        if (selectedCategories.includes(id)) {
            setSelectedCategories(selectedCategories.filter((c) => c !== id));
        } else {
            setSelectedCategories([...selectedCategories, id]);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setSuccess(false);
        setLoading(true);

        try {
            const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
            const token = localStorage.getItem("adminToken");
            const headers = { Authorization: `Bearer ${token}` };

            const checkCode = await axios.get(
                `${import.meta.env.VITE_STRAPI_URL}/api/products?filters[productCode][$eq]=${productCode}`
            );

            if (checkCode.data.data.length > 0) {
                setError("Bu ürün kodu zaten kullanılıyor!");
                setLoading(false);
                return;
            }

            const formData = new FormData();
            formData.append("files", image);

            const imgRes = await axios.post(
                `${BACKEND_URL}/api/admin/upload`,
                formData,
                { headers }
            );

            const imageUrl = imgRes.data.url;
            const imagePublicId = imgRes.data.public_id;

            await axios.post(
                `${BACKEND_URL}/api/admin/products`,
                {
                    data: {
                        name,
                        productCode,
                        isNew,
                        categories: selectedCategories,
                        imageUrl: imageUrl,           // ✅
                        imagePublicId: imagePublicId, // ✅
                    },
                },
                { headers }
            );

            setSuccess(true);
            setName("");
            setproductCode("");
            setSelectedCategories([]);
            setImage(null);
            setIsNew(false);

        } catch (err) {
            setError("Ürün eklenirken bir hata oluştu.");
            // console.log(err);
        } finally {
            setLoading(false);
        }
    }



    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-bg">
            <AdminSidebar />
            <div className="flex-1 p-5 md:p-8 text-body">
                <div className="mb-8">
                    <p className="text-sm text-muted mb-1">Yönetim</p>
                    <h1 className="font-display text-3xl font-bold text-heading">Ürün Ekle</h1>
                    <div className="mt-2 h-0.5 w-16 rounded-full bg-primary" />
                </div>

                <div className="max-w-xl">

                    {success && (
                        <div className="mb-5 px-4 py-3 rounded-xl text-sm flex items-center gap-2 bg-green-50 border border-green-200 text-green-700">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Ürün başarıyla eklendi!
                        </div>
                    )}

                    {error && (
                        <div className="mb-5 px-4 py-3 rounded-xl text-sm flex items-center gap-2 bg-red-50 border border-red-200 text-red-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M12 3a9 9 0 110 18A9 9 0 0112 3z" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-5 p-7 rounded-2xl bg-white border border-card-border shadow-card"
                    >
                        {/* Ürün Adı */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-body">Ürün Adı</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                placeholder="Örn: LED Spot 7W"
                                className="w-full rounded-xl px-4 py-3 text-sm border border-input-border bg-bg text-input-text outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                            />
                        </div>

                        {/* Ürün Kodu */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-body">Ürün Kodu</label>
                            <input
                                type="text"
                                value={productCode}
                                onChange={(e) => setproductCode(e.target.value)}
                                required
                                placeholder="Örn: LED-SP-007"
                                className="w-full rounded-xl px-4 py-3 text-sm border border-input-border bg-bg text-input-text outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                            />
                        </div>

                        {/* Kategoriler */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-body">Kategoriler</label>
                            <div className="flex flex-wrap gap-2">
                                {categories.map((cat) => {
                                    const selected = selectedCategories.includes(cat.id);
                                    return (
                                        <button
                                            key={cat.id}
                                            type="button"
                                            onClick={() => handleCategoryChange(cat.id)}
                                            className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-150 capitalize ${selected
                                                ? "bg-primary text-white border-primary shadow-card"
                                                : "bg-bg text-muted border-input-border hover:border-primary hover:text-primary"
                                                }`}
                                        >
                                            {cat.name}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Resim */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-body">Ürün Resmi</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImage(e.target.files[0])}
                                required
                                className="w-full rounded-xl px-4 py-2.5 text-sm border border-input-border bg-bg text-muted outline-none focus:border-primary transition-all duration-200"
                            />
                        </div>

                        {/* Yeni Ürün Toggle */}
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setIsNew(!isNew)}
                                className={`relative w-11 h-6 rounded-full shrink-0 transition-all duration-200 ${isNew ? "bg-primary" : "bg-input-border"}`}
                            >
                                <div
                                    className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${isNew ? "left-[calc(100%-20px)]" : "left-1"}`}
                                />
                            </button>
                            <span className="text-sm text-body">Yeni Ürün Etiketi Ekle</span>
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
                                    Ekleniyor...
                                </>
                            ) : (
                                "Ürün Ekle"
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
export default UrunEkle;
