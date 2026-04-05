import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa6";
import { Link } from "react-router-dom";
import izetLogo from "/images/logo1white.png"

function Footer() {
    const d = new Date();
    let year = d.getFullYear();


    return (
        <footer className="bg-footer text-footer-text font-sans">
            {/* Top bar */}
            <div className="border-b  border-footer-border">
                <div className="max-w-[1280px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <Link to="/">
                        <img
                            src={izetLogo}
                            alt="İzet Elektrik Logo"
                            className="w-[250px] h-[100px] object-contain brightness-90 contrast-125"
                        />
                    </Link>
                    <div className="flex items-center gap-4">
                        <p className="text-footer-muted text-sm">Bizi Takip Edin</p>

                        <a
                            aria-label="WhatsApp"
                            href="https://wa.me/905376143699"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 flex items-center justify-center rounded-full border border-footer-border text-footer-text hover:bg-primary hover:border-primary hover:text-white transition-all duration-200 text-lg"
                        >
                            <FaWhatsapp />
                        </a>
                        <a
                            href="#"
                            className="w-10 h-10 flex items-center justify-center rounded-full border border-footer-border text-footer-text hover:bg-primary hover:border-primary hover:text-white transition-all duration-200 text-lg"
                            aria-label="Instagram"
                        >
                            <FaInstagram />
                        </a>
                        <a
                            href="#"
                            className="w-10 h-10 flex items-center justify-center rounded-full border border-footer-border text-footer-text hover:bg-primary hover:border-primary hover:text-white transition-all duration-200 text-lg"
                            aria-label="Facebook"
                        >
                            <FaFacebook />
                        </a>
                    </div>
                </div>
            </div>

            {/* Links */}
            <div className="max-w-[1280px] mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-10">
                <div>
                    <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-4">Kurumsal</h3>
                    <ul className="flex flex-col gap-2.5">
                        {["Hakkımızda", "Mağazalar", "İletişim", "E-Katalog"].map((item) => (
                            <li key={item}>
                                <Link to="/hakkimizda" className="text-sm text-footer-muted hover:text-footer-link transition-colors duration-150">
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-4">Kategoriler</h3>
                    <ul className="flex flex-col gap-2.5">
                        {[
                            { label: "Avizeler", to: "/avizeler" },
                            { label: "Galeri Boşluğu", to: "/galeri-boslugu-avize" },
                            { label: "Aplikler", to: "/aplikler" },
                            { label: "Masa Lambaları", to: "/masa-lampasi" },
                            { label: "Tekli Sarkıtlar", to: "/tekli-sarkitlar" },
                            { label: "Kampanyalar", to: "/kampanyalar" },
                        ].map((link) => (
                            <li key={link.label}>
                                <Link to={link.to} className="text-sm text-footer-muted hover:text-footer-link transition-colors duration-150">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-4">Önemli Bilgiler</h3>
                    <ul className="flex flex-col gap-2.5">
                        {[
                            { label: "Gizlilik Politikası", to: "/gizlilik" },
                            { label: "Kullanım Koşulları", to: "/kullanim" },
                        ].map((link) => (
                            <li key={link.label}>
                                <Link to={link.to} className="text-sm text-footer-muted hover:text-footer-link transition-colors duration-150">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col gap-3">
                    <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-4">Bize Ulaşın</h3>
                    <p className="text-footer-link font-bold text-xl mb-1 hidden sm:block">+905376143699</p>
                    <p className="text-footer-muted text-sm">Hafta içi 09:00 – 18:00</p>
                    <a
                        href="https://wa.me/905376143699"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden xl:flex items-center gap-2 bg-bg-secondary hover:bg-card-hover border border-card-border rounded-full px-4 py-2 text-sm font-semibold text-heading transition-all duration-200"
                    >
                        <span className="text-primary">📞</span> Hemen ara
                    </a>

                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-footer-border">
                <div className="max-w-[1280px] mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p className="text-footer-muted text-xs">© {year} İzet Elektrik. Tüm hakları saklıdır.</p>
                    <p className="text-footer-muted text-xs">Aydınlatma & Dekorasyon Uzmanı</p>
                </div>
            </div>
        </footer>
    );
}
export default Footer;