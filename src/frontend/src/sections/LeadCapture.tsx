import { MessageCircle } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useInView } from "../hooks/useInView";

const requirementOptions = [
  "First Home",
  "Investment Property",
  "Luxury Upgrade",
  "Plot / Land",
  "NRI Investment",
  "Commercial Property",
];

const reassurances = [
  { text: "Free Consultation — No hidden charges" },
  { text: "No Pressure Sales — We guide, you decide" },
  { text: "RERA Verified Projects Only" },
];

interface FormState {
  name: string;
  phone: string;
  requirement: string;
  message: string;
}

export function LeadCapture() {
  const { ref, inView } = useInView(0.08);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    requirement: "",
    message: "",
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      data-ocid="lead_capture.section"
      className="relative py-16 sm:py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(145deg, #0A1628 0%, #1B3A6B 50%, #0A1628 100%)",
      }}
      aria-label="Book Consultation"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />

      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`container mx-auto px-4 reveal-item scroll-reveal-premium ${inView ? "opacity-100 translate-y-0 in-view" : "opacity-0 translate-y-8"}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-5xl mx-auto">
          {/* Left */}
          <div>
            <span
              className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full border"
              style={{
                color: "#C9A84C",
                borderColor: "rgba(201,168,76,0.3)",
                background: "rgba(201,168,76,0.08)",
              }}
            >
              Free Expert Consultation
            </span>
            <h2
              className="font-display font-bold text-white leading-tight mb-4"
              style={{ fontSize: "clamp(1.6rem, 4vw, 2.6rem)" }}
            >
              Begin Your Journey to Your{" "}
              <span style={{ color: "#C9A84C" }}>Dream Property</span>
            </h2>
            <p className="font-body text-white/70 text-base leading-relaxed mb-8">
              Our advisory team guides you through every step — from identifying
              the right project to safe, stress-free ownership — with complete
              transparency and peace of mind.
            </p>
            <ul className="flex flex-col gap-4">
              {reassurances.map((r) => (
                <li key={r.text} className="flex items-center gap-3">
                  <span
                    className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{
                      background: "rgba(16,185,129,0.15)",
                      color: "#10B981",
                      border: "1px solid rgba(16,185,129,0.3)",
                    }}
                  >
                    &#10003;
                  </span>
                  <span className="font-body text-white/85 text-sm">
                    {r.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Form card */}
          <div
            className="rounded-2xl p-6 sm:p-8 relative"
            style={{
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderTop: "3px solid #C9A84C",
              boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
            }}
          >
            {submitted ? (
              <div
                data-ocid="lead_capture.success_state"
                className="text-center py-8"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 text-3xl"
                  style={{
                    background: "rgba(16,185,129,0.15)",
                    border: "1.5px solid rgba(16,185,129,0.4)",
                  }}
                >
                  &#10003;
                </div>
                <h3 className="font-display font-bold text-white text-xl mb-2">
                  Request Received!
                </h3>
                <p className="font-body text-white/65 text-sm">
                  Our expert will contact you within 2 hours. We look forward to
                  helping you find your perfect property.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label
                    htmlFor="lc-name"
                    className="block font-body text-xs font-semibold text-white/70 mb-1.5 tracking-wide uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="lc-name"
                    type="text"
                    required
                    placeholder="Rahul Sharma"
                    data-ocid="lead_capture.name_input"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    className="focus-ring-gold w-full font-body text-white placeholder-white/40 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      minHeight: "48px",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="lc-phone"
                    className="block font-body text-xs font-semibold text-white/70 mb-1.5 tracking-wide uppercase"
                  >
                    Phone Number
                  </label>
                  <input
                    id="lc-phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    data-ocid="lead_capture.phone_input"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    className="focus-ring-gold w-full font-body text-white placeholder-white/40 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      minHeight: "48px",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="lc-requirement"
                    className="block font-body text-xs font-semibold text-white/70 mb-1.5 tracking-wide uppercase"
                  >
                    I&apos;m Looking For
                  </label>
                  <select
                    id="lc-requirement"
                    required
                    data-ocid="lead_capture.requirement_select"
                    value={form.requirement}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, requirement: e.target.value }))
                    }
                    className="focus-ring-gold w-full font-body text-white rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 appearance-none cursor-pointer"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      minHeight: "48px",
                      color: form.requirement
                        ? "white"
                        : "rgba(255,255,255,0.4)",
                    }}
                  >
                    <option value="" disabled style={{ background: "#0A1628" }}>
                      Select your requirement
                    </option>
                    {requirementOptions.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        style={{ background: "#0A1628" }}
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="lc-message"
                    className="block font-body text-xs font-semibold text-white/70 mb-1.5 tracking-wide uppercase"
                  >
                    Message{" "}
                    <span className="text-white/35 normal-case font-normal">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="lc-message"
                    placeholder="Tell us more about your requirements…"
                    rows={3}
                    data-ocid="lead_capture.message_textarea"
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    className="focus-ring-gold w-full font-body text-white placeholder-white/40 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 resize-none"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      minHeight: "auto",
                    }}
                  />
                </div>
                <button
                  type="submit"
                  data-ocid="lead_capture.submit_button"
                  className="btn-shimmer w-full font-display font-bold text-sm py-3.5 px-6 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ripple"
                  style={{
                    background:
                      "linear-gradient(135deg, #C9A84C 0%, #E0BE6A 100%)",
                    color: "#0A1628",
                    minHeight: "52px",
                    boxShadow: "0 4px 24px rgba(201,168,76,0.35)",
                  }}
                >
                  Book Free Consultation
                </button>
              </form>
            )}
            <div
              className="mt-5 pt-4 border-t text-center"
              style={{ borderColor: "rgba(255,255,255,0.1)" }}
            >
              <p className="font-body text-white/50 text-xs mb-2">
                Or connect directly
              </p>
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%27m%20interested%20in%20a%20property%20consultation%20with%20Serenity%20Realtors."
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="lead_capture.whatsapp_button"
                className="inline-flex items-center gap-2 font-body font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: "rgba(37,211,102,0.15)",
                  color: "#25D366",
                  border: "1px solid rgba(37,211,102,0.3)",
                }}
              >
                <MessageCircle size={16} />
                WhatsApp Us Directly
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
