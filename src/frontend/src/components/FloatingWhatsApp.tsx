import { useState } from "react";

export function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);

  const whatsappHref = `https://wa.me/919876543210?text=${encodeURIComponent(
    "Hi Serenity Realtors, I am interested in a property consultation",
  )}`;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid="floating_whatsapp.button"
      aria-label="Chat on WhatsApp"
      className="hidden lg:flex fixed bottom-8 right-6 z-50 items-center justify-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ minHeight: "56px", minWidth: "56px" }}
    >
      {/* Pulse rings */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full animate-pulse-ring"
        style={{ background: "rgba(16,185,129,0.35)" }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full animate-pulse-ring"
        style={{
          background: "rgba(16,185,129,0.2)",
          animationDelay: "0.5s",
        }}
      />

      {/* Main button */}
      <span
        className="relative flex items-center justify-center w-14 h-14 rounded-full transition-all duration-300"
        style={{
          background: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
          boxShadow: hovered
            ? "0 8px 32px rgba(16,185,129,0.55), 0 2px 8px rgba(0,0,0,0.2)"
            : "0 4px 20px rgba(16,185,129,0.4), 0 2px 8px rgba(0,0,0,0.15)",
          transform: hovered ? "scale(1.1)" : "scale(1)",
        }}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="white"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.975-1.346A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.96 7.96 0 0 1-4.132-1.151l-.295-.175-3.067.83.824-3.018-.192-.31A8 8 0 1 1 12 20z" />
        </svg>
      </span>

      {/* Tooltip */}
      <span
        aria-hidden={!hovered}
        className="absolute right-16 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium pointer-events-none transition-all duration-200"
        style={{
          background: "#0A1628",
          color: "white",
          fontFamily: "var(--font-body)",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateX(0)" : "translateX(4px)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
        }}
      >
        Chat on WhatsApp
        {/* Arrow */}
        <span
          className="absolute right-[-5px] top-1/2 -translate-y-1/2"
          style={{
            width: 0,
            height: 0,
            borderTop: "5px solid transparent",
            borderBottom: "5px solid transparent",
            borderLeft: "5px solid #0A1628",
          }}
        />
      </span>
    </a>
  );
}
