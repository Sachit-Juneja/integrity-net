import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { HowItWorks } from "@/components/HowItWorks";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-neon-blue/30 selection:text-[#121212] bg-[#f4f4f5]">
      
      {/* Massive Dark Hero Island */}
      <div className="m-4 md:m-6 bg-[#121212] rounded-[2.5rem] overflow-hidden text-white shadow-2xl">
        <Navbar />
        <Hero />
      </div>

      <Problem />
      <HowItWorks />
      <Features />
      <Pricing />
      <Footer />
    </main>
  );
}
