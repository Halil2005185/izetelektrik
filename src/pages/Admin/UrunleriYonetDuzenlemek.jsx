import AdminSidebar from "../../components/AdminSidebar/adminSidebar";
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function UrunleriYonetDuzenlemek() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [name, setName] = useState("");
    const [productCode, setproductCode] = useState("");
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [categories, setCategories] = useState([]);
    const [currentImage, setCurrentImage] = useState(null);
    const [image, setImage] = useState(null);
    const [isNew, setIsNew] = useState(false);

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_STRAPI_URL}/api/categories`)
            .then(res => setCategories(res.data.data))
            .catch(err => console.log(err))

        axios.get(`${import.meta.env.VITE_STRAPI_URL}/api/products/${id}?populate=*`)
            .then(res => {
                const item = res.data.data
                setName(item.name)
                setproductCode(item.code)
                setIsNew(item.isNew)
                setCurrentImage(item.image[0])
                setSelectedCategories(item.categories.map(c => c.id))
            })
            .catch(err => console.log(err))
    }, [id])

    function handleCategoryChange(catId) {
        if (selectedCategories.includes(catId)) {
            setSelectedCategories(selectedCategories.filter(c => c !== catId))
        } else {
            setSelectedCategories([...selectedCategories, catId])
        }
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const token = import.meta.env.VITE_API_TOKEN
        try {
            let imageId = currentImage?.id

            if (image) {
                const formData = new FormData()
                formData.append("files", image)
                const imgRes = await axios.post(`${import.meta.env.VITE_STRAPI_URL}/api/upload`, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                imageId = imgRes.data[0].id
            }

            await axios.put(`${import.meta.env.VITE_STRAPI_URL}/api/products/${id}`, {
                data: {
                    name,
                    productCode: productCode,
                    isNew,
                    categories: selectedCategories,
                    image: [imageId]
                }
            }, {
                headers: { Authorization: `Bearer ${token}` }
            })

            navigate("/admin/adminMain/TümÜrünleri")
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <div className="flex">
            <AdminSidebar />
            <div className="w-[83%] flex items-center justify-center p-4">
                <form onSubmit={handleSubmit} className="bg-[#1010100d] shadow-md w-[50%] rounded-lg px-4 py-6 flex flex-col items-center gap-4">

                    <div className="w-[80%]">
                        <label className="block text-gray-700 font-medium mb-2">Ürün Adı</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="w-[80%]">
                        <label className="block text-gray-700 font-medium mb-2">Ürün Kodu</label>
                        <input
                            type="text"
                            value={productCode}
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
                                        checked={selectedCategories.includes(cat.id)}
                                        onChange={() => handleCategoryChange(cat.id)}
                                    />
                                    <span className="capitalize">{cat.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {currentImage && (
                        <div className="w-[80%]">
                            <label className="block text-gray-700 font-medium mb-2">Mevcut Resim</label>
                            <img
                                src={`${import.meta.env.VITE_STRAPI_URL}${currentImage.url}`}
                                width={80}
                                className="rounded-md"
                            />
                        </div>
                    )}

                    <div className="w-[80%]">
                        <label className="block text-gray-700 font-medium mb-2">Yeni Resim (opsiyonel)</label>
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
                            checked={isNew}
                            onChange={(e) => setIsNew(e.target.checked)}
                        />
                        <span>Yeni Ürün (YENİ etiketi)</span>
                    </label>

                    <button
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md"
                    >
                        Güncelle
                    </button>
                </form>
            </div>
        </div>
    );
}

export default UrunleriYonetDuzenlemek;