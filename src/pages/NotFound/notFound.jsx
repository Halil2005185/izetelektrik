import { Link } from "react-router-dom";

function NotFound() {
    return (
        <section className="flex items-center justify-center w-full min-h-[80dvh] bg-bg">
            <div className="flex flex-col items-center text-center px-6 select-none">
                {/* 404 big text */}
                <h2 className="font-display font-bold text-[7rem] leading-none tracking-tighter text-primary opacity-20 mb-2">
                    404
                </h2>

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-accent/20 text-primary flex items-center justify-center mb-5 -mt-4 border border-card-border shadow-card">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>

                <h1 className="font-display text-2xl font-bold text-heading mb-2">
                    Sayfa Bulunamadı
                </h1>
                <p className="text-sm text-muted max-w-xs mb-8">
                    Aradığınız sayfa mevcut değil ya da taşınmış olabilir.
                </p>

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-primary hover:bg-primary-dark shadow-card hover:shadow-card-hover transition-all duration-200"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Ana Sayfaya Dön
                </Link>
            </div>
        </section>
    );
}
export default NotFound;