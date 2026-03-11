import AdminSidebar from "../../components/AdminSidebar/adminSidebar"
function AdminMain() {
    return (
        <section className="flex" >
            <AdminSidebar />
            <div className="w-[83%] bg-bg text-body font-sans">
                <h1 className="text-3xl font-bold text-center py-10">Admin Paneli</h1>
                <div className="w-[90%] md:w-[70%] mx-auto flex flex-col gap-5">
                    <button className="bg-primary text-white py-2 px-4 rounded-md">Ürün Ekle</button>
                    <button className="bg-primary text-white py-2 px-4 rounded-md">Ürünleri Yönet</button>
                    <button className="bg-primary text-white py-2 px-4 rounded-md">Siparişleri Görüntüle</button>
                    <button className="bg-primary text-white py-2 px-4 rounded-md">Kullanıcıları Yönet</button>
                </div>
            </div>
        </section>
    )
}
export default AdminMain