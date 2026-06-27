import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Pricing from "@/components/Pricing";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="noise">
      <Navigation />
      <Hero />
      <Services />
      <Work />
      <Pricing />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
