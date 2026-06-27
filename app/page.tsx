import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import OurStory from "@/components/sections/OurStory";
import SignatureDishes from "@/components/sections/SignatureDishes";
import Testimonials from "@/components/sections/Testimonials";
import ReserveCTA from "@/components/sections/ReserveCTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <OurStory />
        <SignatureDishes />
        <Testimonials />
        <ReserveCTA />
      </main>
      <Footer />
    </>
  );
}
