import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProgramSection } from "@/components/program-section"
import { InstructorsSection } from "@/components/instructors-section"
import { PricingSection } from "@/components/pricing-section"
import { ApplicationSection } from "@/components/application-section"
import { FAQSection } from "@/components/faq-section"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PhotoSection } from "@/components/photo-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <PhotoSection />
        <AboutSection />
        <ProgramSection />
        <InstructorsSection />
        <PricingSection />
        <FAQSection />
        <ApplicationSection />
      </main>
      <Footer />
    </div>
  )
}
