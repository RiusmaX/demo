import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Bestsellers from "@/components/Bestsellers";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Bestsellers />
        <Features />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
