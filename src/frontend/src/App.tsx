import { useRef } from "react";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { Navbar } from "./components/Navbar";
import { StickyMobileBar } from "./components/StickyMobileBar";
import { About } from "./sections/About";
import { FeaturedProperties } from "./sections/FeaturedProperties";
import { Footer } from "./sections/Footer";
import { HeroSection } from "./sections/HeroSection";
import { LeadCapture } from "./sections/LeadCapture";
import { PuneWestAuthority } from "./sections/PuneWestAuthority";
import { RERASection } from "./sections/RERASection";
import { Testimonials } from "./sections/Testimonials";
import { TrustBar } from "./sections/TrustBar";
import { WhyChooseUs } from "./sections/WhyChooseUs";

export default function App() {
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="min-h-screen bg-background"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <Navbar />

      <main>
        <HeroSection onGetOptions={scrollToContact} />
        <TrustBar />
        <section id="properties">
          <FeaturedProperties />
        </section>
        <RERASection />
        <WhyChooseUs />
        <PuneWestAuthority />
        <Testimonials />
        <section id="contact" ref={contactRef}>
          <LeadCapture />
        </section>
        <About />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <StickyMobileBar onGetOptions={scrollToContact} />
    </div>
  );
}
