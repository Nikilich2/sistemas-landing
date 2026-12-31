import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CaseStudies } from "@/components/CaseStudies";
import { TechStack } from "@/components/TechStack";
import ContactSection from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ParticleBackdrop } from "@/components/ParticleBackdrop";

export default function HomePage() {
  return (
    <>
      <ParticleBackdrop />
      <Header />
      <main id="main-content" className="page-main">
        <Hero />
        <CaseStudies />
        <TechStack />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
