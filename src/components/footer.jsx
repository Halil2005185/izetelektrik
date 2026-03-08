import { FaWhatsapp } from "react-icons/fa6";
import { Link } from "react-router-dom";

function footer() {
    return (<>
        <footer className="bg-[#000000] w-screen min-h-[250px] pb-20 flex flex-col gap-2 sm:gap-4 ">
            <div className="flex flex-col sm:flex-col items-center w-[60%] justify-between mx-auto min-h-[140px]  ">
                <img src="../../public/images/izetlogo.png" alt="İzet Elektrik Logo" className="w-[200px] h-[100px] object-cover" />
                <div className="flex items-center justify-center gap-2 mt-4">
                    <p className="text-white  sm:text-[25px] ">Bizi Takip Edin</p>
                    <div className="text-white ring-1 ring-white rounded-full sm:text-[30px] size-10 sm:size-[50px] flex items-center justify-center mt-2 cursor-pointer">
                        <FaWhatsapp />
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-[80%] mx-auto gap-10 ">
                <div className="flex flex-col gap-2 items-center sm:items-start">
                    <h3 className="text-white font-bold text-[20px] ">Kurumsal</h3>
                    <div className="flex flex-col items-start justify-start gap-2 mt-2">
                        <Link to="/hakkimizda" className="text-sm text-[var(--color-text-gray)] cursor-pointer hover:text-nav-hover transition-colors duration-150" >Hakkımızda</Link>
                        <Link to="/hakkimizda" className="text-sm text-[var(--color-text-gray)] cursor-pointer hover:text-nav-hover transition-colors duration-150" >Mağazalar</Link>
                        <Link to="/hakkimizda" className="text-sm text-[var(--color-text-gray)] cursor-pointer hover:text-nav-hover transition-colors duration-150" >İletişim</Link>
                        <Link to="/hakkimizda" className="text-sm text-[var(--color-text-gray)] cursor-pointer hover:text-nav-hover transition-colors duration-150" >E-Katalog</Link>
                    </div>
                </div>
                <div className="flex flex-col gap-2 items-center sm:items-start">
                    <h3 className="text-white font-bold text-[20px] ">Kategoriler</h3>
                    <nav className=" flex flex-col items-center sm:items-start gap-2">
                        <Link to="/urunler" className="text-sm font-semibold text-[var(--color-text-gray)] tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >AVİZELER</Link>
                        <Link to="/urunler" className="text-sm font-semibold text-[var(--color-text-gray)] tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >GALERİ BOŞLUĞU AVİZELERİ</Link>
                        <Link to="/urunler" className="text-sm font-semibold text-[var(--color-text-gray)] tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >APLİKLER</Link>
                        <Link to="/urunler" className="text-sm font-semibold text-[var(--color-text-gray)] tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >MASA LAMBALARI</Link>
                        <Link to="/urunler" className="text-sm font-semibold text-[var(--color-text-gray)] tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >TEKLİ SARKITLAR</Link>
                        <Link to="/urunler" className="text-sm font-semibold text-[var(--color-text-gray)] tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >KAMPANYALAR</Link>
                    </nav>
                </div>
                <div className="flex flex-col gap-2 items-center sm:items-start">
                    <h3 className="text-white font-bold text-[20px] ">Önemli Bilgiler</h3>
                    <nav className="flex flex-col justify-center gap-2" >
                        <Link to="/gizlilik" className="text-sm text-[var(--color-text-gray)] tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >Gizlilik Politikası</Link>
                        <Link to="/kullanim" className="text-sm text-[var(--color-text-gray)] tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >Kullanım Koşulları</Link>
                    </nav>
                </div>
                <div className="text-white font-bold text-[22px] flex flex-col gap-2 items-center sm:items-start" >
                    <h2>Bize Ulaşın</h2>
                    <p>444 4 750</p>
                </div>
            </div>
        </footer>
    </>)
}
export default footer;