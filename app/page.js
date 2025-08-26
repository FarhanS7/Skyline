import CTASection from "@/components/main/CTASection";
import Footer from "@/components/main/Footer";
import { HeroParallaxDemo } from "@/components/main/HeroSection";
import Navbar from "@/components/main/Navbar";
import ServicesSection from "@/components/main/Service";
import { WorkflowAndWhyChooseUs } from "@/components/main/WorkFow";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroParallaxDemo />
      <ServicesSection />

      <WorkflowAndWhyChooseUs />
      <CTASection />
      <Footer />
    </>
  );
}
