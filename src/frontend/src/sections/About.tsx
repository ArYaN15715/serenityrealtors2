import { useInView } from "../hooks/useInView";

const stats = [
  { value: "200+", label: "Satisfied Clients" },
  { value: "50+", label: "RERA Projects" },
  { value: "7", label: "Premium Locations" },
  { value: "5.0", label: "Google Rating" },
];

const promises = [
  "We only present RERA-approved, verified developer projects.",
  "We provide full legal and documentation transparency.",
  "We offer unbiased guidance aligned to your goals, not commissions.",
  "We stay with you from first site visit to final registration.",
];

export function About() {
  const { ref, inView } = useInView(0.08);
  const { ref: rightRef, inView: rightInView } = useInView(0.08);

  return (
    <section
      id="about"
      data-ocid="about.section"
      className="py-16 sm:py-24"
      style={{ background: "#F8F9FA" }}
      aria-label="About Serenity Realtors"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start max-w-5xl mx-auto">
          {/* Left */}
          <div
            ref={ref as React.RefObject<HTMLDivElement>}
            className={`reveal-item scroll-reveal-premium stagger-1 ${inView ? "opacity-100 translate-y-0 in-view" : "opacity-0 translate-y-8"}`}
          >
            <span
              className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full border"
              style={{
                color: "#1B3A6B",
                borderColor: "rgba(27,58,107,0.25)",
                background: "rgba(27,58,107,0.06)",
              }}
            >
              About Serenity Realtors
            </span>
            <h2
              className="font-display font-bold leading-tight mb-5"
              style={{
                fontSize: "clamp(1.6rem, 4vw, 2.6rem)",
                color: "#0A1628",
              }}
            >
              Trusted Property Advisory Built on{" "}
              <span style={{ color: "#1B3A6B" }}>Peace of Mind</span>
            </h2>
            <div className="flex flex-col gap-4 mb-8">
              <p
                className="font-body leading-relaxed text-base"
                style={{ color: "#334155" }}
              >
                Serenity Realtors was founded with a singular mission: to make
                real estate in Pune West safe, transparent, and genuinely
                stress-free. We believe that buying a home is one of life&apos;s
                most significant moments — and it should feel that way, guided
                by expertise and trust.
              </p>
              <p
                className="font-body leading-relaxed text-base"
                style={{ color: "#334155" }}
              >
                Our team has deep expertise in RERA compliance and developer
                verification. Every project we present goes through a rigorous
                review — legal standing, approvals, construction quality, and
                developer track record — so you never have to second-guess your
                investment.
              </p>
              <p
                className="font-body leading-relaxed text-base"
                style={{ color: "#334155" }}
              >
                We are not a traditional brokerage. We are a premium advisory
                brand committed to long-term client relationships. Many of our
                clients return for their second and third investment because
                they trust us to put their interests first — always.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  data-ocid={`about.stat.${i + 1}`}
                  className={`text-center rounded-2xl p-4 border reveal-item ${inView ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                  style={{
                    transitionDelay: `${i * 80}ms`,
                    background: "white",
                    borderColor: "rgba(27,58,107,0.12)",
                    boxShadow: "0 2px 12px rgba(10,22,40,0.07)",
                  }}
                >
                  <p
                    className="font-display font-bold text-xl sm:text-2xl mb-0.5"
                    style={{ color: "#1B3A6B" }}
                  >
                    {s.value}
                  </p>
                  <p className="font-body text-xs text-muted-foreground leading-tight">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Our Promise */}
          <div
            ref={rightRef as React.RefObject<HTMLDivElement>}
            className={`reveal-item scroll-reveal-premium stagger-2 ${rightInView ? "opacity-100 translate-y-0 in-view" : "opacity-0 translate-y-8"}`}
          >
            <div
              className="rounded-2xl p-6 sm:p-8 relative overflow-hidden"
              style={{
                background: "linear-gradient(145deg, #0A1628 0%, #1B3A6B 100%)",
                boxShadow: "0 20px 60px rgba(10,22,40,0.25)",
              }}
            >
              <div
                className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none opacity-10"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle, #C9A84C 0%, transparent 70%)",
                  transform: "translate(30%, -30%)",
                }}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{
                      background: "rgba(201,168,76,0.15)",
                      border: "1px solid rgba(201,168,76,0.3)",
                    }}
                  >
                    &#129309;
                  </div>
                  <h3 className="font-display font-bold text-white text-xl">
                    Our Promise
                  </h3>
                </div>
                <ul className="flex flex-col gap-4">
                  {promises.map((p, i) => (
                    <li
                      key={p.slice(0, 20)}
                      data-ocid={`about.promise.${i + 1}`}
                      className="flex items-start gap-3"
                    >
                      <span
                        className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                        style={{
                          background: "rgba(201,168,76,0.2)",
                          color: "#C9A84C",
                          border: "1px solid rgba(201,168,76,0.35)",
                        }}
                      >
                        &#10003;
                      </span>
                      <p className="font-body text-white/75 text-sm leading-relaxed">
                        {p}
                      </p>
                    </li>
                  ))}
                </ul>
                <div
                  className="mt-7 pt-5 border-t flex items-center gap-3"
                  style={{ borderColor: "rgba(255,255,255,0.1)" }}
                >
                  <div
                    className="px-3 py-1.5 rounded-lg text-xs font-body font-bold tracking-wide"
                    style={{
                      background: "rgba(16,185,129,0.15)",
                      color: "#10B981",
                      border: "1px solid rgba(16,185,129,0.3)",
                    }}
                  >
                    RERA VERIFIED
                  </div>
                  <p className="font-body text-white/50 text-xs">
                    All projects verified for regulatory compliance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
