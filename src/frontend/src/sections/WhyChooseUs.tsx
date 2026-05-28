import { useInView } from "@/hooks/useInView";
import {
  Compass,
  Eye,
  Handshake,
  Home,
  Map as MapIcon,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Compass,
    title: "Trusted Property Guidance",
    desc: "We guide every buyer with patience and honesty — not sales pressure. Your comfort and clarity always come first.",
  },
  {
    icon: ShieldCheck,
    title: "RERA-Approved Only",
    desc: "We never recommend an unverified project. Every property in our advisory is government-registered and legally clear.",
  },
  {
    icon: Handshake,
    title: "Expert Negotiation",
    desc: "Our direct developer relationships and pricing intelligence help you get the best deal — often below market rate.",
  },
  {
    icon: MapIcon,
    title: "Pune West Expertise",
    desc: "Bavdhan, Baner, Wakad, Hinjewadi, Kothrud, Balewadi — we know every micro-market, price trend, and future growth corridor.",
  },
  {
    icon: Eye,
    title: "Transparent Consultation",
    desc: "No hidden agendas, no pressure tactics. We present the full picture so you can make a confident, informed decision.",
  },
  {
    icon: Home,
    title: "Dream Home Assistance",
    desc: "From site visits and loan guidance to registration support — we walk with you through every step of your home-buying journey.",
  },
];

export function WhyChooseUs() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="why"
      className="relative py-16 md:py-24 overflow-hidden"
      style={{ background: "#F8F9FA" }}
      data-ocid="why.section"
    >
      {/* Blueprint grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(10,22,40,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(10,22,40,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <div
          ref={ref}
          className={`text-center mb-12 md:mb-16 scroll-reveal-premium ${inView ? "in-view" : ""}`}
        >
          <span
            className="inline-block px-4 py-1.5 text-xs font-bold rounded-full mb-4 tracking-widest uppercase"
            style={{
              background: "rgba(201,168,76,0.12)",
              color: "#C9A84C",
              border: "1px solid rgba(201,168,76,0.3)",
            }}
          >
            Why Choose Serenity
          </span>
          <h2 className="font-display font-bold text-[#0A1628] text-3xl md:text-4xl lg:text-5xl mb-3">
            The Trusted Way to Buy Property
            <br className="hidden md:block" />{" "}
            <span style={{ color: "#1B3A6B" }}>in Pune West</span>
          </h2>
          <div
            className="mx-auto rounded-full"
            style={{
              height: "3px",
              width: inView ? "80px" : "0px",
              background: "linear-gradient(90deg, #C9A84C, #1B3A6B)",
              transition:
                "width 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s",
              marginTop: "8px",
            }}
          />
          <p className="text-[#0A1628]/55 text-base md:text-lg mt-5 max-w-2xl mx-auto">
            Six reasons why buyers, investors, and families across Pune West
            trust Serenity Realtors for the most important financial decision of
            their lives.
          </p>
        </div>

        {/* 3x2 card grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className={`group relative rounded-2xl overflow-hidden cursor-default glass-card-premium animate-light-sweep stagger-${(i % 6) + 1}`}
                style={{
                  animation: inView
                    ? `fadeInUp 0.6s ease-out ${0.1 + i * 0.1}s both`
                    : "none",
                }}
                data-ocid={`why.feature.${i + 1}`}
              >
                <div
                  className="relative h-full p-5 md:p-6 rounded-2xl flex flex-col gap-4 transition-all duration-300 group-hover:-translate-y-1"
                  style={{
                    background:
                      "linear-gradient(145deg, #0A1628 0%, #0f1f38 100%)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 4px 24px rgba(10,22,40,0.12)",
                  }}
                >
                  {/* Gold border glow on hover */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      boxShadow:
                        "0 0 0 1px rgba(201,168,76,0.35), inset 0 0 40px rgba(201,168,76,0.04)",
                    }}
                  />

                  {/* Icon */}
                  <div
                    className="icon-hover w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(201,168,76,0.1)",
                      border: "1px solid rgba(201,168,76,0.2)",
                    }}
                  >
                    <Icon size={20} style={{ color: "#C9A84C" }} />
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-white text-sm md:text-base leading-tight mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-white/45 text-xs md:text-sm leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>

                  {/* Gold bottom accent on hover */}
                  <div
                    className="h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500"
                    style={{
                      background: "linear-gradient(90deg, #C9A84C, #2E6DB4)",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust CTA banner */}
        <div
          className="mt-12 md:mt-16 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8"
          style={{
            background: "linear-gradient(135deg, #0A1628 0%, #1B3A6B 100%)",
            border: "1px solid rgba(201,168,76,0.2)",
            boxShadow: "0 12px 48px rgba(10,22,40,0.15)",
          }}
        >
          <div className="flex-1 text-center md:text-left">
            <p className="font-display font-bold text-white text-xl md:text-2xl mb-2">
              Ready to find your dream property?
            </p>
            <p className="text-white/50 text-sm md:text-base">
              Book a free, no-obligation consultation with our Pune West
              experts.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl font-display font-bold text-sm text-[#0A1628] text-center transition-all duration-300 hover:opacity-90 hover:scale-[1.03] active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #C9A84C, #dbbf60)",
              }}
              data-ocid="why.book_consultation_button"
            >
              Book Free Consultation
            </a>
            <a
              href={`https://wa.me/917888888888?text=${encodeURIComponent("Hi, I'd like to explore properties in Pune West with Serenity Realtors.")}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl font-display font-bold text-sm text-white border text-center transition-all duration-300 hover:bg-white/5"
              style={{ borderColor: "rgba(255,255,255,0.15)" }}
              data-ocid="why.whatsapp_button"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
