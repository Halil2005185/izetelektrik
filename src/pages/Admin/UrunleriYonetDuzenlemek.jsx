import AdminSidebar from "../../components/AdminSidebar/adminSidebar";
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function UrunleriYonetDuzenlemek() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [productCode, setproductCode] = useState("");
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [categories, setCategories] = useState([]);
    const [currentImage, setCurrentImage] = useState(null);
    const [image, setImage] = useState(null);
    const [isNew, setIsNew] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [currentImagePublicId, setCurrentImagePublicId] = useState(null); // ✅ أضف هذا

    useEffect(() => {
        axios
            .get(`${import.meta.env.VITE_STRAPI_URL}/api/categories`)
            .then((res) => setCategories(res.data.data))
            .catch((err) => {
                // console.log(err)
            });

        axios
            .get(`${import.meta.env.VITE_STRAPI_URL}/api/products/${id}?populate=*`)
            .then((res) => {
                const item = res.data.data;

                setName(item?.name);
                setproductCode(item?.productCode);
                setIsNew(item.isNew);
                setCurrentImage(item?.imageUrl);
                setCurrentImagePublicId(item?.imagePublicId); // ✅ أضف هذا
                setSelectedCategories(item?.categories.map((c) => c.id));
                setFetchLoading(false);

            })
            .catch((err) => {
                // console.log(err);
                setFetchLoading(false);
            });
    }, [id]);

    function handleCategoryChange(catId) {
        if (selectedCategories.includes(catId)) {
            setSelectedCategories(selectedCategories.filter((c) => c !== catId));
        } else {
            setSelectedCategories([...selectedCategories, catId]);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
        const token = localStorage.getItem("adminToken");
        const headers = { Authorization: `Bearer ${token}` };

        try {
            // ✅ ابدأ بالقيم الحالية
            let imageUrl = currentImage;
            let imagePublicId = currentImagePublicId; // سنضيف هذا

            // ✅ لو رفع صورة جديدة
            if (image) {
                const formData = new FormData();
                formData.append("files", image);
                const imgRes = await axios.post(
                    `${BACKEND_URL}/api/admin/upload`,
                    formData,
                    { headers }
                );
                imageUrl = imgRes.data.url;
                imagePublicId = imgRes.data.public_id;
            }

            await axios.put(
                `${BACKEND_URL}/api/admin/products/${id}`,
                {
                    data: {
                        name,
                        productCode,
                        isNew,
                        categories: selectedCategories,
                        imageUrl,        // ✅ بدل image
                        imagePublicId,   // ✅ بدل image id
                    },
                },
                { headers }
            );

            navigate("/admin/adminMain/TümÜrünleri");
        } catch (err) {
            // console.log(err);
        } finally {
            setLoading(false);
        }
    }

    if (fetchLoading) {
        return (
            <div className="flex flex-col md:flex-row min-h-screen bg-bg">
                <AdminSidebar />
                <div className="flex-1 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-3">
                        <svg className="animate-spin w-8 h-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        <span className="text-sm text-muted">Ürün yükleniyor...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-bg">
            <AdminSidebar />
            <div className="flex-1 p-5 md:p-8 text-body">
                <div className="mb-8">
                    <p className="text-sm text-muted mb-1">Yönetim</p>
                    <h1 className="font-display text-3xl font-bold text-heading">Ürünü Düzenle</h1>
                    <div className="mt-2 h-0.5 w-16 rounded-full bg-primary" />
                </div>

                <div className="max-w-xl">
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

                        {/* Mevcut Resim */}
                        {currentImage && (
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-body">Mevcut Resim</label>
                                <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-card-border">
                                    <img
                                        src={currentImage}
                                        className="w-full h-full object-cover"
                                        alt="Mevcut"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Yeni Resim */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-body">
                                Yeni Resim <span className="text-muted font-normal">(opsiyonel)</span>
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImage(e.target.files[0])}
                                className="w-full rounded-xl px-4 py-2.5 text-sm border border-input-border bg-bg text-muted outline-none focus:border-primary transition-all duration-200"
                            />
                        </div>

                        {/* Yeni Toggle */}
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
                            <span className="text-sm text-body">Yeni Ürün Etiketi</span>
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3 mt-2">
                            <button
                                type="button"
                                onClick={() => navigate("/admin/adminMain/TümÜrünleri")}
                                className="flex-1 py-3 rounded-xl font-medium text-sm text-muted border border-input-border bg-bg hover:bg-bg-secondary transition-all duration-200"
                            >
                                İptal
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 py-3 rounded-xl font-semibold text-sm text-white bg-primary hover:bg-primary-dark shadow-card hover:shadow-card-hover transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                        </svg>
                                        Güncelleniyor...
                                    </>
                                ) : (
                                    "Güncelle"
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default UrunleriYonetDuzenlemek;