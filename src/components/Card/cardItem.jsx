import { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { IoMdHeart } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa6";
import { Link } from "react-router-dom";

function CardItem({ post, onUnlike }) {
    const [liked, setLiked] = useState(() => {
        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")
        return favorites.some(item => item.id === post.id)
    })
    const toggleLike = (e) => {
        e.preventDefault()
        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")

        if (liked) {
            const newFavorites = favorites.filter(item => item.id !== post.id)
            localStorage.setItem("favorites", JSON.stringify(newFavorites))
            if (onUnlike) onUnlike()
        } else {
            localStorage.setItem("favorites", JSON.stringify([...favorites, post]))
        }

        setLiked(!liked)
    }
    console.log(post);

    function SendImageToWhatsApp(ImageUrl) {
        const phone = "905376143699";
        const message = `merhaba Urunun fiyati nekadar ${new URL(ImageUrl, window.location.origin).href}`
        const Url = `https://wa.me/${phone}/?text=${encodeURIComponent(message)}`
        window.open(Url, "_blank", "noopener,noreferrer")
    }

    return (
        <section className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-card-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 w-[300px]">
            <div className="relative overflow-hidden bg-bg-secondary h-[260px] flex items-center justify-center">
                <img
                    src={post?.imageUrl}
                    alt={post.name}
                    className="w-[85%] h-[85%] object-contain  transition-transform duration-500 group-hover:scale-105"
                />
                <button
                    onClick={toggleLike}
                    className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm border border-card-border shadow-sm hover:bg-white transition-all duration-200"
                    aria-label="Beğen"
                >
                    {liked
                        ? <IoMdHeart className="text-[20px] text-red-500" />
                        : <CiHeart className="text-[20px] text-body" />
                    }
                </button>

                {post.isNew && (
                    <span className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold tracking-wider px-2 py-1 rounded-full uppercase">
                        Yeni
                    </span>
                )}
            </div>

            <div className="flex flex-col gap-2 p-4 flex-1">
                <h3 className="text-sm font-semibold text-heading leading-snug line-clamp-2">
                    {post.name}
                </h3>
                <div className="flex justify-between items-center">
                    <p className="text-muted font-bold text-xs ">Ürün Kodu :</p>
                    <p className="text-xs text-muted">{post.productCode}</p>
                </div>
                <p className="text-xs text-muted">
                    {post.categories?.map(cat => cat.name).join(" · ")}
                </p>

                <div className="flex items-center justify-between mt-auto pt-3 border-t border-card-border">
                    <span className="text-primary font-bold text-base">Fiyat Al</span>
                    <Link
                        to={`/avizeler`}
                        className="text-[20px] font-semibold p-2  rounded-full bg-primary text-white hover:bg-primary-dark transition-colors duration-200"
                    >
                        <FaWhatsapp onClick={() => SendImageToWhatsApp(post?.imageUrl)} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
export default CardItem;