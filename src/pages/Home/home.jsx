import { useState } from "react"
import LinksNav from "../../components/linksNav";
import CardList from "../../components/Card/cardList";
import Kategorilet from "../../components/Kategoriler/kategoriler";
import Swipper from "../../components/swipper";
import Pagination from "../../components/Pagination/pagination";

function Home() {
    const [currentPage, setCurrentPage] = useState(1)
    const [pageCount, setPageCount] = useState(1)

    return (
        <div className="max-w-full">
            <Swipper />
            <LinksNav />
            <CardList currentPage={currentPage} setPageCount={setPageCount} />
            <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} pageCount={pageCount} />
            <Kategorilet />
        </div>
    );
}
export default Home;