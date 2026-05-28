import { useInView } from "@/hooks/useInView";
import {
  BadgeCheck,
  CheckCircle2,
  Eye,
  FileCheck,
  Handshake,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Verified Developers Only",
    desc: "We work exclusively with government-registered RERA developers, eliminating project risk entirely from your investment decision.",
  },
  {
    icon: FileCheck,
    title: "Complete Legal Clarity",
    desc: "Every project we recommend comes with verified approvals, clear title documentation, and full compliance review before we present it to you.",
  },
  {
    icon: Handshake,
    title: "Expert Negotiation Advantage",
    desc: "Our deep developer relationships and market intelligence help you negotiate the best possible price, terms, and payment schedule.",
  },
];

const reraChecklist = [
  "Government-registered project verification",
  "Builder track record & financial health check",
  "Completion timeline validation",
  "Legal title & encumbrance search",
  "Payment schedule transparency",
  "Post-possession support & handover guidance",
];

const stats = [
  { value: "50+", label: "RERA Projects", icon: BadgeCheck },
  { value: "200+", label: "Happy Clients", icon: Eye },
  { value: "100%", label: "Verified Developers", icon: TrendingUp },
];

export function RERASection() {
  const { ref, inView } = useInView(0.1);
  const { ref: statsRef, inView: statsInView } = useInView(0.2);

  return (
    <section
      id="rera"
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0A1628 0%, #060E1A 100%)",
      }}
      data-ocid="rera.section"
    >
      {/* Architectural grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          opacity: 0.6,
        }}
      />

      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(201,168,76,0.25), rgba(46,109,180,0.25), transparent)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div
          ref={ref}
          className={`flex flex-col md:flex-row gap-12 md:gap-16 items-start scroll-reveal-premium ${inView ? "in-view" : ""}`}
        >
          {/* LEFT: Content */}
          <div className="flex-1 min-w-0">
            <span
              className="inline-block px-4 py-1.5 text-xs font-bold rounded-full mb-5 tracking-widest uppercase"
              style={{
                background: "rgba(201,168,76,0.1)",
                color: "#C9A84C",
                border: "1px solid rgba(201,168,76,0.2)",
              }}
            >
              Why It Matters
            </span>

            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[2.75rem] leading-tight text-white mb-5">
              Trusted Access to{" "}
              <span style={{ color: "#C9A84C" }}>RERA-Approved</span>
              <br />
              Projects
            </h2>

            <p className="text-white/55 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
              In an unregulated market, choosing the wrong developer can cost
              you everything. Serenity Realtors acts as your safety net — every
              project we recommend is rigorously verified, legally clear, and
              backed by our expert advisory.
            </p>

            <div className="space-y-4">
              {trustPoints.map((pt, i) => {
                const Icon = pt.icon;
                return (
                  <div
                    key={pt.title}
                    className={`flex gap-4 p-4 rounded-xl border transition-all duration-300 group glass-card-premium stagger-${(i % 6) + 1}`}
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      borderColor: "rgba(255,255,255,0.06)",
                      animation: inView
                        ? `fadeInUp 0.6s ease-out ${0.2 + i * 0.15}s both`
                        : "none",
                    }}
                    data-ocid={`rera.trust_point.${i + 1}`}
                  >
                    <div
                      className="icon-hover w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
                      style={{
                        background: "rgba(201,168,76,0.12)",
                        border: "1px solid rgba(201,168,76,0.2)",
                      }}
                    >
                      <Icon size={18} style={{ color: "#C9A84C" }} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-white text-sm mb-1">
                        {pt.title}
                      </p>
                      <p className="text-white/45 text-xs leading-relaxed">
                        {pt.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Feature card */}
          <div className="w-full md:w-[380px] flex-shrink-0">
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background:
                  "linear-gradient(145deg, rgba(27,58,107,0.6) 0%, rgba(10,22,40,0.9) 100%)",
                border: "1px solid rgba(201,168,76,0.25)",
                borderTopColor: "#C9A84C",
                borderTopWidth: "3px",
                boxShadow:
                  "0 20px 60px rgba(10,22,40,0.5), 0 0 40px rgba(201,168,76,0.06)",
                backdropFilter: "blur(12px)",
                animation: inView
                  ? "fadeInUp 0.6s ease-out 0.35s both"
                  : "none",
              }}
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: "rgba(201,168,76,0.15)",
                      border: "1px solid rgba(201,168,76,0.3)",
                    }}
                  >
                    <ShieldCheck size={20} style={{ color: "#C9A84C" }} />
                  </div>
                  <div>
                    <p className="font-display font-bold text-white text-sm">
                      RERA Verified Process
                    </p>
                    <p className="text-white/40 text-xs">
                      Our 6-point verification system
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {reraChecklist.map((item, i) => (
                    <div
                      key={item}
                      className="flex items-start gap-3"
                      style={{
                        animation: inView
                          ? `fadeInUp 0.5s ease-out ${0.5 + i * 0.08}s both`
                          : "none",
                      }}
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: "#10B981" }}
                      />
                      <p className="text-white/70 text-sm leading-snug">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="mt-6 flex items-center justify-center gap-2 w-full py-3 rounded-xl font-display font-bold text-sm text-[#0A1628] transition-all duration-300 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background: "linear-gradient(135deg, #C9A84C, #dbbf60)",
                  }}
                  data-ocid="rera.explore_button"
                >
                  Explore RERA Projects
                </a>

                <p className="text-center text-white/25 text-xs mt-3">
                  No obligation. Free expert consultation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div
          ref={statsRef}
          className="mt-16 grid grid-cols-3 gap-4 md:gap-8 p-6 md:p-8 rounded-2xl"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(201,168,76,0.12)",
            opacity: statsInView ? 1 : 0,
            transform: statsInView ? "none" : "translateY(20px)",
            transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
          }}
          data-ocid="rera.stats"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="text-center"
                style={{
                  animation: statsInView
                    ? `fadeInUp 0.5s ease-out ${i * 0.1}s both`
                    : "none",
                }}
              >
                <div className="flex justify-center mb-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(201,168,76,0.1)" }}
                  >
                    <Icon size={16} style={{ color: "#C9A84C" }} />
                  </div>
                </div>
                <p
                  className="font-display font-bold text-2xl md:text-3xl"
                  style={{ color: "#C9A84C" }}
                >
                  {stat.value}
                </p>
                <p className="text-white/40 text-xs md:text-sm mt-1">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(46,109,180,0.25), rgba(201,168,76,0.25), transparent)",
        }}
      />
    </section>
  );
}
