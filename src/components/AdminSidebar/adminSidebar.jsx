import { Link } from "react-router-dom";
function AdminSidebar() {
    return (<div className="w-[17%] sticky  top-0 left-0  bg-bg z-[50] shadow-md h-screen ">
        <div className="h-[100%]  text-body font-sans">
            <h1 className="text-3xl font-bold text-center py-10">Admin Paneli</h1>
            <div className="w-[90%] md:w-[70%] mx-auto flex flex-col gap-5">
                <Link to={"/admin/adminMain/ÜrünEkle"} className="bg-primary text-white py-2 px-4 rounded-md">Ürün Ekle</Link>
                <Link to={"/admin/adminMain/ÜrünleriYönet"} className="bg-primary text-white py-2 px-4 rounded-md">Ürünleri Yönet</Link>
                <Link to={"/admin/adminMain/TümÜrünleri"} className="bg-primary text-white py-2 px-4 rounded-md">Tüm Ürünleri</Link>
            </div>
        </div>
    </div>)
}
export default AdminSidebar;