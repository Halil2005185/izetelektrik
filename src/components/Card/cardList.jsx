import CardItem from "./cardItem";
import { useState, useEffect } from "react"
import axios from "axios"
import { Link } from "react-router-dom"

function CardList({ categorySlug, currentPage, setPageCount }) {
    const [products, setProducts] = useState([])

    useEffect(() => {
        const url = categorySlug
            ? `${import.meta.env.VITE_STRAPI_URL}/api/products?populate=*&filters[categories][slug][$eq]=${categorySlug}&pagination[page]=${currentPage}&pagination[pageSize]=20&sort=createdAt:desc`
            : `${import.meta.env.VITE_STRAPI_URL}/api/products?populate=*&pagination[page]=${currentPage}&pagination[pageSize]=20&sort=createdAt:desc`

        axios.get(url)
            .then(res => {
                setProducts(res.data.data)
                setPageCount(res.data.meta.pagination.pageCount)
            })
            .catch(err => {
                // console.log(err)
            })
    }, [categorySlug, currentPage, setPageCount])

    return (
        <section className="w-[90%] max-w-[1280px] mx-auto py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                <div>
                    <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-1">Koleksiyonumuz</p>
                    <h2 className="font-display font-bold text-3xl text-heading leading-tight">Öne Çıkan Ürünler</h2>
                </div>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark border border-primary/30 hover:border-primary px-4 py-2 rounded-full transition-all duration-200 self-start sm:self-auto"
                >
                    Tüm Ürünler <span>→</span>
                </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
                {products.map((product, index) => (
                    <CardItem key={`${product.id}-${index}`} post={product} />
                ))}
            </div>
        </section>
    );
}
export default CardList;