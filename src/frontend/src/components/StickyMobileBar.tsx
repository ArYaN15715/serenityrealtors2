import { useEffect, useState } from "react";

interface StickyMobileBarProps {
  onGetOptions: () => void;
}

export function StickyMobileBar({ onGetOptions }: StickyMobileBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(t);
  }, []);

  const whatsappHref = `https://wa.me/919876543210?text=${encodeURIComponent(
    "Hi Serenity Realtors, I am interested in a property consultation",
  )}`;

  return (
    <div
      data-ocid="sticky_mobile_bar"
      className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-transform duration-500 ease-out ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        background: "#0A1628",
        borderTop: "1px solid rgba(201, 168, 76, 0.25)",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.35)",
      }}
    >
      <div className="flex items-stretch">
        {/* Call Now */}
        <a
          href="tel:+919876543210"
          data-ocid="sticky_mobile_bar.call_button"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-all duration-200 active:opacity-80"
          aria-label="Call Now"
          style={{ minHeight: "56px" }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C9A84C"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.37a2 2 0 0 1 1.9-2.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.06 6.06l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span
            className="text-xs font-semibold"
            style={{
              color: "#C9A84C",
              fontFamily: "var(--font-body)",
              fontSize: "10px",
            }}
          >
            Call Now
          </span>
        </a>

        {/* Divider */}
        <div
          className="w-px"
          style={{ background: "rgba(201, 168, 76, 0.2)" }}
          aria-hidden="true"
        />

        {/* WhatsApp */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="sticky_mobile_bar.whatsapp_button"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-all duration-200 active:opacity-80"
          aria-label="Chat on WhatsApp"
          style={{ minHeight: "56px" }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="#10B981"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.975-1.346A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.96 7.96 0 0 1-4.132-1.151l-.295-.175-3.067.83.824-3.018-.192-.31A8 8 0 1 1 12 20z" />
          </svg>
          <span
            className="text-xs font-semibold"
            style={{
              color: "#10B981",
              fontFamily: "var(--font-body)",
              fontSize: "10px",
            }}
          >
            WhatsApp
          </span>
        </a>

        {/* Divider */}
        <div
          className="w-px"
          style={{ background: "rgba(201, 168, 76, 0.2)" }}
          aria-hidden="true"
        />

        {/* Book Consultation */}
        <button
          type="button"
          onClick={onGetOptions}
          data-ocid="sticky_mobile_bar.book_consultation_button"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-all duration-200 active:opacity-80"
          aria-label="Book Consultation"
          style={{
            minHeight: "56px",
            background: "linear-gradient(135deg, #C9A84C 0%, #e0c06a 100%)",
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0A1628"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span
            className="text-xs font-bold"
            style={{
              color: "#0A1628",
              fontFamily: "var(--font-body)",
              fontSize: "10px",
            }}
          >
            Book Now
          </span>
        </button>
      </div>
    </div>
  );
}
