import { Link } from "react-router-dom";
function LinksNav() {
    return (
        <section className="md:w-[80%] w-[98%] min-h-16 lg:h-16 mx-auto bg-bg flex flex-col lg:flex-row items-center justify-center gap-4">
            <h2 className="font-bold text-[30px] font-display ">Izet Aydinlatma</h2>
            <nav className="flex flex-nowrap items-center gap-8 overflow-x-auto w-full py-2">
                <Link to="/avizeler" className="text-[14px]   hover:text-nav-hover font-sans ">
                    AVİZELER
                </Link>
                <Link
                    to="/galeri-boslugu-avize"
                    className="text-[14px] hover:text-nav-hover font-sans text-center shrink-0"
                >
                    GALERİ BOŞLUĞU AVİZELERİ
                </Link>
                <Link to="/aplikler" className="text-[14px] hover:text-nav-hover font-sans ">
                    APLİKLER
                </Link>
                <Link
                    to="/masa-lampasi"
                    className="text-[14px] hover:text-nav-hover font-sans text-center shrink-0"
                >
                    MASA LAMBALARI
                </Link>
                <Link to="/lamaderler" className="text-[14px] hover:text-nav-hover font-sans ">
                    LAMBADERLER
                </Link>
                <Link to="/plafonyerler" className="text-[14px] hover:text-nav-hover font-sans ">
                    PLAFONYERLER
                </Link>
                <Link
                    to="/tekli-sarkitlar"
                    className="text-[14px] hover:text-nav-hover font-sans text-center shrink-0 "
                >
                    TEKLİ SARKITLAR
                </Link>
            </nav>
        </section>
    );
}
export default LinksNav;
