import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { HowItWorks } from "@/components/HowItWorks";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-neon-blue/30 selection:text-white">
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
    </main>
  );
}
