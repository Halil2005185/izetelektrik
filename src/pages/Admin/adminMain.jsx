import AdminSidebar from "../../components/AdminSidebar/adminSidebar";
import { Link } from "react-router-dom";

function AdminMain() {
    const cards = [
        {
            to: "/admin/adminMain/ÜrünEkle",
            label: "Ürün Ekle",
            description: "Yeni ürün ekle ve kategorilere ata",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
            ),
        },
        {
            to: "/admin/adminMain/TümÜrünleri",
            label: "Tüm Ürünler",
            description: "Tüm ürünleri görüntüle ve yönet",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
            ),
        },
        {
            to: "/admin/adminMain/ÜrünleriYönet",
            label: "Ürünleri Yönet",
            description: "Mevcut ürünleri düzenle veya sil",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
            ),
        },
    ];

    return (
        <section className="flex flex-col md:flex-row min-h-screen bg-bg">
            <AdminSidebar />
            <div className="flex-1 p-5 md:p-8 text-body">
                <div className="mb-10">
                    <p className="text-sm text-muted mb-1">Hoş geldiniz</p>
                    <h1 className="font-display text-3xl font-bold text-heading">Admin Paneli</h1>
                    <div className="mt-2 h-0.5 w-16 rounded-full bg-primary" />
                </div>

                {/* Quick Action Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {cards.map((card) => (
                        <Link
                            key={card.to}
                            to={card.to}
                            className="group bg-white rounded-2xl p-6 flex flex-col gap-4 border border-card-border shadow-card hover:shadow-card-hover hover:border-primary/30 hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="w-12 h-12 rounded-xl bg-accent/20 text-primary flex items-center justify-center">
                                {card.icon}
                            </div>
                            <div>
                                <h3 className="font-semibold text-heading text-lg mb-1">{card.label}</h3>
                                <p className="text-sm text-muted">{card.description}</p>
                            </div>
                            <div className="flex items-center gap-1 text-sm font-medium text-primary mt-auto">
                                Git
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default AdminMain;
