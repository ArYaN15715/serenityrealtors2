import {
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import { useInView } from "../hooks/useInView";

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "Properties", href: "#properties" },
  { label: "Projects", href: "#properties" },
  { label: "Plots", href: "#properties" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const serviceAreas = [
  "Bavdhan",
  "Baner",
  "Wakad",
  "Hinjewadi",
  "Kothrud",
  "Balewadi",
  "Mahalunge",
];

const socials = [
  { Icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { Icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { Icon: Youtube, label: "YouTube", href: "https://youtube.com" },
];

export function Footer() {
  const { ref, inView } = useInView(0.05);
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      data-ocid="footer.section"
      className="relative pt-12 sm:pt-16 pb-28 sm:pb-12 overflow-hidden"
      style={{ background: "#0A1628" }}
      aria-label="Footer"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #C9A84C, transparent)",
        }}
        aria-hidden="true"
      />

      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`container mx-auto px-4 reveal-item ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Col 1 — Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/imageedit_6_4105057366-019e6a0b-5ed3-735c-af9d-00811ad09028.png"
                alt="Serenity Realtors"
                className="h-12 w-auto object-contain flex-shrink-0"
              />
            </div>
            <p className="font-body text-white/55 text-sm leading-relaxed mb-5 max-w-xs">
              Trusted premium property advisory across Pune West — guiding
              families and investors to safe, confident decisions.
            </p>
            <div className="flex items-center gap-2.5">
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-ocid={`footer.${label.toLowerCase()}_link`}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.55)",
                    minHeight: "auto",
                    minWidth: "auto",
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3
              className="font-display font-bold text-sm mb-4 tracking-wide"
              style={{ color: "#C9A84C" }}
            >
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  data-ocid={`footer.${link.label.toLowerCase()}_link`}
                  className="font-body text-sm text-white/55 hover:text-white text-left transition-colors duration-200"
                  style={{ minHeight: "auto", minWidth: "auto" }}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Col 3 — Service Areas */}
          <div>
            <h3
              className="font-display font-bold text-sm mb-4 tracking-wide"
              style={{ color: "#C9A84C" }}
            >
              Service Areas
            </h3>
            <ul className="flex flex-col gap-2.5">
              {serviceAreas.map((area) => (
                <li
                  key={area}
                  className="font-body text-sm text-white/55 flex items-center gap-1.5"
                >
                  <span style={{ color: "#2E6DB4", fontSize: "0.5rem" }}>
                    &#9679;
                  </span>
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h3
              className="font-display font-bold text-sm mb-4 tracking-wide"
              style={{ color: "#C9A84C" }}
            >
              Get In Touch
            </h3>
            <div className="flex flex-col gap-4">
              <a
                href="tel:+919876543210"
                data-ocid="footer.call_button"
                className="flex items-start gap-2.5 text-sm font-body text-white/55 hover:text-white transition-colors duration-200 group"
                style={{ minHeight: "auto" }}
                aria-label="Call Serenity Realtors"
              >
                <Phone
                  size={15}
                  className="flex-shrink-0 mt-0.5 group-hover:text-[#C9A84C] transition-colors duration-200"
                />
                +91 98765 43210
              </a>
              <div className="flex items-start gap-2.5 text-sm font-body text-white/55">
                <MapPin size={15} className="flex-shrink-0 mt-0.5" />
                <span>Pune West, Maharashtra &ndash; 411021</span>
              </div>
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%20am%20interested%20in%20a%20property%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.whatsapp_button"
                className="inline-flex items-center gap-2 font-body font-bold text-sm px-4 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 mt-1"
                style={{
                  background: "rgba(37,211,102,0.15)",
                  color: "#25D366",
                  border: "1px solid rgba(37,211,102,0.3)",
                  minHeight: "auto",
                }}
              >
                <MessageCircle size={15} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Trust statement */}
        <div
          className="text-center py-5 border-y mb-5"
          style={{ borderColor: "rgba(201,168,76,0.15)" }}
        >
          <p
            className="font-display font-bold text-sm tracking-wide"
            style={{ color: "rgba(201,168,76,0.8)" }}
          >
            Trusted Premium Property Guidance Across Pune West
          </p>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
          <p className="font-body text-xs text-white/35">
            &copy; {year} Serenity Realtors. All rights reserved. | RERA
            Registered Consultancy
          </p>
          <p className="font-body text-xs text-white/35">
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/55 hover:text-white transition-colors duration-200"
              aria-label="caffeine.ai"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
