import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SystemsDemo } from "@/components/SystemsDemo";
import { CaseStudies } from "@/components/CaseStudies";
import { Capabilities } from "@/components/Capabilities";
import { Process } from "@/components/Process";
import ContactSection from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <SystemsDemo />
        <CaseStudies />
        <Capabilities />
        <Process />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
