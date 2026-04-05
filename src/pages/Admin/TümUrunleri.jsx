import AdminSidebar from "../../components/AdminSidebar/adminSidebar";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Pagination from "../../components/Pagination/pagination";

function TumUrunleri() {
    const [product, setproduct] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [deleting, setDeleting] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageCount, setPageCount] = useState(1);
    const navigate = useNavigate();

    useEffect(() => {
        axios
            .get(`${import.meta.env.VITE_STRAPI_URL}/api/products?populate=*&pagination[pageSize]=50&pagination[page]=${currentPage}`)
            .then((res) => {
                setproduct(res.data.data)
                setPageCount(res.data.meta.pagination.pageCount)
            })
            .catch((err) => {
                // console.log(err)
            });
    }, [currentPage]);

    useEffect(() => {
        axios
            .get(`${import.meta.env.VITE_STRAPI_URL}/api/products?populate=*&pagination[pageSize]=50&pagination[page]=${currentPage}`)
            .then((res) => {
                // console.log(res.data.data[0]) // ✅ شوف بنية أول منتج
                setproduct(res.data.data)
                setPageCount(res.data.meta.pagination.pageCount)
            })
            .catch((err) => {
                // console.log(err)
            });
    }, [currentPage]);
    async function handleDelete(documentId) {
        if (!window.confirm("Bu ürünü silmek istediğinize emin misiniz?")) return;
        setDeleting(documentId);
        const token = localStorage.getItem("adminToken")
        try {
            await axios.delete(
                `${import.meta.env.VITE_BACKEND_URL}/api/admin/products/${documentId}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setproduct(product.filter((p) => p.documentId !== documentId));
        } catch (error) {
            // console.log(error);

        } finally {
            setDeleting(null);
        }
    }

    const filtered = product.filter((item) =>
        item.productCode?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-bg ">
            <AdminSidebar />
            <div className="flex-1 sm:p-5 px-4 md:p-8 text-body">
                <div className="mb-8">
                    <p className="text-sm text-muted mb-1">Yönetim</p>
                    <h1 className="font-display text-3xl font-bold text-heading">Tüm Ürünler</h1>
                    <div className="mt-2 h-0.5 w-16 rounded-full bg-primary" />
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                    <div className="relative">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z" />
                        </svg>
                        <input
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Ürün kodu ile ara..."
                            className="pl-9 pr-4 py-2.5 rounded-xl text-sm border border-input-border bg-white text-input-text outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 w-64"
                        />
                    </div>
                    <span className="text-sm px-3 py-1.5 rounded-full bg-accent/20 text-primary font-medium">
                        {filtered.length} ürün
                    </span>
                </div>

                <div className="bg- rounded-xl overflow-x-auto  border border-card-border shadow-card">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-bg-secondary border-b border-card-border">
                                <th className="py-3.5 px-4 text-left text-sm font-semibold text-primary">Resim</th>
                                <th className="py-3.5 px-4 text-left text-sm font-semibold text-primary">Ürün Kodu</th>
                                <th className="py-3.5 px-4 text-left text-sm font-semibold text-primary">Ürün Adı</th>
                                <th className="py-3.5 px-4 text-left text-sm font-semibold text-primary hidden md:table-cell">Kategoriler</th>
                                <th className="py-3.5 px-4 text-left text-sm font-semibold text-primary hidden sm:table-cell">Durum</th>
                                <th className="py-3.5 px-4 text-left text-sm font-semibold text-primary">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-16 text-center text-sm text-muted">
                                        Ürün bulunamadı.
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((item, index) => (
                                    <tr
                                        key={item.id}
                                        className={`hover:bg-card-hover transition-colors duration-150 ${index < filtered.length - 1 ? "border-b border-card-border" : ""}`}
                                    >
                                        <td className="py-3 px-4">
                                            <div className="w-11 h-11 rounded-xl overflow-hidden border border-card-border">
                                                <img
                                                    src={item?.imageUrl}
                                                    className="w-full h-full object-cover"
                                                    alt={item.name}
                                                />
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-sm font-mono text-body">{item.productCode}</td>
                                        <td className="py-3 px-4 text-sm font-medium text-heading">{item.name}</td>
                                        <td className="py-3 px-4 text-sm text-muted hidden md:table-cell">
                                            {item.categories.map((cat) => cat.name).join(", ")}
                                        </td>
                                        <td className="py-3 px-4 hidden sm:table-cell">
                                            {item.isNew ? (
                                                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700">
                                                    YENİ
                                                </span>
                                            ) : (
                                                <span className="text-xs text-muted">—</span>
                                            )}
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => navigate(`/admin/adminMain/ÜrünleriYönet/duzeltmek/${item.documentId}`)}
                                                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-accent/20 text-primary border border-accent/30 hover:bg-accent/40 transition-colors duration-150"
                                                >
                                                    Düzenle
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.documentId)}
                                                    disabled={deleting === item.documentId}
                                                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-colors duration-150 disabled:opacity-50"
                                                >
                                                    {deleting === item.documentId ? "Siliniyor…" : "Sil"}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <Pagination
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    pageCount={pageCount}
                />
            </div>
        </div>
    );
}

export default TumUrunleri;