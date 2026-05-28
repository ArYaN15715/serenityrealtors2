import { testimonials } from "../data/properties";
import { useInView } from "../hooks/useInView";

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: rating }, (_, i) => i).map((i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ color: "#C9A84C", fontSize: "1rem" }}
        >
          &#9733;
        </span>
      ))}
    </div>
  );
}

function Initials({ name }: { name: string }) {
  const parts = name.split(" ");
  return <>{`${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase()}</>;
}

export function Testimonials() {
  const { ref, inView } = useInView(0.08);

  return (
    <section
      id="testimonials"
      data-ocid="testimonials.section"
      className="py-16 sm:py-24 bg-background"
      aria-label="Client Testimonials"
    >
      <div className="container mx-auto px-4">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center mb-12 sm:mb-16 reveal-item ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span
            className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full border"
            style={{
              color: "#1B3A6B",
              borderColor: "rgba(27,58,107,0.25)",
              background: "rgba(27,58,107,0.06)",
            }}
          >
            Client Stories
          </span>
          <h2
            className="font-display font-bold leading-tight mb-4"
            style={{
              fontSize: "clamp(1.6rem, 4vw, 2.75rem)",
              color: "#0A1628",
            }}
          >
            What Our Clients Say
          </h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto text-base">
            Real stories from Pune West homebuyers who trusted Serenity Realtors
            for their most important decision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <div
              key={t.id}
              data-ocid={`testimonials.item.${i + 1}`}
              className={`reveal-item group relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between border transition-all duration-300 hover:-translate-y-1 glass-card-premium animate-float-bob stagger-${(i % 6) + 1} ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{
                transitionDelay: `${i * 150}ms`,
                background: "rgba(10,22,40,0.04)",
                backdropFilter: "blur(12px)",
                borderColor: "rgba(10,22,40,0.1)",
                boxShadow: "0 2px 20px rgba(10,22,40,0.06)",
                animationDelay: inView ? `${i * 0.4}s` : "0s",
              }}
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "rgba(27,58,107,0.04)" }}
                aria-hidden="true"
              />
              <div
                className="absolute top-0 left-6 right-6 h-0.5 rounded-full"
                style={{
                  background: "linear-gradient(90deg, #C9A84C, transparent)",
                }}
                aria-hidden="true"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <StarRow rating={t.rating} />
                  {t.googleReview && (
                    <span
                      className="text-xs font-body font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5"
                      style={{
                        background: "rgba(16,185,129,0.1)",
                        color: "#10B981",
                        border: "1px solid rgba(16,185,129,0.25)",
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full inline-block"
                        style={{ background: "#10B981" }}
                        aria-hidden="true"
                      />
                      Verified Google Review
                    </span>
                  )}
                </div>
                <blockquote
                  className="font-body leading-relaxed mb-5 text-sm sm:text-base"
                  style={{ color: "#1a2a3a" }}
                >
                  &ldquo;{t.content}&rdquo;
                </blockquote>
              </div>
              <div
                className="relative z-10 flex items-center gap-3 pt-4 border-t"
                style={{ borderColor: "rgba(10,22,40,0.08)" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-white text-sm flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #1B3A6B, #2E6DB4)",
                  }}
                  aria-hidden="true"
                >
                  <Initials name={t.name} />
                </div>
                <div className="min-w-0">
                  <p
                    className="font-display font-bold text-sm truncate"
                    style={{ color: "#0A1628" }}
                  >
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {t.role} &middot; {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-10">
          <a
            href="https://g.page/r/serenityrealtorspune"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="testimonials.google_reviews_link"
            className="inline-flex items-center gap-2 font-body font-semibold text-sm transition-smooth hover:underline"
            style={{ color: "#1B3A6B" }}
          >
            <span className="text-base">&#9733;</span>
            Read More Google Reviews
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 7h8M8 4l3 3-3 3"
                stroke="#1B3A6B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
