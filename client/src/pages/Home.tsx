import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { ClinicVideo } from "@/components/sections/ClinicVideo";
import { Treatments } from "@/components/sections/Treatments";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Specialist } from "@/components/sections/Specialist";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Location } from "@/components/sections/Location";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-[100dvh] overflow-x-clip font-sans">
      <Navbar />
      <div className="relative">
        <Hero />
        <Specialist />
      </div>
      <BeforeAfter />
      <ClinicVideo />
      <div className="relative">
        <Experience />
        <Treatments />
      </div>
      <Testimonials />
      <FAQ />
      <div id="contact" className="scroll-mt-[var(--elo-anchor-gap)]">
        <Location />
      </div>
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
