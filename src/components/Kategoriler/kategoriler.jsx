import { Link } from "react-router-dom";
import avize from "/images/avize.webp"
import avizeIcon from "/images/avizeIcon.png"
import aplikDuvar from "/images/aplik-duvar.webp"
import apliklerIcon from "/images/apliklerIcon.png"
import Lambader from "/images/Lambader.webp"
import lambaderIcon from "/images/lambaderIcon.png"
import topluAvize from "/images/topluAvize.webp"
import plafonyerIcon from "/images/plafonyerIcon.png"
import sarkitAvize from "/images/sarkitAvize.webp"
import tekliIcon from "/images/tekliIcon.png"

const categories = [
    {
        slug: "avizeler",
        to: "/avizeler",
        label: "Avizeler",
        sub: "Klasik / Modern",
        image: avize,
        icon: avizeIcon,
    },
    {
        slug: "aplikler",
        to: "/aplikler",
        label: "Aplikler",
        sub: "Duvar Aydınlatma",
        image: aplikDuvar,
        icon: apliklerIcon,
    },
    {
        slug: "lambaderler",
        to: "/lamaderler",
        label: "Lambaderler",
        sub: "Modern Tasarım",
        image: Lambader,
        icon: lambaderIcon,
    },
    {
        slug: "toplu-avize",
        to: "/avizeler",
        label: "Toplu Avizeler",
        sub: "Klasik / Modern",
        image: topluAvize,
        icon: plafonyerIcon,
    },
    {
        slug: "sarkit-avize",
        to: "/tekli-sarkitlar",
        label: "Sarkit Avizeler",
        sub: "Tekli / Çoklu",
        image: sarkitAvize,
        icon: tekliIcon,
    },
];

function Kategoriler() {
    return (
        <section className="w-[90%] max-w-[1280px] mx-auto py-16">
            {/* Section Header */}
            <div className="mb-10">
                <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-1">Koleksiyonlar</p>
                <h2 className="font-display font-bold text-3xl text-heading leading-tight">Kategoriler</h2>
                <p className="text-muted text-sm mt-1">Ne Taksak Yakışıyor</p>
            </div>

            {/* Grid */}
            <div className="flex flex-wrap justify-center gap-4">
                {categories.map((cat) => (
                    <Link
                        key={cat.slug}
                        to={cat.to}
                        className="group relative w-[240px] h-[370px] rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                    >
                        <img
                            src={cat.image}
                            alt={cat.label}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end gap-3">
                            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-1.5 shrink-0">
                                <img src={cat.icon} alt="" className="w-[36px] h-[36px] object-contain" />
                            </div>
                            <div>
                                <p className="text-white font-bold text-base leading-tight">{cat.label}</p>
                                <p className="text-white/70 text-xs mt-0.5">{cat.sub}</p>
                            </div>
                        </div>

                        {/* Hover badge */}
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <span className="bg-primary text-white text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full uppercase">
                                İncele →
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
export default Kategoriler;