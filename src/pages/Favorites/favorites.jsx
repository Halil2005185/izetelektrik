import { useState } from "react"
import CardItem from "../../components/Card/cardItem"

function Favorites() {
    const [favorites, setFavorites] = useState(() => {
        return JSON.parse(localStorage.getItem("favorites") || "[]")
    })

    return (
        <div className="min-h-screen bg-bg">
            <h2 className="text-[30px] font-display font-bold text-center py-10">
                Favorilerim ❤️
            </h2>

            {favorites.length > 0 ? (
                <div className="flex flex-wrap justify-center gap-6 w-[90%] mx-auto pb-10">
                    {favorites.map(product => (
                        <CardItem
                            key={product.id}
                            post={product}
                            onUnlike={() => {
                                setFavorites(favorites.filter(item => item.id !== product.id))
                            }}
                        />))}
                </div>
            ) : (
                <p className="text-center text-muted text-lg">
                    Henüz favori ürün eklemediniz
                </p>
            )}
        </div>
    )
}
export default Favorites