import { useSearchParams } from "react-router-dom"
import allProducts from "../../data/products"
import CardItem from "../../components/Card/cardItem"
function Search() {
    const [searchParams] = useSearchParams()
    const query = searchParams.get("q") || ""
    const term = query.trim().toLocaleLowerCase("tr")
    const products = allProducts.filter(product =>
        [product.name, product.productCode, ...product.categories.map(cat => cat.name)]
            .some(text => text.toLocaleLowerCase("tr").includes(term))
    )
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