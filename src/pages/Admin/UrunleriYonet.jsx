import AdminSidebar from "../../components/AdminSidebar/adminSidebar";
import CardList from "../../components/Card/cardList";
function UrunleriYonet() {
    return (
        <div className="flex ">
            <AdminSidebar />
            <div className="w-[83%] ml-auto  p-4 flex flex-col">
                <h1 className="text-2xl font-bold mb-4">Ürünleri Yönet</h1>
                <p>Ürünler burada yönetilecek...</p>
                <CardList />
            </div>

        </div>
    );
}
export default UrunleriYonet;