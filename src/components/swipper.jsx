import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import izetLogo from "/images/logo1white.png";

const slides = [
  {
    image: "/images/swp.png",
    title: "Evinize Işık Katın",
    subtitle: "Lüks avize ve aydınlatma çözümleri",
    cta: "Koleksiyonu Keşfet",
    link: "/avizeler",
  },
  {
    image: "/images/backimg.webp",
    title: "Zarafeti Hissedin",
    subtitle: "El yapımı kristal avizeler & modern tasarımlar",
    cta: "Ürünleri İncele",
    link: "/avizeler/kristal-avizeler",
  },
  {
    image: "/images/avize.webp",
    title: "Işığın Sanatı",
    subtitle: "Mekanlarınıza özel aydınlatma koleksiyonu",
    cta: "Hemen Göz At",
    link: "/kampanyalar",
  },
];

const INTERVAL = 5500;

function Swipper() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [progress, setProgress] = useState(0);

  const goTo = useCallback(
    (index) => {
      if (isAnimating || index === current) return;
      setIsAnimating(true);
      setProgress(0);
      setCurrent(index);
      setTimeout(() => setIsAnimating(false), 800);
    },
    [isAnimating, current]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(next, INTERVAL);
    return () => clearInterval(timer);
  }, [next]);

  // Progress bar
  useEffect(() => {
    const start = Date.now();
    let raf;
    const tick = () => {
      const elapsed = Date.now() - start;
      setProgress(Math.min((elapsed / INTERVAL) * 100, 100));
      if (elapsed < INTERVAL) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [current]);

  return (
    <section id="hero-swiper" className="relative w-full overflow-hidden select-none">
      {/* ─── DESKTOP ─── */}
      <div className="hidden md:block relative h-[520px] lg:h-[580px] xl:h-[620px]">
        {/* Slide images */}
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-[800ms] ease-in-out"
            style={{ opacity: current === i ? 1 : 0, zIndex: current === i ? 1 : 0 }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}

        {/* Overlay gradient */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#1A1208]/85 via-[#1A1208]/50 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 z-[3] flex items-center">
          <div className="max-w-[1280px] mx-auto px-8 lg:px-12 w-full">
            <div className="max-w-xl space-y-5">
              {/* Logo badge */}
              <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 animate-slide-up">
                <img src={izetLogo} alt="İzzet Elektrik" className="h-6 w-auto" />
                <span className="text-white/80 text-xs font-medium tracking-widest uppercase">
                  İzzet Elektrik
                </span>
              </div>

              {/* Title */}
              <h1
                key={`title-${current}`}
                className="text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-white leading-tight opacity-0 animate-slide-up-d1"
              >
                {slides[current].title}
              </h1>

              {/* Subtitle */}
              <p
                key={`sub-${current}`}
                className="text-base lg:text-lg text-white/70 font-sans leading-relaxed max-w-md opacity-0 animate-slide-up-d2"
              >
                {slides[current].subtitle}
              </p>

              {/* CTA */}
              <div
                key={`cta-${current}`}
                className="opacity-0 animate-slide-up-d3"
              >
                <Link
                  to={slides[current].link}
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold text-sm px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_8px_30px_rgba(200,134,10,0.4)] hover:translate-y-[-2px] group"
                >
                  {slides[current].cta}
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[4] flex items-center gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              className="relative h-1.5 rounded-full overflow-hidden transition-all duration-500 bg-white/20"
              style={{ width: current === i ? "48px" : "20px" }}
            >
              {current === i && (
                <span
                  className="absolute inset-y-0 left-0 bg-primary rounded-full"
                  style={{ width: `${progress}%`, transition: "width 100ms linear" }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-32 h-32 z-[3] pointer-events-none">
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-primary/40 rounded-tr-lg" />
        </div>
        <div className="absolute bottom-0 left-0 w-32 h-32 z-[3] pointer-events-none">
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-primary/40 rounded-bl-lg" />
        </div>
      </div>

      {/* ─── MOBILE ─── */}
      <div className="block md:hidden relative h-[420px]">
        {/* Slide images */}
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-[800ms] ease-in-out"
            style={{ opacity: current === i ? 1 : 0, zIndex: current === i ? 1 : 0 }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#1A1208]/90 via-[#1A1208]/40 to-[#1A1208]/20" />

        {/* Content */}
        <div className="absolute inset-0 z-[3] flex flex-col items-center justify-end pb-14 px-6 text-center">
          {/* Logo */}
          <div className="mb-4 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-3 py-1.5 animate-slide-up-fast">
            <img src={izetLogo} alt="İzzet" className="h-5 w-auto" />
            <span className="text-white/70 text-[10px] font-medium tracking-widest uppercase">
              İzzet Elektrik
            </span>
          </div>

          <h2
            key={`m-title-${current}`}
            className="text-2xl font-display font-bold text-white mb-2 opacity-0 animate-slide-up-fast-d1"
          >
            {slides[current].title}
          </h2>

          <p
            key={`m-sub-${current}`}
            className="text-sm text-white/60 mb-5 max-w-[280px] opacity-0 animate-slide-up-fast-d2"
          >
            {slides[current].subtitle}
          </p>

          <Link
            key={`m-cta-${current}`}
            to={slides[current].link}
            className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300 opacity-0 animate-slide-up-fast-d3"
          >
            {slides[current].cta}
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-[4] flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              className="relative h-1 rounded-full overflow-hidden transition-all duration-500 bg-white/20"
              style={{ width: current === i ? "36px" : "14px" }}
            >
              {current === i && (
                <span
                  className="absolute inset-y-0 left-0 bg-primary rounded-full"
                  style={{ width: `${progress}%`, transition: "width 100ms linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>


    </section>
  );
}

export default Swipper;
