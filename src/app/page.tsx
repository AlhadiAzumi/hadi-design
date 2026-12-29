import { Hero } from "@/components/hero";
import { WorkSection } from "@/components/work-section";
import { ServicesSection } from "@/components/services-section";
import { AboutSection } from "@/components/about-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <WorkSection />
      <ServicesSection />
      <AboutSection />
      <Footer />
    </main>
  );
}
