"use client";

import Navbar from '@/components/Navbar';
import Preloader from '@/components/Preloader';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Services from '@/components/Services';
import ToolCarousel from '@/components/ToolCarousel';
import WhyUs from '@/components/WhyUs';
import Testimonials from '@/components/Testimonials';
import Team from '@/components/Team';
import Pricing from '@/components/Pricing';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main className="home-sections">
        <Hero />
        <Stats />
        <About />
        <Services />
        <ToolCarousel />
        <WhyUs />
        <Testimonials />
        <Team />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
