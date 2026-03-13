import { useState } from "react";
import CardList from "../../components/Card/cardList";
import Pagination from "../../components/Pagination/pagination";
function Lamaderler() {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageCount, setPageCount] = useState(1);
    return (
        <div>
            <h2 className="text-[30px] font-display font-bold text-center py-10">
                Lamaderler
            </h2>
            <CardList
                categorySlug="lamaderler"
                currentPage={currentPage}
                setPageCount={setPageCount}
            />
            <Pagination
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                pageCount={pageCount}
            />
        </div>
    );
}
export default Lamaderler;
