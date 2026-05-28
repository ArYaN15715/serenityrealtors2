import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

interface HeroSectionProps {
  onGetOptions: () => void;
}

const TRUST_SIGNALS = [
  { icon: "✓", text: "5.0 Rated Property Consultancy" },
  { icon: "✓", text: "RERA-Approved Projects" },
  { icon: "✓", text: "Expert Negotiation Support" },
  { icon: "✓", text: "Pune West Specialists" },
];

const GLASS_STATS = [
  { value: "200+", label: "Happy Families", icon: "🏡" },
  { value: "5.0", label: "Google Rating", icon: "⭐" },
  { value: "50+", label: "RERA Projects", icon: "🏛" },
];

export function HeroSection({ onGetOptions }: HeroSectionProps) {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setParallaxY(Math.min(window.scrollY * 0.25, 60));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToProperties = () => {
    document
      .querySelector("#properties")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      data-ocid="hero.section"
      className="relative w-full overflow-hidden"
      style={{ minHeight: "100dvh" }}
      aria-label="Hero — Serenity Realtors"
    >
      {/* Cinematic background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/assets/generated/hero-serenity-pune.dim_1400x900.jpg"
          alt="Premium luxury property in Pune West"
          className="w-full h-full object-cover animate-hero-zoom"
          style={{
            transformOrigin: "center center",
            transform: `translateY(${parallaxY}px) scale(1.1)`,
          }}
        />
        {/* Navy gradient overlay — deep and luxury */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.75) 40%, rgba(27,58,107,0.55) 70%, rgba(10,22,40,0.4) 100%)",
          }}
        />
        {/* Architectural grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Bottom gradient fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(10,22,40,0.6) 100%)",
          }}
        />
      </div>

      {/* Ambient glow accents */}
      <div
        className="absolute top-1/4 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)",
          transform: "translateX(50%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(46,109,180,0.12) 0%, transparent 70%)",
          transform: "translateX(-50%)",
        }}
        aria-hidden="true"
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center min-h-[100dvh] pt-24 pb-16 gap-8 lg:gap-16">
        {/* Left: Text content */}
        <div className="flex-1 max-w-2xl w-full">
          {/* Badge */}
          <div
            className="animate-stagger-1 inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider uppercase"
            style={{
              background: "rgba(201,168,76,0.12)",
              border: "1px solid rgba(201,168,76,0.35)",
              color: "#C9A84C",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse flex-shrink-0" />
            Pune West's Premium Property Advisory
          </div>

          {/* Headline with staggered word reveal */}
          <h1
            className="font-display font-bold text-white leading-[1.1] mb-5"
            style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)" }}
          >
            <span className="block overflow-hidden">
              <span
                className="inline-block animate-stagger-1"
                style={{ animationDelay: "0.15s" }}
              >
                Find Your Dream Property
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="inline-block animate-stagger-2"
                style={{
                  background:
                    "linear-gradient(90deg, #C9A84C 0%, #e8d08a 50%, #C9A84C 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animationDelay: "0.35s",
                }}
              >
                With Peace of Mind
              </span>
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="animate-stagger-3 text-white/75 text-base sm:text-lg leading-relaxed mb-8 max-w-xl"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Helping families and investors across Pune West discover premium
            homes, plots, and RERA-approved projects through trusted
            consultation and expert guidance.
          </p>

          {/* CTAs */}
          <div className="animate-stagger-4 flex flex-col sm:flex-row gap-3 mb-8">
            <button
              type="button"
              onClick={scrollToProperties}
              data-ocid="hero.explore_properties_button"
              className="btn-shimmer flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_8px_32px_rgba(201,168,76,0.35)]"
              style={{
                background: "linear-gradient(135deg, #C9A84C 0%, #e0c26a 100%)",
                color: "#0A1628",
                minHeight: "auto",
                minWidth: "auto",
              }}
            >
              <span>Explore Properties</span>
              <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              onClick={onGetOptions}
              data-ocid="hero.book_consultation_button"
              className="btn-shimmer flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base transition-all duration-300 hover:bg-white/15 active:scale-95"
              style={{
                border: "1.5px solid rgba(255,255,255,0.45)",
                color: "#fff",
                minHeight: "auto",
                minWidth: "auto",
              }}
            >
              Book Consultation
            </button>
          </div>

          {/* Trust indicators */}
          <div className="animate-stagger-5 grid grid-cols-2 gap-2">
            {TRUST_SIGNALS.map((sig, i) => (
              <div
                key={sig.text}
                data-ocid={`hero.trust_signal.${i + 1}`}
                className="flex items-center gap-2 text-sm text-white/80"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <span
                  className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
                  style={{
                    background: "rgba(16,185,129,0.2)",
                    color: "#10B981",
                    border: "1px solid rgba(16,185,129,0.4)",
                  }}
                >
                  {sig.icon}
                </span>
                <span>{sig.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Glass stat cards — visible on lg+ */}
        <div className="hidden lg:flex flex-col gap-4 w-72 flex-shrink-0">
          {GLASS_STATS.map((stat, i) => (
            <div
              key={stat.label}
              data-ocid={`hero.stat_card.${i + 1}`}
              className="animate-glass-float rounded-2xl p-5 flex items-center gap-4"
              style={{
                animationDelay: `${i * 1.3}s`,
                background: "rgba(255,255,255,0.07)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 8px 32px rgba(10,22,40,0.3)",
              }}
            >
              <span className="text-3xl" aria-hidden="true">
                {stat.icon}
              </span>
              <div>
                <div
                  className="font-display font-bold text-2xl leading-none"
                  style={{
                    background:
                      "linear-gradient(135deg, #C9A84C 0%, #e8d08a 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-white/65 text-sm mt-0.5"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {stat.label}
                </div>
              </div>
            </div>
          ))}

          {/* Location pill */}
          <div
            className="rounded-2xl p-4 flex items-center gap-3"
            style={{
              background: "rgba(255,255,255,0.07)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.12)",
              boxShadow: "0 8px 32px rgba(10,22,40,0.3)",
            }}
          >
            <span className="text-xl" aria-hidden="true">
              📍
            </span>
            <div>
              <div
                className="text-white/90 text-sm font-semibold"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Pune West Experts
              </div>
              <div className="text-white/50 text-xs mt-0.5">
                Baner · Bavdhan · Wakad · Hinjewadi
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile stat strip — only on mobile/tablet */}
      <div className="relative z-10 lg:hidden pb-8 px-4">
        <div className="flex gap-3 overflow-x-auto scroll-hide">
          {GLASS_STATS.map((stat, i) => (
            <div
              key={stat.label}
              data-ocid={`hero.mobile_stat.${i + 1}`}
              className="flex-shrink-0 rounded-xl px-4 py-3 flex items-center gap-3"
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <span className="text-2xl" aria-hidden="true">
                {stat.icon}
              </span>
              <div>
                <div
                  className="font-display font-bold text-lg leading-none"
                  style={{ color: "#C9A84C" }}
                >
                  {stat.value}
                </div>
                <div className="text-white/60 text-xs mt-0.5">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={scrollToProperties}
        data-ocid="hero.scroll_button"
        aria-label="Scroll to properties"
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-white/50 hover:text-white/80 transition-colors duration-300 animate-bounce-subtle"
        style={{ minHeight: "auto", minWidth: "auto", zIndex: 10 }}
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown size={18} strokeWidth={1.5} />
      </button>
    </section>
  );
}
