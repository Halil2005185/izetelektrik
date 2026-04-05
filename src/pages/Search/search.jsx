import { useSearchParams } from "react-router-dom"
import { useState, useEffect } from "react"
import axios from "axios"
import CardItem from "../../components/Card/cardItem"
function Search() {
    const [searchParams] = useSearchParams()
    const query = searchParams.get("q")
    const [products, setProducts] = useState([])
    useEffect(() => {
        axios.get(`${import.meta.env.VITE_STRAPI_URL}/api/products?populate=*&filters[name][$containsi]=${query}`)
            .then(res => setProducts(res.data.data))
            .catch(err => {
                // console.log(err)
            })
    }, [query])
    return (
        <div className="min-h-screen bg-bg">
            <h2 className="text-2xl font-bold text-center py-10">
                "{query}" için sonuçlar
            </h2>
            <div className="flex flex-wrap justify-center gap-6 w-[90%] mx-auto">
                {products.length > 0
                    ? products.map(product => (
                        <CardItem key={product.id} post={product} />
                    ))
                    : <p>Sonuç bulunamadı</p>
                }
            </div>
        </div>
    )
}
export default Search