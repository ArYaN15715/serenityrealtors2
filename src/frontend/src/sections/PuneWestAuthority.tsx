import { useEffect, useRef, useState } from "react";

const locations = [
  {
    name: "Bavdhan",
    tag: "Premium Residential",
    growth: "+18% YoY",
    icon: "🏙️",
  },
  { name: "Baner", tag: "IT & Luxury Hub", growth: "+22% YoY", icon: "💼" },
  { name: "Wakad", tag: "Fast-Growing Zone", growth: "+20% YoY", icon: "📈" },
  { name: "Hinjewadi", tag: "Tech Corridor", growth: "+25% YoY", icon: "🚀" },
  {
    name: "Kothrud",
    tag: "Established Premium",
    growth: "+15% YoY",
    icon: "🏛️",
  },
  { name: "Balewadi", tag: "Sports City Hub", growth: "+17% YoY", icon: "🌿" },
  {
    name: "Mahalunge",
    tag: "Emerging Investment",
    growth: "+28% YoY",
    icon: "⭐",
  },
];

const insights = [
  {
    value: "7+",
    label: "Prime Micro-Markets",
    sub: "Exclusive Pune West focus",
  },
  {
    value: "₹45L–5Cr",
    label: "Price Range Coverage",
    sub: "All budget segments",
  },
  { value: "200+", label: "Projects Reviewed", sub: "Only best 20% curated" },
  {
    value: "98%",
    label: "Client Satisfaction",
    sub: "Based on Google reviews",
  },
];

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export function PuneWestAuthority() {
  const { ref, inView } = useInView();

  return (
    <section
      id="locations"
      data-ocid="pune_west.section"
      aria-label="Pune West Market Authority"
      className="py-16 sm:py-20"
      style={{ background: "#F8F9FA", borderTop: "1px solid #e8ecf0" }}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-12 scroll-reveal-premium ${inView ? "in-view" : ""}`}
        >
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4"
            style={{
              background: "rgba(10,22,40,0.07)",
              border: "1px solid rgba(10,22,40,0.12)",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="#0A1628"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span
              className="text-xs font-semibold tracking-wide"
              style={{ color: "#0A1628", fontFamily: "var(--font-body)" }}
            >
              PUNE WEST SPECIALISTS
            </span>
          </div>
          <h2
            className="font-display font-bold mb-4"
            style={{
              color: "#0A1628",
              fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
              lineHeight: 1.2,
            }}
          >
            Deep Understanding of Pune West's{" "}
            <span style={{ color: "#C9A84C" }}>Premium Property Market</span>
          </h2>
          <p
            className="max-w-2xl mx-auto"
            style={{
              color: "#4a5568",
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              lineHeight: 1.7,
            }}
          >
            We live and breathe Pune West real estate. From emerging
            micro-markets to established premium corridors — we know every
            street, project, and investment opportunity.
          </p>
        </div>

        {/* Location cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-12">
          {locations.map((loc, i) => (
            <div
              key={loc.name}
              data-ocid={`pune_west.location.${i + 1}`}
              className={`group cursor-pointer rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 glass-card-premium stagger-${(i % 6) + 1}`}
              style={{
                background: "white",
                border: "1px solid #e8ecf0",
                boxShadow: "0 2px 12px rgba(10,22,40,0.06)",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(16px)",
                transition: `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s, box-shadow 0.3s ease`,
              }}
            >
              <div className="text-2xl mb-2">{loc.icon}</div>
              <h3
                className="font-display font-bold mb-0.5"
                style={{ color: "#0A1628", fontSize: "0.95rem" }}
              >
                {loc.name}
              </h3>
              <p
                className="text-xs mb-2"
                style={{ color: "#6b7280", fontFamily: "var(--font-body)" }}
              >
                {loc.tag}
              </p>
              <div
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold"
                style={{
                  background: "rgba(16,185,129,0.1)",
                  color: "#10B981",
                  fontFamily: "var(--font-body)",
                }}
              >
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="18 15 12 9 6 15" />
                </svg>
                {loc.growth}
              </div>
            </div>
          ))}
        </div>

        {/* Market insights stats */}
        <div
          className="rounded-2xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6"
          style={{ background: "#0A1628" }}
        >
          {insights.map((insight, i) => (
            <div
              key={insight.label}
              data-ocid={`pune_west.insight.${i + 1}`}
              className="text-center"
              style={{
                opacity: inView ? 1 : 0,
                transition: `opacity 0.6s ease ${0.3 + i * 0.1}s`,
              }}
            >
              <div
                className="font-display font-bold mb-1"
                style={{
                  color: "#C9A84C",
                  fontSize: "clamp(1.4rem, 3vw, 2rem)",
                }}
              >
                {insight.value}
              </div>
              <div
                className="font-semibold mb-0.5"
                style={{
                  color: "white",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.85rem",
                }}
              >
                {insight.label}
              </div>
              <div
                style={{
                  color: "rgba(248,249,250,0.5)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.75rem",
                }}
              >
                {insight.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
