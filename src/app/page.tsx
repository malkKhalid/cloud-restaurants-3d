"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BrandsSection from "@/components/BrandsSection";
import B2BSection from "@/components/B2BSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingLogoBackground from "@/components/FloatingLogoBackground";

export default function Home() {
  return (
    <>
      <FloatingLogoBackground />
      <Navbar />
      <main>
        <HeroSection />
        <BrandsSection />
        <B2BSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
