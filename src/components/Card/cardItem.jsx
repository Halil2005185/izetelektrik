import { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { IoMdHeart } from "react-icons/io";
import { FaRegEdit } from "react-icons/fa";
import { Link } from "react-router-dom";


function CardItem({ post }) {
    const [liked, setLiked] = useState(false);

    const toggleLike = () => {
        setLiked(!liked);
    };
    return (
        <section className="relative card w-[300px] h-[380px] bg-white rounded-lg shadow-md overflow-hidden py-2 ">
            <img src={post.image} alt={post.code} className=" w-[70%] object-cover mx-auto rounded-md " />
            <div className="p-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">{post.code}</h3>
                <button onClick={toggleLike}>
                    {liked ? <IoMdHeart className="text-[40px] cursor-pointer text-red-500" /> : <CiHeart className="text-[40px] cursor-pointer " /> }
                </button>
                <Link to={`/admin/adminMain/ÜrünleriYönet/duzeltmek/${post.id}`} className="text-[25px] cursor-pointer top-2 right-2 absolute text-gray-500 hover:text-gray-700">
                    <FaRegEdit />
                </Link>
            </div>
        </section>
    );
}
export default CardItem;