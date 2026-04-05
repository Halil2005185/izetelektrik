import { Link, useNavigate } from "react-router-dom";
import { CiMenuBurger } from "react-icons/ci";
import { CiHeart, CiSearch } from "react-icons/ci";
import { IoClose } from "react-icons/io5";
import { useEffect, useRef, useState } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FaArrowDown } from "react-icons/fa6";
import { useLocation } from "react-router-dom";
import izetLogo from "/images/logo1.png"

function Header() {
    const refMenu = useRef(null);
    const navigate = useNavigate()
    const [toggleMenu, setToggleMenu] = useState(false);
    const [showAvizeMenu, setShowAvizeMenu] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState("")
    const token = localStorage.getItem("adminToken")
    const path = useLocation()
    useEffect(() => {
        const handler = (e) => {
            if (refMenu.current && !refMenu.current.contains(e.target)) {
                setToggleMenu(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    function LongOut() {
        localStorage.removeItem("adminToken");
        navigate("/admin/adminLogin26")
    }

    const NavBar = [
        { label: "AVİZELER", to: "/avizeler" },
        { label: "GALERİ BOŞLUĞU AVİZELERİ", to: "/galeri-boslugu-avize" },
        { label: "APLİKLER", to: "/aplikler" },
        { label: "MASA LAMBALARI", to: "/masa-lampasi" },
        { label: "TEKLİ SARKITLAR", to: "/tekli-sarkitlar" },
        { label: "KAMPANYALAR", to: "/kampanyalar", },
    ]

    return (
        <>
            {/* Desktop Header */}
            <header className={`hidden lg:flex sticky top-0 z-[150] w-full flex-col bg-white font-sans transition-shadow duration-300 ${scrolled ? "shadow-md" : "shadow-sm"}`}>
                <div className="w-full border-b border-card-border">
                    <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
                        {token &&
                            <button onClick={LongOut} className=" bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200 shrink-0" >
                                Çıkış Yap
                            </button>
                        }
                        <Link to="/" className="shrink-0">
                            <img src={izetLogo} alt="İzet Elektrik Logo" className="w-[130px] object-contain" />
                        </Link>

                        <form onSubmit={(e) => {
                            e.preventDefault()
                            navigate(`/search?q=${searchQuery}`)
                            setSearchQuery("")

                        }} className="flex-1 max-w-[520px] flex items-center gap-3">
                            <div className="relative flex-1 flex items-center">
                                <CiSearch className="absolute left-3.5 text-muted text-lg pointer-events-none" />
                                <input
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-bg border border-input-border rounded-full pl-10 pr-4 py-2.5 text-sm text-input-text placeholder:text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all duration-200"
                                    placeholder="Ürün, kategori veya marka ara…"
                                    type="search"
                                />
                            </div>
                            <button type="submit" className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200 shrink-0">
                                Ara
                            </button>
                        </form>

                        <div className="flex items-center gap-3 shrink-0">
                            <abbr title="Favorilerim" className="flex items-center justify-center w-10 h-10 rounded-full border border-card-border text-body text-xl hover:bg-primary hover:border-primary hover:text-white transition-all duration-200 cursor-pointer">
                                <Link to="/favorites">
                                    <CiHeart />
                                </Link>
                            </abbr>
                            <a
                                href="https://wa.me/905376143699"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hidden xl:flex items-center gap-2 bg-bg-secondary hover:bg-card-hover border border-card-border rounded-full px-4 py-2 text-sm font-semibold text-heading transition-all duration-200"
                            >
                                <span className="text-primary">📞</span> +90 537 614 36 99
                            </a>
                        </div>
                    </div>
                </div>

                <div className="w-full bg-white">
                    <nav className="max-w-[1280px] mx-auto px-6 flex items-center gap-0 h-11">

                        <div className="relative group h-full flex items-center">
                            <Link
                                to="/avizeler"
                                className="gap-1 text-[12px] font-semibold tracking-wide px-3 py-3 h-full flex items-center border-b-2 border-transparent hover:border-primary hover:text-primary transition-all duration-150 text-nav"
                            >
                                <p>AVİZELER</p>
                                <FaArrowDown />

                            </Link>

                            <div className="absolute top-full left-0 bg-white shadow-md rounded-xl border border-card-border w-[200px] hidden group-hover:flex flex-col z-50 py-2">
                                {["LED Avizeler", "Kristal Avizeler", "Normal Avizeler"].map((sub) => (
                                    <Link
                                        key={sub}
                                        to={`/avizeler/${sub.toLowerCase().replace(" ", "-")}`}
                                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-nav hover:text-primary hover:bg-bg-secondary transition-colors"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        {sub}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {NavBar.filter(item => item.label !== "AVİZELER").map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                className={`text-[12px] font-semibold tracking-wide px-3 py-3 h-full flex items-center border-b-2 border-transparent hover:border-primary hover:text-primary transition-all duration-150 ${path.pathname == item.to ? "text-primary" : "text-nav"}`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        {token &&
                            <Link
                                to={"admin/AdminMain"}
                                className={`text-[12px] font-semibold tracking-wide px-3 py-3 h-full flex items-center border-b-2 border-transparent hover:border-primary hover:text-primary transition-all duration-150 ${path.pathname == "/admin/AdminMain" ? "text-primary" : "text-nav"} `}
                            >
                                Admin
                            </Link>
                        }
                        <Link
                            to={"/developer"}
                            className={`text-[12px] font-semibold tracking-wide px-3 py-3 h-full flex items-center border-b-2 border-transparent hover:border-primary hover:text-primary transition-all duration-150 ${path.pathname == "/developer" ? "text-primary" : "text-nav"} `}
                        >Geliştirici </Link>
                    </nav>
                </div>
            </header>

            {/* Mobile Header */}
            <header className={`lg:hidden sticky top-0 z-[150] w-full h-[64px] bg-white border-b border-card-border font-sans flex items-center justify-between px-4 transition-shadow duration-300 ${scrolled ? "shadow-md" : "shadow-sm"}`}>
                <button
                    onClick={() => setToggleMenu(true)}
                    className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-bg transition-colors"
                    aria-label="Menüyü Aç"
                >
                    <CiMenuBurger className="text-[22px]" />
                </button>

                <Link to="/">
                    <img src={izetLogo} alt="İzet Elektrik Logo" className="w-[120px] h-[60px] object-contain" />
                </Link>

                <Link to="/favorites" className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-bg transition-colors">
                    <CiHeart className="text-[20px]" />
                </Link>

            </header>

            {toggleMenu && (
                <div className="fixed inset-0 bg-black/40 z-[140] lg:hidden" onClick={() => setToggleMenu(false)} />
            )}

            <div
                ref={refMenu}
                className={`${toggleMenu ? "translate-x-0" : "-translate-x-full"} fixed top-0 left-0 z-[150] h-screen w-[80%] sm:w-[360px] bg-white shadow-xl transition-transform duration-300 ease-in-out lg:hidden flex flex-col`}
            >
                {/* Drawer Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-card-border">
                    <img src={izetLogo} alt="İzet Elektrik" className="w-[110px] object-contain" />
                    <button onClick={() => setToggleMenu(false)} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-bg-secondary transition-colors text-xl" aria-label="Kapat">
                        <IoClose />
                    </button>
                </div>

                <div className="px-4 py-3 border-b border-card-border">
                    <form onSubmit={(e) => {
                        e.preventDefault()
                        setToggleMenu(false)
                        navigate(`/search?q=${searchQuery}`)
                        setSearchQuery("")

                    }}>
                        <div className="relative flex items-center">
                            <CiSearch className="absolute left-3 text-muted" />
                            <input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-bg border border-input-border rounded-full pl-9 pr-4 py-2 text-sm placeholder:text-muted focus:outline-none focus:border-primary transition-all"
                                type="search"
                                placeholder="Ürün ara…"
                            />
                        </div>
                    </form>
                </div>

                <nav className="flex-1 overflow-y-auto">
                    <div>
                        <div className="flex items-center justify-between h-[52px] border-b border-card-border px-4">
                            <Link to="/avizeler" onClick={() => setToggleMenu(false)} className="text-sm font-semibold text-nav hover:text-primary transition-colors">
                                AVİZELER
                            </Link>
                            <button
                                onClick={() => setShowAvizeMenu(!showAvizeMenu)}
                                className={`w-8 h-8 flex items-center justify-center rounded-full transition-all duration-150 ${showAvizeMenu ? "bg-primary text-white" : "hover:bg-bg-secondary text-body"}`}
                            >
                                <MdOutlineKeyboardArrowRight className={`text-lg transition-transform duration-150 ${showAvizeMenu ? "rotate-90" : ""}`} />
                            </button>
                        </div>
                        <div className={`overflow-hidden transition-all duration-200 bg-bg-secondary ${showAvizeMenu ? "max-h-40" : "max-h-0"}`}>
                            {["LED Avizeler", "Kristal Avizeler", "Normal Avizeler"].map((sub) => (
                                <Link key={sub} to={`/avizeler/${sub.toLowerCase().replace(" ", "-")}`} onClick={() => setToggleMenu(false)} className="flex items-center gap-2 h-[44px] px-6 text-sm text-nav hover:text-primary border-b border-card-border/50 transition-colors">
                                    <span className="w-1 h-1 rounded-full bg-primary" />
                                    {sub}
                                </Link>
                            ))}
                        </div>

                    </div>

                    {[
                        { label: "GALERİ BOŞLUĞU AVİZELERİ", to: "/galeri-boslugu-avize" },
                        { label: "APLİKLER", to: "/aplikler" },
                        { label: "MASA LAMBALARI", to: "/masa-lampasi" },
                        { label: "TEKLİ SARKITLAR", to: "/tekli-sarkitlar" },
                        { label: "KAMPANYALAR", to: "/kampanyalar" },
                    ].map((item) => (
                        <Link key={item.to} to={item.to} onClick={() => setToggleMenu(false)} className="flex items-center h-[52px] px-4 text-sm font-semibold text-nav hover:text-primary hover:bg-bg-secondary border-b border-card-border transition-all duration-150">
                            {item.label}
                        </Link>
                    ))}
                    {token &&
                        <Link onClick={() => setToggleMenu(false)} to={"/admin/AdminMain"} className="flex items-center h-[52px] px-4 text-sm font-semibold text-nav hover:text-primary hover:bg-bg-secondary border-b border-card-border transition-all duration-150" >Admin</Link>
                    }
                    <Link
                        onClick={() => setToggleMenu(false)} to={"/developer"} className="flex items-center h-[52px] px-4 text-sm font-semibold text-nav hover:text-primary hover:bg-bg-secondary border-b border-card-border transition-all duration-150"
                    >
                        Geliştirici
                    </Link>
                    {token &&
                        <button onClick={LongOut} className="mt-2 w-[95%] mx-auto block bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200 shrink-0" >
                            Çıkış Yap
                        </button>
                    }
                </nav>

                <div className="px-4 py-4 border-t border-card-border bg-bg-secondary">
                    <a href="https://wa.me/905376143699"
                        target="_blank"
                        rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary-dark text-white font-semibold text-sm py-3 rounded-full transition-colors duration-200">
                        📞 +90 537 614 36 99
                    </a>
                </div>
            </div>
        </>
    );
}
export default Header;