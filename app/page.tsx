import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { ServicesSection } from "@/components/landing/services-section";
import { WhyUsSection } from "@/components/landing/why-us-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { IndustriesSection } from "@/components/landing/industries-section";
import { AiReceptionistSection } from "@/components/landing/ai-receptionist-section";
import { BookingDemoSection } from "@/components/landing/booking-demo-section";
import { PortfolioSection } from "@/components/landing/portfolio-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { FaqSection } from "@/components/landing/faq-section";
import { ContactSection } from "@/components/landing/contact-section";
import { FooterSection } from "@/components/landing/footer-section";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="relative min-h-screen overflow-x-hidden noise-overlay">
        <HeroSection />
        <ServicesSection />
        <WhyUsSection />
        <HowItWorksSection />
        <IndustriesSection />
        <AiReceptionistSection />
        <BookingDemoSection />
        <PortfolioSection />
        <PricingSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
