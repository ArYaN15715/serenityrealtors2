const TRUST_ITEMS = [
  { icon: "⭐", label: "5.0 Google Rated" },
  { icon: "🛡️", label: "RERA-Approved Projects Only" },
  { icon: "🤝", label: "Expert Negotiation" },
  { icon: "📍", label: "Pune West Specialists" },
  { icon: "❤️", label: "200+ Happy Families" },
  { icon: "✓", label: "Zero Broker Pressure" },
  { icon: "🔒", label: "Transparent Consultation" },
  { icon: "🏡", label: "Dream Home Guidance" },
];

export function TrustBar() {
  // Duplicate for seamless infinite marquee
  const allItems = [...TRUST_ITEMS, ...TRUST_ITEMS, ...TRUST_ITEMS];

  return (
    <section
      data-ocid="trust_bar.section"
      className="relative overflow-hidden py-4"
      style={{
        background:
          "linear-gradient(90deg, #0A1628 0%, #1B3A6B 50%, #0A1628 100%)",
      }}
      aria-label="Trust signals"
    >
      {/* Edge fade masks */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to right, #0A1628 0%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to left, #0A1628 0%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Gold rule lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-30"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #C9A84C 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-30"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #C9A84C 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Marquee track */}
      <div className="flex overflow-hidden" aria-hidden="false">
        <div
          className="flex flex-shrink-0 min-w-full"
          style={{
            animation: "trustMarquee 32s linear infinite",
            willChange: "transform",
          }}
        >
          {allItems.map((item, i) => (
            <div
              key={`trust-${item.label}-${i}`}
              data-ocid={
                i < TRUST_ITEMS.length ? `trust_bar.item.${i + 1}` : undefined
              }
              className="flex items-center gap-2.5 px-7 py-0.5 flex-shrink-0"
            >
              <span
                className="text-lg flex-shrink-0"
                aria-hidden="true"
                style={{
                  color: "#C9A84C",
                  filter: "drop-shadow(0 0 4px rgba(201,168,76,0.4))",
                }}
              >
                {item.icon}
              </span>
              <span
                className="font-medium text-sm whitespace-nowrap text-white/85"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {item.label}
              </span>
              {/* Separator dot */}
              <span
                className="w-1 h-1 rounded-full flex-shrink-0 opacity-30 ml-4"
                style={{ background: "#C9A84C" }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
