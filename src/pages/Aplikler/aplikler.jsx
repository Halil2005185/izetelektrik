import CardList from "../../components/Card/cardList";
import { useState } from "react"
import Pagination from "../../components/Pagination/pagination"
function Aplikler() {
    const [currentPage, setCurrentPage] = useState(1)
    const [pageCount, setPageCount] = useState(1)
    return (
        <div>
            <h2 className="text-[30px] font-display font-bold text-center py-10">Aplikler</h2>
            <CardList
                categorySlug="aplikler"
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
export default Aplikler;