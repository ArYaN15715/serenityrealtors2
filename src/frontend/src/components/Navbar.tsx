import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "Projects", href: "#projects" },
  { label: "Plots", href: "#plots" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        data-ocid="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-2 shadow-[0_8px_40px_rgba(10,22,40,0.45)] border-b border-white/8"
            : "py-4"
        }`}
        style={{
          background: scrolled ? "rgba(10,22,40,0.92)" : "rgba(10,22,40,0.65)",
          backdropFilter: scrolled ? "blur(20px)" : "blur(8px)",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "blur(8px)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              type="button"
              onClick={() => scrollTo("#home")}
              data-ocid="navbar.logo_link"
              className="flex items-center gap-2 focus:outline-none bg-transparent border-0 p-0 cursor-pointer"
              aria-label="Serenity Realtors — go to top"
              style={{ minHeight: "auto", minWidth: "auto" }}
            >
              <img
                src="/assets/serenity-logo.png"
                alt="Serenity Realtors"
                className={`object-contain transition-all duration-500 ${
                  scrolled ? "h-9" : "h-11"
                }`}
              />
            </button>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-0.5"
              aria-label="Primary navigation"
            >
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  data-ocid={`navbar.link.${link.label.toLowerCase()}`}
                  className="relative px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors duration-200 group rounded-lg hover:bg-white/5 cursor-pointer"
                  style={{ minHeight: "auto", minWidth: "auto" }}
                >
                  {link.label}
                  <span
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-0 rounded-full transition-all duration-300 group-hover:w-3/4"
                    style={{ background: "#C9A84C" }}
                  />
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+919999999999"
                data-ocid="navbar.phone_link"
                className="flex items-center gap-1.5 text-sm text-white/65 hover:text-white/90 transition-colors duration-200"
                style={{ minHeight: "auto", minWidth: "auto" }}
              >
                <Phone size={13} />
                <span>+91 99999 99999</span>
              </a>
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                data-ocid="navbar.book_consultation_button"
                className="btn-shimmer px-5 py-2 text-sm font-semibold rounded-lg transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  border: "1.5px solid #C9A84C",
                  color: "#C9A84C",
                  minHeight: "auto",
                  minWidth: "auto",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "#C9A84C";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "#0A1628";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "transparent";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "#C9A84C";
                }}
              >
                Book Consultation
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              data-ocid="navbar.hamburger_button"
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              style={{ minHeight: "auto", minWidth: "auto" }}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down menu */}
      <div
        data-ocid="navbar.mobile_menu"
        className={`fixed inset-x-0 z-40 transition-all duration-300 ease-out md:hidden overflow-hidden ${
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{
          top: "60px",
          background: "rgba(10,22,40,0.97)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 24px 64px rgba(10,22,40,0.6)",
        }}
        aria-hidden={!open}
      >
        <nav className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-0.5">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => scrollTo(link.href)}
              data-ocid={`navbar.mobile_link.${link.label.toLowerCase()}`}
              className="w-full text-left px-4 py-3.5 text-base font-medium text-white/80 hover:text-white hover:bg-white/6 rounded-xl transition-all duration-200 cursor-pointer"
              style={{ minHeight: "auto", minWidth: "auto" }}
            >
              {link.label}
            </button>
          ))}
          <div
            className="mt-4 pt-4 flex flex-col gap-3"
            style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
          >
            <a
              href="tel:+919999999999"
              data-ocid="navbar.mobile_phone_link"
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-white/65 hover:text-white/90 transition-colors duration-200"
              style={{ minHeight: "auto", minWidth: "auto" }}
            >
              <Phone size={14} />
              +91 99999 99999
            </a>
            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              data-ocid="navbar.mobile_book_consultation_button"
              className="mx-2 py-3.5 text-sm font-semibold rounded-xl transition-all duration-300 active:scale-95"
              style={{
                border: "1.5px solid #C9A84C",
                color: "#C9A84C",
                minHeight: "auto",
                minWidth: "auto",
              }}
            >
              Book Consultation
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
