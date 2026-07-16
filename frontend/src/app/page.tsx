import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { CinematicJourney } from "@/components/home/CinematicJourney";
import { Introduction } from "@/components/home/Introduction";
import { WhyReverie } from "@/components/home/WhyReverie";
import { FeaturedRooms } from "@/components/home/FeaturedRooms";
import { Experiences } from "@/components/home/Experiences";
import { DiningPreview } from "@/components/home/DiningPreview";
import { PackagesPreview } from "@/components/home/PackagesPreview";
import { GallerySection } from "@/components/home/GallerySection";
import { VideoGallery } from "@/components/home/VideoGallery";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { InstagramGrid } from "@/components/home/InstagramGrid";
import { Newsletter } from "@/components/home/Newsletter";
import { LocationSection } from "@/components/home/LocationSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <CinematicJourney />
        <Introduction />
        <WhyReverie />
        <FeaturedRooms />
        <Experiences />
        <DiningPreview />
        <PackagesPreview />
        <GallerySection />
        <VideoGallery />
        <Stats />
        <Testimonials />
        <InstagramGrid />
        <Newsletter />
        <LocationSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
