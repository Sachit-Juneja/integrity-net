import Link from "next/link";
import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-neon-blue" />
            <span className="font-semibold text-lg tracking-tight">IntegrityNet</span>
          </Link>

          <div className="flex items-center gap-6 text-sm text-foreground/60">
            <Link href="#developers" className="hover:text-foreground transition-colors">Developers</Link>
            <Link href="#network" className="hover:text-foreground transition-colors">Network</Link>
            <Link href="#company" className="hover:text-foreground transition-colors">Company</Link>
            <Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
          </div>
          
          <button className="bg-neon-blue hover:bg-neon-blue/90 text-background font-semibold px-6 py-2 rounded-md text-sm transition-all shadow-[0_0_15px_rgba(0,229,255,0.3)]">
            Start Building
          </button>
        </div>
        
        <div className="text-center text-sm text-foreground/40 border-t border-white/5 pt-8">
          &copy; 2026 IntegrityNet, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
