import { getContent } from "@/lib/api";
import { AboutService } from "@/components/AboutService";
import { Chefs } from "@/components/Chefs";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MenuPack } from "@/components/MenuPack";
import { MobileApp } from "@/components/MobileApp";
import { Navbar } from "@/components/Navbar";
import { PopularDishes } from "@/components/PopularDishes";
import { ReservationCTA } from "@/components/ReservationCTA";
import { ReservationProvider } from "@/components/ReservationProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Testimonials } from "@/components/Testimonials";

export default async function Home() {
  const content = await getContent();

  return (
    <ReservationProvider>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <PopularDishes dishes={content.popular_dishes} />
        <AboutService features={content.features} />
        <MenuPack categories={content.categories} />
        <ReservationCTA />
        <Testimonials items={content.testimonials} />
        <Chefs chefs={content.chefs} />
        <MobileApp />
      </main>
      <Footer />
    </ReservationProvider>
  );
}
