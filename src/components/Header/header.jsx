import { Link } from "react-router-dom";
import { CiMenuBurger } from "react-icons/ci";
import { CiHeart, CiSearch } from "react-icons/ci";
import { useEffect, useRef, useState } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";


function Header() {
    const refMenu = useRef(null);
    const [toggleMenu, setToggleMenu] = useState(false);
    const [showAvizeMenu, setShowAvizeMenu] = useState(false);

    useEffect(() => {
        const handler = (e) => {
            if (refMenu.current && !refMenu.current.contains(e.target)) {
                setToggleMenu(false);
            }
        }
        document.addEventListener("mousedown", handler);
        return () => {
            document.removeEventListener("mousedown", handler);
        }
    }, [])
    return (<>
        <header className="h-[150px] hidden w-full bg-header border-b border-header-border shadow-sm font-sans lg:flex flex-col items-center justify-around pb-5 z-[150]">
            <div className="w-[60%] h-[80px] flex items-center justify-around">
                <Link to={"/"}>
                    <img
                        src="../../public/images/izetlogo.png"
                        alt="İzet Elektrik Logo"
                        className="w-[150px] object-cover"
                    />
                </Link>
                <form className="w-[70%] flex items-center gap-4">
                    <div className="relative w-full flex items-center">
                        <CiSearch className="absolute left-3 text-muted text-lg" />
                        <input
                            className="w-full border border-input-border rounded-xl pl-8 pr-3 py-2 bg-input text-input-text text-sm placeholder:text-muted focus:outline-none focus:border-input-focus focus:ring-2 focus:ring-primary/20 transition-all"
                            placeholder="Ürünleri ara…"
                            type="search"
                        />
                    </div>
                    <abbr
                        title="Beğendiğim ürünler"
                        className="flex items-center justify-center w-9 h-9 shrink-0 border border-card-border rounded-full text-xl text-body cursor-pointer hover:bg-primary hover:border-primary hover:text-white transition-all duration-200"
                    >
                        <CiHeart />
                    </abbr>
                </form>
            </div>
            <div className="flex items-center justify-center w-full ">
                <nav className=" flex items-center justify-start gap-8 mx-auto">
                    <Link to="/avizeler" className="text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >AVİZELER</Link>
                    <Link to="/galeri-boslugu-avize" className="text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >GALERİ BOŞLUĞU AVİZELERİ</Link>
                    <Link to="/aplikler" className="text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >APLİKLER</Link>
                    <Link to="/masa-lampasi" className="text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >MASA LAMBALARI</Link>
                    <Link to="/tekli-sarkitlar" className="text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >TEKLİ SARKITLAR</Link>
                    <Link to="/kampanyalar" className="text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >KAMPANYALAR</Link>
                </nav>
            </div>
        </header>
        {/* mobile screen */}
        <header className="z-[150] w-full h-[80px] bg-header border-b border-header-border shadow-sm font-sans lg:hidden flex items-center justify-between px-4 py-3">
            <CiMenuBurger onClick={() => setToggleMenu(true)} className="cursor-pointer text-[25px] " />
            <div>
                <img
                    src="../../public/images/izetlogo.png"
                    alt="İzet Elektrik Logo"
                    className="w-[150px] h-[100px] object-cover"
                />
            </div>
            <CiSearch className="cursor-pointer text-[20px] " />
            {/* menu for mobile */}
            <div ref={refMenu} className={`${toggleMenu ? 'left-0' : 'left-[-100%]'} z-[150] transition-all duration-150 bottom-0 fixed h-screen w-[80%] sm:w-[35%] md:w-[40%] bg-[#eee] py-4`}>
                <div className="flex items-center justify-between gap-2 w-full shadow-md pr-2 py-2">
                    <input className="w-[90%] bg-transparent focus:outline-none px-3 py-1 focus:border-r-[1px] border-[var(--border-menu-color)] " type="search" placeholder="Ürünleri ara" />
                    <CiSearch className="cursor-pointer text-[20px] " />
                </div>
                <div className="flex items-center w-full h-[50px] ">
                    <div className="w-[50%] flex items-center justify-center  h-full border-b-[1px] border-nav-hover cursor-pointer " >
                        <p className="font-bold">Kategoriler</p>
                    </div>
                    <div className="w-[50%] flex items-center justify-center cursor-pointer " >
                        <p>Menü</p>
                    </div>
                </div>
                <nav className="flex flex-col items-start justify-start h-screen ">
                    <div className="flex flex-col items-start justify-start gap-0 w-full">
                        <div className="h-[50px] flex items-center justify-between border-b-[1px] border-t-[1px] border-[var(--border-menu-color)]  w-full">
                            <Link to="/avizeler" className="text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150 pl-2">AVİZELER</Link>
                            <div onClick={() => setShowAvizeMenu(!showAvizeMenu)} className={`${showAvizeMenu ? " bg-[var(--nav-active)]" : ""} transition-all duration-150 flex items-center justify-center w-[50px] text-[25px] border-x-[1px]  border-[var(--border-menu-color)] h-full`}>
                                <MdOutlineKeyboardArrowRight className={`${showAvizeMenu ? "rotate-90 text-white" : "rotate-0"} transition-all duration-150`} />
                            </div>
                        </div>
                        <div className={`${showAvizeMenu ? "h-[150px]" : "h-0"} overflow-hidden transition-all duration-150 flex flex-col w-full  `}>
                            <div className="pl-2 border-y-[1px] border-[var(--border-menu-color)] h-[50px] w-full flex items-center">
                                <Link to="/urunler" className="text-sm font-semibold text-[var(--color-text-gray)] hover:text-nav-hover transition-colors duration-150">LED AVIZELER</Link>
                            </div>
                            <div className="pl-2 border-y-[1px] border-[var(--border-menu-color)] h-[50px] w-full flex items-center">
                                <Link to="/urunler" className="text-sm font-semibold text-[var(--color-text-gray)] hover:text-nav-hover transition-colors duration-150">KRISTEL AVIZELER</Link>
                            </div>
                            <div className="pl-2 border-y-[1px] border-[var(--border-menu-color)] h-[50px] w-full flex items-center">
                                <Link to="/urunler" className="text-sm font-semibold text-[var(--color-text-gray)] hover:text-nav-hover transition-colors duration-150">NORMAL AVIZELER</Link>
                            </div>
                        </div>
                    </div>
                    <div className="pl-2 h-[50px] flex items-center w-full border-b-[1px] border-[var(--border-menu-color)] ">
                        <Link to="/galeri-boslugu-avize" className="w-full text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >GALERİ BOŞLUĞU AVİZELERİ</Link>
                    </div>
                    <div className="pl-2 h-[50px] flex items-center w-full border-b-[1px] border-[var(--border-menu-color)] ">
                        <Link to="/aplikler" className="w-full text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >APLİKLER</Link>
                    </div>
                    <div className="pl-2 h-[50px] flex items-center w-full border-b-[1px] border-[var(--border-menu-color)] ">
                        <Link to="/masa-lampasi" className="w-full text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >MASA LAMBALARI</Link>
                    </div>
                    <div className="pl-2 h-[50px] flex items-center w-full border-b-[1px] border-[var(--border-menu-color)] ">
                        <Link to="/tekli-sarkitlar" className="w-full text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >TEKLİ SARKITLAR</Link>
                    </div>
                    <div className="pl-2 h-[50px] flex items-center w-full border-b-[1px] border-[var(--border-menu-color)] ">
                        <Link to="/kampanyalar" className="w-full text-sm font-semibold text-nav tracking-wide  cursor-pointer hover:text-nav-hover transition-colors duration-150" >KAMPANYALAR</Link>
                    </div>
                </nav>
            </div>
        </header>
    </>
    );
}
export default Header;
