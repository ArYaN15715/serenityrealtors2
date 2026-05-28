import { properties } from "@/data/properties";
import { useInView } from "@/hooks/useInView";
import type { Property } from "@/types";
import {
  Bath,
  Bed,
  ChevronRight,
  MapPin,
  Maximize,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  X,
} from "lucide-react";
import { useState } from "react";

const tagColors: Record<string, string> = {
  Premium: "bg-[#1B3A6B] text-white",
  Featured: "bg-[#C9A84C] text-white",
  "Hot Deal": "bg-[#10B981] text-white",
  "Investment Pick": "bg-[#2E6DB4] text-white",
  Luxury: "bg-[#C9A84C] text-white",
  "New Launch": "bg-[#0A1628] text-[#C9A84C] border border-[#C9A84C]/30",
};

function PropertyCard({
  property,
  index,
  onEnquire,
}: {
  property: Property;
  index: number;
  onEnquire: (p: Property) => void;
}) {
  return (
    <article
      className={`group relative rounded-2xl overflow-hidden bg-[#0A1628] border border-white/10 cursor-pointer glass-card-premium stagger-${(index % 6) + 1}`}
      style={{
        animation: `fadeInUp 0.6s ease-out ${0.1 + index * 0.12}s both`,
        boxShadow: "0 8px 32px rgba(10,22,40,0.4)",
      }}
      data-ocid={`property.card.${index + 1}`}
    >
      {/* Image container */}
      <div className="relative h-56 md:h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/20 to-transparent" />

        {/* Tag badge */}
        {property.tag && (
          <span
            className={`absolute top-3 left-3 px-3 py-1 text-xs font-bold rounded-full ${
              tagColors[property.tag] ?? "bg-[#1B3A6B] text-white"
            }`}
          >
            {property.tag}
          </span>
        )}

        {/* RERA badge */}
        {property.reraApproved && (
          <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-full bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30 backdrop-blur-sm">
            <ShieldCheck size={11} />
            RERA
          </span>
        )}

        {/* Price overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-3 pt-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[#C9A84C] text-xl font-display font-bold">
                {property.priceLabel}
              </p>
              <p className="text-white/70 text-xs mt-0.5">{property.type}</p>
            </div>
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-white/10 text-white/80 backdrop-blur-sm border border-white/10">
              {property.area}
            </span>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <h3 className="text-white font-display font-bold text-base leading-tight mb-1 group-hover:text-[#C9A84C] transition-colors duration-300 truncate">
          {property.title}
        </h3>
        <p className="flex items-center gap-1.5 text-white/50 text-xs mb-3">
          <MapPin size={11} className="text-[#2E6DB4]" />
          {property.location}
        </p>

        {/* Stats row */}
        {property.beds > 0 && (
          <div className="flex items-center gap-3 text-white/60 text-xs mb-3">
            <span className="flex items-center gap-1">
              <Bed size={12} className="text-[#C9A84C]" />
              {property.beds} Beds
            </span>
            <span className="w-px h-3 bg-white/10" />
            <span className="flex items-center gap-1">
              <Bath size={12} className="text-[#C9A84C]" />
              {property.baths} Baths
            </span>
            <span className="w-px h-3 bg-white/10" />
            <span className="flex items-center gap-1">
              <Maximize size={12} className="text-[#C9A84C]" />
              {property.area}
            </span>
          </div>
        )}

        {/* Investment highlight */}
        <div
          className="flex items-start gap-2 mb-4 px-3 py-2 rounded-lg border"
          style={{
            background: "rgba(201,168,76,0.06)",
            borderColor: "rgba(201,168,76,0.15)",
          }}
        >
          <TrendingUp
            size={13}
            className="text-[#C9A84C] mt-0.5 flex-shrink-0"
          />
          <p className="text-[#C9A84C]/90 text-xs leading-tight">
            {property.investmentHighlight}
          </p>
        </div>

        {/* Amenity pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {property.amenities.slice(0, 3).map((a) => (
            <span
              key={a}
              className="px-2 py-0.5 text-xs rounded-md text-white/50 border"
              style={{
                background: "rgba(255,255,255,0.04)",
                borderColor: "rgba(255,255,255,0.07)",
              }}
            >
              {a}
            </span>
          ))}
          {property.amenities.length > 3 && (
            <span
              className="px-2 py-0.5 text-xs rounded-md text-white/50 border"
              style={{
                background: "rgba(255,255,255,0.04)",
                borderColor: "rgba(255,255,255,0.07)",
              }}
            >
              +{property.amenities.length - 3}
            </span>
          )}
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={() => onEnquire(property)}
          className="btn-shimmer w-full py-2.5 rounded-xl font-display font-bold text-sm text-[#0A1628] transition-all duration-300 hover:shadow-[0_0_24px_rgba(201,168,76,0.4)] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
          style={{
            background: "linear-gradient(135deg, #C9A84C 0%, #dbbf60 100%)",
          }}
          data-ocid={`property.enquire_button.${index + 1}`}
        >
          Enquire Now
          <ChevronRight size={15} />
        </button>
      </div>
    </article>
  );
}

function EnquiryModal({
  property,
  onClose,
}: {
  property: Property;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = `https://wa.me/917888888888?text=${encodeURIComponent(
    `Hi, I'm interested in ${property.title} (${property.priceLabel}). Please share more details.`,
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 bg-transparent border-none m-0 max-w-full max-h-full w-full h-full"
      aria-modal="true"
      data-ocid="property.dialog"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
        }}
        role="presentation"
        tabIndex={-1}
      />
      <div
        className="relative w-full md:max-w-lg rounded-t-3xl md:rounded-3xl overflow-hidden"
        style={{
          background: "#0A1628",
          border: "1px solid rgba(201,168,76,0.2)",
        }}
      >
        {/* Gold top bar */}
        <div
          className="h-1 w-full"
          style={{ background: "linear-gradient(90deg, #C9A84C, #2E6DB4)" }}
        />

        <div className="flex items-start justify-between p-5 pb-3">
          <div className="flex-1 min-w-0 pr-3">
            {property.reraApproved && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-bold rounded-full mb-1 bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/25">
                <ShieldCheck size={10} />
                RERA Approved
              </span>
            )}
            <h3 className="font-display font-bold text-white text-lg leading-tight truncate">
              {property.title}
            </h3>
            <p className="text-[#C9A84C] font-bold text-xl mt-0.5">
              {property.priceLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="Close"
            data-ocid="property.close_button"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mx-5 mb-4 h-36 rounded-xl overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover"
          />
        </div>

        {property.beds > 0 && (
          <div className="flex items-center gap-4 px-5 mb-4 text-white/60 text-sm">
            <span className="flex items-center gap-1.5">
              <Bed size={14} className="text-[#C9A84C]" />
              {property.beds} Beds
            </span>
            <span className="flex items-center gap-1.5">
              <Bath size={14} className="text-[#C9A84C]" />
              {property.baths} Baths
            </span>
            <span className="flex items-center gap-1.5">
              <Maximize size={14} className="text-[#C9A84C]" />
              {property.area}
            </span>
          </div>
        )}

        <div className="px-5 pb-5">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#C9A84C]/50 transition-colors"
                data-ocid="property.input"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#C9A84C]/50 transition-colors"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-display font-bold text-[#0A1628] text-sm hover:opacity-90 transition-opacity"
                style={{
                  background: "linear-gradient(135deg, #C9A84C, #dbbf60)",
                }}
                data-ocid="property.submit_button"
              >
                Request Callback
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm text-white border border-[#25D366]/30 hover:bg-[#25D366]/10 transition-colors"
                style={{ background: "rgba(37,211,102,0.06)" }}
                data-ocid="property.whatsapp_button"
              >
                <MessageCircle size={16} className="text-[#25D366]" />
                Chat on WhatsApp
              </a>
            </form>
          ) : (
            <div
              className="text-center py-4"
              data-ocid="property.success_state"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 border border-[#10B981]/30"
                style={{ background: "rgba(16,185,129,0.1)" }}
              >
                <ShieldCheck size={24} className="text-[#10B981]" />
              </div>
              <p className="text-white font-bold mb-1">Request Received!</p>
              <p className="text-white/50 text-sm">
                Our expert will call you within 15 minutes.
              </p>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

export function FeaturedProperties() {
  const { ref, inView } = useInView(0.1);
  const [enquiryProperty, setEnquiryProperty] = useState<Property | null>(null);

  return (
    <section
      id="properties"
      className="py-16 md:py-24"
      style={{ background: "#060E1A" }}
      ref={ref}
      data-ocid="properties.section"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section header */}
        <div
          className={`text-center mb-12 md:mb-16 scroll-reveal-premium ${inView ? "in-view" : ""}`}
        >
          <span
            className="inline-block px-4 py-1.5 text-xs font-bold rounded-full mb-4 tracking-widest uppercase"
            style={{
              background: "rgba(201,168,76,0.1)",
              color: "#C9A84C",
              border: "1px solid rgba(201,168,76,0.2)",
            }}
          >
            Curated Selection
          </span>
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl lg:text-5xl mb-3">
            Featured Premium{" "}
            <span style={{ color: "#C9A84C" }}>Properties</span>
          </h2>
          <div
            className="mx-auto rounded-full"
            style={{
              height: "3px",
              width: inView ? "80px" : "0px",
              background: "linear-gradient(90deg, #C9A84C, #2E6DB4)",
              transition:
                "width 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s",
              marginTop: "8px",
            }}
          />
          <p className="text-white/50 text-base md:text-lg mt-5 max-w-2xl mx-auto">
            Exclusively vetted, RERA-approved projects in Pune West's most
            sought-after micro-markets.
          </p>
        </div>

        {/* Property grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {properties.slice(0, 6).map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={index}
              onEnquire={setEnquiryProperty}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-display font-bold text-sm transition-all duration-300 hover:scale-[1.03]"
            style={{
              border: "1px solid rgba(201,168,76,0.3)",
              color: "#C9A84C",
            }}
            data-ocid="properties.expert_button"
          >
            Talk to Our Property Expert
          </a>
        </div>
      </div>

      {enquiryProperty && (
        <EnquiryModal
          property={enquiryProperty}
          onClose={() => setEnquiryProperty(null)}
        />
      )}
    </section>
  );
}
