import CardList from "../../components/Card/cardList";
import Pagination from "../../components/Pagination/pagination";
import { useState } from "react";
function GaleriBosluguAvize() {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageCount, setPageCount] = useState(1);
    return (
        <div>
            <h2 className="text-[30px] font-display font-bold text-center py-10">
                Galeri Boslugu Avize
            </h2>
            <CardList
                categorySlug="galeri-boslugu-avize"
                currentPage={currentPage}
                setPageCount={setPageCount}
            />
            <Pagination
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                pageCount={pageCount}
            />{" "}
        </div>
    );
}
export default GaleriBosluguAvize;
