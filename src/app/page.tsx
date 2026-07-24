import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-neon-blue/30 selection:text-white">
      <Navbar />
      <Hero />
    </main>
  );
}
