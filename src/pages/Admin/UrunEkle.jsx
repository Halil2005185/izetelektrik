import { useState } from "react";
import AdminSidebar from "../../components/AdminSidebar/adminSidebar";
import axios from "axios";
import { useEffect } from "react";

function UrunEkle() {
    const [name, setName] = useState("");
    const [productCode, setproductCode] = useState("");
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [categories, setCategories] = useState([]);
    const [image, setImage] = useState(null);
    const [isNew, setIsNew] = useState(false);

    useEffect(() => {
        axios
            .get(`${import.meta.env.VITE_STRAPI_URL}/api/categories`)
            .then((res) => setCategories(res.data.data))
            .catch((err) => console.log(err))
    }, []);
    console.log(categories);

    function handleCategoryChange(id) {
        if (selectedCategories.includes(id)) {
            setSelectedCategories(selectedCategories.filter(c => c !== id))
        } else {
            setSelectedCategories([...selectedCategories, id])
        }
    }

    async function handleSubmit(e) {
        try {
            e.preventDefault()
            const token = import.meta.env.VITE_API_TOKEN
            const checkCode = await axios.get(
                `${import.meta.env.VITE_STRAPI_URL}/api/products?filters[productCode][$eq]=${productCode}`
            )

            if (checkCode.data.data.length > 0) {
                alert("Bu ürün kodu zaten kullanılıyor! ❌")
                return
            }

            const formatData = new FormData()
            formatData.append("files", image)

            const imgRes = await axios.post(`${import.meta.env.VITE_STRAPI_URL}/api/upload`, formatData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            const imageId = imgRes.data[0].id

            await axios.post(`${import.meta.env.VITE_STRAPI_URL}/api/products`, {
                data: {
                    name,
                    productCode: productCode,
                    isNew,
                    categories: selectedCategories,
                    image: [imageId]

                }
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
        } catch (err) {
            console.log(err)
        }

    }
    return (
        <div className="flex">
            <AdminSidebar />
            <div className="w-[83%]  flex items-center justify-center p-4">
                <form onSubmit={handleSubmit} className="bg-[#1010100d] shadow-md w-[50%] rounded-lg px-4 py-6 flex flex-col items-center gap-4">

                    <div className="w-[80%]">
                        <label className="block text-gray-700 font-medium mb-2">Ürün Adı</label>
                        <input
                            type="text"
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="w-[80%]">
                        <label className="block text-gray-700 font-medium mb-2">Ürün Kodu</label>
                        <input
                            type="text"
                            onChange={(e) => setproductCode(e.target.value)}
                            className="w-full border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="w-[80%]">
                        <label className="block text-gray-700 font-medium mb-2">Kategoriler</label>
                        <div className="flex flex-wrap gap-3">
                            {categories.map(cat => (
                                <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        onChange={() => handleCategoryChange(cat.id)}
                                    />
                                    <span className="capitalize">{cat.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="w-[80%]">
                        <label className="block text-gray-700 font-medium mb-2">Resim</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                            className="w-full border border-gray-300 rounded-md py-2 px-4"
                        />
                    </div>

                    <label className="w-[80%] flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            onChange={(e) => setIsNew(e.target.checked)}
                        />
                        <span>Yeni Ürün (YENİ etiketi)</span>
                    </label>

                    <button
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md"
                    >
                        Ürün Ekle
                    </button>
                </form>
            </div>
        </div>
    );
}
export default UrunEkle;
