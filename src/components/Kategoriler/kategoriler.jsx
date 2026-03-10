function kategoriler() {
    return <section className="w-[80%] mx-auto py-8 flex flex-col gap-2 " >
        <h2 className="font-bold text-[30px] " >Kategoriler</h2>
        <p className="text-[14px] text-[var(--color-text-gray)] " >Ne Taksak Yakışıyor</p>
        <div className="flex items-center justify-center gap-4 flex-wrap transition-all duration-150 " >
            {/* AVIZE CARD */}
            <div className="hover:bg-black rounded-md relative " >
                <img src="../../public/images/avize.webp" alt="" className="w-[260px] h-[394px] object-cover rounded-md hover:opacity-80 " />
                <div className="w-[90%] left-[50%] -translate-x-[50%] absolute bottom-2 flex gap-2">
                    <img src="../../public/images/avizeIcon.png" alt="" className="w-[50px]" />
                    <div className="flex flex-col gap-1" >
                        <p className="text-white font-bold">Avizeler</p>
                        <p className="text-white">Klasik / Modern</p>
                    </div>
                </div>
            </div>
            {/* APLİK DUVAR CARD */}
            <div className="hover:bg-black rounded-md relative " >
                <img src="../../public/images/aplik-duvar.webp" alt="" className="w-[260px] h-[394px] object-cover rounded-md hover:opacity-80 " />
                <div className="w-[90%] left-[50%] -translate-x-[50%] absolute bottom-2 flex gap-2">
                    <img src="../../public/images/apliklerIcon.png" alt="" className="w-[50px]" />
                    <div className="flex flex-col gap-1" >
                        <p className="text-white font-bold">Aplik</p>
                        <p className="text-white">Klasik / Modern</p>
                    </div>
                </div>
            </div>
            {/* LAMBADER CARD */}
            <div className="hover:bg-black rounded-md relative " >
                <img src="../../public/images/Lambader.webp" alt="" className="w-[260px] h-[394px] object-cover rounded-md hover:opacity-80 " />
                <div className="w-[90%] left-[50%] -translate-x-[50%] absolute bottom-2 flex gap-2">
                    <img src="../../public/images/lambaderIcon.png" alt="" className="w-[50px]" />
                    <div className="flex flex-col gap-1" >
                        <p className="text-white font-bold">Lambader</p>
                        <p className="text-white">Klasik / Modern</p>
                    </div>
                </div>
            </div>
            {/* TOPLU AVIZE CARD */}
            <div className="hover:bg-black rounded-md relative " >
                <img src="../../public/images/topluAvize.webp" alt="" className="w-[260px] h-[394px] object-cover rounded-md hover:opacity-80 " />
                <div className="w-[90%] left-[50%] -translate-x-[50%] absolute bottom-2 flex gap-2">
                    <img src="../../public/images/plafonyerIcon.png" alt="" className="w-[50px]" />
                    <div className="flex flex-col gap-1" >
                        <p className="text-white font-bold">Toplu Avizeler</p>
                        <p className="text-white">Klasik / Modern</p>
                    </div>
                </div>
            </div>
                {/* SARKIT AVIZE CARD */}
            <div className="hover:bg-black rounded-md relative " >
                <img src="../../public/images/sarkitAvize.webp" alt="" className="w-[260px] h-[394px] object-cover rounded-md hover:opacity-80 " />
                <div className="w-[90%] left-[50%] -translate-x-[50%] absolute bottom-2 flex gap-2">
                    <img src="../../public/images/tekliIcon.png" alt="" className="w-[50px]" />
                    <div className="flex flex-col gap-1" >
                        <p className="text-white font-bold">Sarkit Avizeler</p>
                        <p className="text-white">Klasik / Modern</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
}
export default kategoriler;