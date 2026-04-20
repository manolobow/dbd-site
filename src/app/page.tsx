import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Fighters from "@/components/Fighters";
import Perks from "@/components/Perks";
import Manifesto from "@/components/Manifesto";
import ForSection from "@/components/ForSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Brands />
      <Fighters />
      <Perks />
      <Manifesto />
      <ForSection />
      <Footer />
    </main>
  );
}
