import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { WelcomeSection } from "@/components/welcome-section"
import { StatsSection } from "@/components/stats-section"
import { GallerySection } from "@/components/gallery-section"
import { RitualsSection } from "@/components/rituals-section"
import { HistorySection } from "@/components/history-section"
import { LocationSection } from "@/components/location-section"
import { FounderSection } from "@/components/founder-section"
import { SponsorsSection } from "@/components/sponsors-section"
import { ProjectsSection } from "@/components/projects-section"
import { MonasticSection } from "@/components/monastic-section"
import { DonationsSection } from "@/components/donations-section"
import { EventsSection } from "@/components/events-section"
import { FoundationSection } from "@/components/foundation-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WelcomeSection />
        <StatsSection />
        <GallerySection />
        <RitualsSection />
        <HistorySection />
        <LocationSection />
        <FounderSection />
        <SponsorsSection />
        <ProjectsSection />
        <MonasticSection />
        <DonationsSection />
        <EventsSection />
        <FoundationSection />
      </main>
      <Footer />
    </>
  )
}
