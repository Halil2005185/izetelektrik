import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";

function Pagination() {
    return (
        <div className="flex justify-center items-center  mt-10 py-4 ">
            <MdKeyboardArrowLeft className="text-[25px] cursor-pointer " />
            <button className="px-4 py-2 mx-1 text-white bg-nav-hover  rounded-md">1</button>
            <button className="px-4 py-2 mx-1  rounded">2</button>
            <button className="px-4 py-2 mx-1 rounded">3</button>
            <MdKeyboardArrowRight className="text-[25px] cursor-pointer " />
        </div>
    );
}
export default Pagination;