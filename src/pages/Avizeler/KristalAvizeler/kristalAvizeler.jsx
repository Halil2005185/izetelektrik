import { useState } from "react";
import CardList from "../../../components/Card/cardList";
import Pagination from "../../../components/Pagination/pagination";

function KristalAvizeler() {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageCount, setPageCount] = useState(1);

    return (
        <div>
            <CardList
                categorySlug="kristal-avizeler"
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
export default KristalAvizeler;
