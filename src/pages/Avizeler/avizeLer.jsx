import CardList from "../../components/Card/cardList";
import Pagination from "../../components/Pagination/pagination";
import { useState } from "react";

function Avizeler() {
    const [currentPage, setCurrentPage] = useState(1)
    const [pageCount, setPageCount] = useState(1)

    return (
        <div className="min-h-screen bg-bg text-body font-sans">
            <h2 className="text-[30px] font-display font-bold text-center py-10">AVİZELER</h2>
            <CardList
                categorySlug="avizeler"
                currentPage={currentPage}
                setPageCount={setPageCount}
            />
            <Pagination
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                pageCount={pageCount}
            />
        </div>
    )
}
export default Avizeler;