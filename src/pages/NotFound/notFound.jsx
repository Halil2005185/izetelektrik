import { Link } from "react-router-dom"

function NotFound() {
    return <section className="flex items-center justify-center w-full h-[70dvh] " >
        <div className="flex flex-col items-center justify-center">
            <p>Aradiginiz sahifiya bulunmadi </p>
            <Link to={"/"}>Ana Sahife</Link>
        </div>
    </section>
}
export default NotFound