import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { useInView } from "../hooks/useInView";

export function MapSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="map"
      data-ocid="map.section"
      className="py-16 sm:py-20 bg-white border-t border-gray-100"
      aria-label="Our Location"
    >
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center mb-8 sm:mb-10 scroll-reveal-premium ${inView ? "in-view" : ""}`}
        >
          <h2 className="font-display font-bold text-foreground text-2xl sm:text-3xl mb-3">
            Find Us in Pune West
          </h2>
          <p className="font-body text-muted-foreground text-sm max-w-md mx-auto">
            Visit our office for a personal consultation or schedule a site
            visit to explore premium properties across Pune West
          </p>
        </div>

        {/* Map wrapper */}
        <div
          className={`overflow-hidden shadow-card border border-gray-100 reveal-item ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ borderRadius: "20px", transitionDelay: "100ms" }}
        >
          <iframe
            title="Serenity Realtors – Pune West, Maharashtra"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.0!2d73.8567!3d18.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c065a7f2b5c1%3A0x7376a8c6a7c8e9d0!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000"
            width="100%"
            style={{ height: "320px", border: "none", display: "block" }}
            className="sm:!h-[420px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            aria-label="Google Maps showing Pune West, Maharashtra"
          />
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          <div className="glass-card-premium stagger-1 flex items-center gap-3 p-4 rounded-xl border border-gray-100">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{
                background: "rgba(201,168,76,0.1)",
                border: "1px solid rgba(201,168,76,0.2)",
              }}
            >
              <MapPin size={18} style={{ color: "#C9A84C" }} />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground text-sm">
                Office Location
              </p>
              <p className="font-body text-muted-foreground text-xs">
                Pune West, Maharashtra
              </p>
            </div>
          </div>

          <div className="glass-card-premium stagger-2 flex items-center gap-3 p-4 rounded-xl border border-gray-100">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{
                background: "rgba(201,168,76,0.1)",
                border: "1px solid rgba(201,168,76,0.2)",
              }}
            >
              <Clock size={18} style={{ color: "#C9A84C" }} />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground text-sm">
                Working Hours
              </p>
              <p className="font-body text-muted-foreground text-xs">
                Mon – Sat: 10 AM – 7 PM
              </p>
            </div>
          </div>

          <div className="glass-card-premium stagger-3 flex items-center gap-3 p-4 rounded-xl border border-gray-100">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{
                background: "rgba(201,168,76,0.1)",
                border: "1px solid rgba(201,168,76,0.2)",
              }}
            >
              <Phone size={18} style={{ color: "#C9A84C" }} />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground text-sm">
                Contact
              </p>
              <p className="font-body text-muted-foreground text-xs">
                +91 98765 43210
              </p>
            </div>
          </div>
        </div>

        {/* Directions CTA */}
        <div className="flex justify-center mt-8">
          <a
            href="https://maps.google.com/?q=Pune+West,+Maharashtra"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="map.directions_button"
            className="btn-shimmer ripple flex items-center gap-2 text-sm px-8 py-3.5 rounded-xl font-display font-bold"
            style={{
              background: "linear-gradient(135deg, #C9A84C 0%, #E0BE6A 100%)",
              color: "#0A1628",
              boxShadow: "0 4px 24px rgba(201,168,76,0.35)",
            }}
            aria-label="Get directions to Serenity Realtors office"
          >
            <Navigation size={16} />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
