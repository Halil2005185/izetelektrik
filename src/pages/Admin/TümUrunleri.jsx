import AdminSidebar from "../../components/AdminSidebar/adminSidebar";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function TumUrunleri() {
    const [product, setproduct] = useState([])
    const [searchQuery, setSearchQuery] = useState("")
    const navigate = useNavigate()

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_STRAPI_URL}/api/products?populate=*`)
            .then(res => setproduct(res.data.data))
            .catch(err => console.log(err))
    }, [])
    console.log(product);


    async function handleDelete(documentId) {
        const token = import.meta.env.VITE_API_TOKEN
        await axios.delete(`${import.meta.env.VITE_STRAPI_URL}/api/products/${documentId}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
        setproduct(product.filter(p => p.documentId !== documentId))
    }

    return (
        <div className="flex">
            <AdminSidebar />
            <div className="w-[83%] ml-auto p-4 flex flex-col">
                <h1 className="text-2xl font-bold mb-4">Tüm Ürünler</h1>

                <input
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Ürün kodu ile ara..."
                    className="border border-gray-300 rounded-md py-2 px-4 mb-4 w-[300px]"
                />

                <table className="w-full border-collapse">
                    <thead className="bg-primary text-white">
                        <tr>
                            <th className="py-3 px-4 text-left">Resim</th>
                            <th className="py-3 px-4 text-left">Ürün Kodu</th>
                            <th className="py-3 px-4 text-left">Ürün Adı</th>
                            <th className="py-3 px-4 text-left">Kategoriler</th>
                            <th className="py-3 px-4 text-left">Yeni</th>
                            <th className="py-3 px-4 text-left">İşlemler</th>
                        </tr>
                    </thead>
                    <tbody>
                        {product.filter(item =>
                            item.productCode?.includes(searchQuery)
                        ).map((item) => (
                            <tr key={item.id} className="border-b hover:bg-gray-50">
                                <td className="py-3 px-4">
                                    <img
                                        src={`${import.meta.env.VITE_STRAPI_URL}${item.image[0]?.url}`}
                                        width={50}
                                        className="rounded-md"
                                    />
                                </td>
                                <td className="py-3 px-4">{item.productCode}</td>
                                <td className="py-3 px-4">{item.name}</td>
                                <td className="py-3 px-4">
                                    {item.categories.map((cat) => cat.name).join(", ")}
                                </td>
                                <td className="py-3 px-4">{item.isNew ? "YENİ ✅" : "-"}</td>
                                <td className="py-3 px-4 flex gap-2">
                                    <button
                                        onClick={() => navigate(`/admin/adminMain/ÜrünleriYönet/duzeltmek/${item.documentId}`)}
                                        className="bg-yellow-400 text-white py-1 px-3 rounded-md"
                                    >
                                        Düzenle
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.documentId)}
                                        className="bg-red-500 text-white py-1 px-3 rounded-md"
                                    >
                                        Sil
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TumUrunleri;