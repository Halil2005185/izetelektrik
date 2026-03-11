import { Link } from "react-router-dom";

const categories = [
    { label: "Avizeler", to: "/avizeler" },
    { label: "Galeri Boşluğu Avizeleri", to: "/galeri-boslugu-avize" },
    { label: "Aplikler", to: "/aplikler" },
    { label: "Masa Lambaları", to: "/masa-lampasi" },
    { label: "Lambaderler", to: "/lamaderler" },
    { label: "Plafonyerler", to: "/plafonyerler" },
    { label: "Tekli Sarkıtlar", to: "/tekli-sarkitlar" },
];

function LinksNav() {
    return (
        <section className="w-full border-b border-card-border bg-white sticky top-0 z-[100] shadow-sm">
            <div className="max-w-[1280px] mx-auto px-4 py-0 flex items-center overflow-x-auto gap-1 scrollbar-hide">
                {categories.map((cat) => (
                    <Link
                        key={cat.to}
                        to={cat.to}
                        className="whitespace-nowrap shrink-0 text-[13px] font-medium text-nav hover:text-primary border-b-2 border-transparent hover:border-primary px-3 py-3.5 transition-all duration-150"
                    >
                        {cat.label.toUpperCase()}
                    </Link>
                ))}
            </div>
        </section>
    );
}
export default LinksNav;
