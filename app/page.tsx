import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import RoomShowcase from "@/components/room-showcase"
import AmenitiesSection from "@/components/amenities-section"
import Gallery from "@/components/gallery"
import Testimonials from "@/components/testimonials"
import BookingSection from "@/components/booking-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <RoomShowcase />
      <AmenitiesSection />
      <Gallery />
      <Testimonials />
      <BookingSection />
      <Footer />
    </main>
  )
}
