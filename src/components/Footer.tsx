import Link from "next/link";
import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Big CTA Banner */}
        <div className="bg-neon-blue rounded-[2.5rem] p-12 md:p-16 mb-16 flex flex-col md:flex-row items-center justify-between gap-8 text-[#121212] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 leading-tight">
              Join IntegrityNet & order your API keys in a flash
            </h2>
            <p className="text-[#121212]/80 text-lg font-medium">
              Secure your agent fleets today. Build with absolute confidence.
            </p>
          </div>
          <a href="#pricing" className="bg-[#121212] hover:bg-black text-white font-bold px-8 py-4 rounded-full transition-all shrink-0">
            Get Started
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-neon-blue" />
            <span className="font-semibold text-lg tracking-tight">IntegrityNet</span>
          </Link>

          <div className="flex items-center gap-6 text-sm text-foreground/60">
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How it works</a>
            <a href="#problem" className="hover:text-foreground transition-colors">Network</a>
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          </div>
          
          <a href="#pricing" className="bg-neon-blue hover:bg-neon-blue/90 text-[#121212] font-bold px-6 py-2.5 rounded-full text-sm transition-all shadow-sm">
            Start Building
          </a>
        </div>
        
        <div className="text-center text-sm text-foreground/40 border-t border-white/5 pt-8">
          &copy; 2026 IntegrityNet, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
