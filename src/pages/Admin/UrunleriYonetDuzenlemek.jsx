import AdminSidebar from "../../components/AdminSidebar/adminSidebar";
import CardList from "../../components/Card/cardList";
function UrunleriYonetDuzenlemek() {
    return (
        <div className="flex">
            <AdminSidebar />
            <div className="w-[83%]  flex items-center justify-center p-4">
                <form className="bg-[#1010100d] shadow-md w-[50%] rounded-lg px-4 py-6 flex flex-col items-center " >
                    <div className="mb-4 w-[80%]  ">
                        <label htmlFor="code" className="block text-gray-700 font-medium mb-2">Ürün Kodu</label>
                        <input type="text" id="code" className="w-full border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <select className="w-[80%] border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" >
                        <option value="Bir kategori seçin" disabled selected >Bir kategori seçin</option>
                        <option value="Aplik">Aplik</option>
                        <option value="Led Avize">Led Avize</option>
                        <option value="Kristal Avize">Kristal Avize </option>
                        <option value="GALERİ BOŞLUĞU AVİZELERİ">GALERİ BOŞLUĞU AVİZELERİ</option>
                        <option value="NORMAL AVIZELER">NORMAL AVIZELER</option>
                        <option value="KAMPANYALAR">KAMPANYALAR</option>
                    </select>
                    <div className="mb-4 w-[80%] ">
                        <label htmlFor="image" className="block text-gray-700 font-medium mb-2">Resim</label>
                        <input type="file" id="image" className="w-full border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md">
                        Ürün Ekle
                    </button>
                </form>
            </div>
        </div>
    );
}
export default UrunleriYonetDuzenlemek;