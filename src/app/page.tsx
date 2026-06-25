import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeSection from "@/components/MarqueeSection";
import ExtensionsSection from "@/components/ExtensionsSection";
import CategoriesSection from "@/components/CategoriesSection";
import HowSection from "@/components/HowSection";
import DevSection from "@/components/DevSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarqueeSection />
        <ExtensionsSection />
        <CategoriesSection />
        <HowSection />
        <DevSection />
      </main>
      <Footer />
    </>
  );
}
