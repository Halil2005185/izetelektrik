import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
function AdminLogin() {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setpassword] = useState("")
    async function hadleLoginForm(e) {
        e.preventDefault()
        try {
            const res = await axios.post(`${import.meta.env.VITE_STRAPI_URL}/admin/login`, {
                email,
                password
            })
            localStorage.setItem("adminToken", res.data.data.token)
            setTimeout(() => {
                navigate("/admin/adminMain")
            }, 2000);
        } catch (err) {
            console.log(err);
        }

    }
    return (
        <div className="my-20 bg-[var(--color-bg-secondary)] w-[90%]   md:w-[50%] mx-auto shadow-md h-[500px] rounded-md " >
            <h2 className="text-[30px] font-display font-bold text-center py-10">Admin Girişi</h2>
            <form onSubmit={hadleLoginForm} className="w-[90%]  md:w-[60%] mx-auto flex flex-col gap-5 " >
                <div className="flex flex-col gap-2">
                    <label htmlFor="username"  >Kullanıcı Adı</label>
                    <input onChange={(e) => setEmail(e.target.value)} type="text" id="username" className="py-1 px-3 rounded-md" />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="password">Şifre</label>
                    <input onChange={(e) => setpassword(e.target.value)} type="password" id="password" className="py-1 px-3 rounded-md" />
                </div>
                <button type="submit" className="bg-[var(--color-primary)] text-white py-2 px-4 rounded-md">Giriş Yap</button>
            </form>
        </div >
    )
}
export default AdminLogin