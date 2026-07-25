import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { HowItWorks } from "@/components/HowItWorks";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-neon-blue/30 selection:text-[#121212] bg-[#f4f4f5]">
      
      {/* Massive Dark Hero Island */}
      <div className="m-3 md:m-5 bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden text-white shadow-[0_25px_70px_-15px_rgba(0,0,0,0.5)]">
        <Navbar />
        <Hero />
      </div>

      <Problem />
      <HowItWorks />
      <Features />
      <Footer />
    </main>
  );
}
