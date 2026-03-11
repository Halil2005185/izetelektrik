import AdminSidebar from "../../components/AdminSidebar/adminSidebar";
import CardList from "../../components/Card/cardList";
function TumUrunleri() {
    return (
        <div className="flex ">
            <AdminSidebar />
            <div className="w-[83%] ml-auto  p-4 flex flex-col">
                <h1 className="text-2xl font-bold mb-4">Tüm Ürünler</h1>
                {/* Ürün listesi burada görüntülenecek */}
                
                <p>Ürünler burada listelenecek...</p>
                <CardList />
            </div>
        </div>
    );
}
export default TumUrunleri;