import CardItem from "./cardItem";
import { useEffect, useRef } from "react"
import allProducts from "../../data/products"
import { Link } from "react-router-dom"

const PAGE_SIZE = 20

function CardList({ categorySlug, currentPage, setPageCount }) {
    const sectionRef = useRef(null)
    const previousPage = useRef(currentPage)

    const filtered = categorySlug
        ? allProducts.filter(product => product.categories.some(cat => cat.slug === categorySlug))
        : allProducts
    const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
    const products = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

    useEffect(() => {
        setPageCount(pageCount)
    }, [pageCount, setPageCount])

    // Sayfa değişince ürün listesinin başına kaydır (ilk açılışta değil)
    useEffect(() => {
        if (previousPage.current === currentPage) return
        previousPage.current = currentPage
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, [currentPage])

    return (
        <section ref={sectionRef} className="w-[90%] max-w-[1280px] mx-auto py-16 scroll-mt-6 lg:scroll-mt-20">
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