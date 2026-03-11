function AdminLogin() {
    return (
        <div className="my-20 bg-[var(--color-bg-secondary)] w-[90%]   md:w-[50%] mx-auto shadow-md h-[500px] rounded-md ">
            <h2 className="text-[30px] font-display font-bold text-center py-10">Admin Girişi</h2>
            <form className="w-[90%]  md:w-[60%] mx-auto flex flex-col gap-5 " >
                <div className="flex flex-col gap-2">
                    <label htmlFor="username"  >Kullanıcı Adı</label>
                    <input type="text" id="username" className="py-1 px-3 rounded-md" />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="password">Şifre</label>
                    <input type="password" id="password" className="py-1 px-3 rounded-md" />
                </div>
                <button className="bg-[var(--color-primary)] text-white py-2 px-4 rounded-md">Giriş Yap</button>
            </form>
        </div>
    )
}
export default AdminLogin