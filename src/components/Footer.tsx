import Link from "next/link";
import { Shield, Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer id="footer" className="py-20 border-t border-black/5 bg-[#f4f4f5]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Big CTA Banner */}
        <div className="bg-[#0a0a0a] rounded-[2.5rem] p-12 md:p-20 mb-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 text-white relative overflow-hidden border border-white/10 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.6)]">
          <div className="absolute -top-48 -right-48 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl -z-10 pointer-events-none" />
          
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-neon-blue text-xs font-semibold mb-6">
              <span>Enterprise Sandbox Access</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] mb-6 leading-[1.02]">
              Deploy autonomous agents with absolute financial containment.
            </h2>
            <p className="text-white/60 text-lg font-normal leading-relaxed max-w-xl">
              IntegrityNet provides deterministic guardrails for AI agents operating on live clearing houses and enterprise order books.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto shrink-0">
            <Link href="/contact" className="bg-neon-blue hover:bg-white text-[#0a0a0a] font-extrabold px-9 py-4 rounded-full text-center transition-all duration-300 shadow-[0_0_25px_rgba(212,255,50,0.25)] hover:shadow-[0_0_35px_rgba(255,255,255,0.4)] hover:-translate-y-0.5">
              Contact Us (Demo / Pricing)
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0a0a0a] flex items-center justify-center text-neon-blue shadow-md">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-[#0a0a0a]">IntegrityNet</span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-[#0a0a0a]/60 font-bold tracking-tight">
            <a href="#problem" className="hover:text-[#0a0a0a] transition-colors">Overview</a>
            <a href="#how-it-works" className="hover:text-[#0a0a0a] transition-colors">Architecture</a>
            <a href="#features" className="hover:text-[#0a0a0a] transition-colors">Capabilities</a>
            <Link href="/contact" className="hover:text-[#0a0a0a] transition-colors">Contact Us</Link>
            <a href="https://github.com/Sachit-Juneja/integrity-net" target="_blank" rel="noopener noreferrer" className="hover:text-[#0a0a0a] transition-colors flex items-center gap-1.5">
              <Terminal className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>
        
        <div className="text-center md:flex md:justify-between items-center text-xs font-semibold text-[#0a0a0a]/50 border-t border-black/5 pt-8">
          <div>&copy; 2026 IntegrityNet Security Inc. All rights reserved.</div>
          <div className="mt-4 md:mt-0 flex flex-wrap items-center justify-center gap-6 font-bold">
            <Link href="/compliance" className="hover:text-[#0a0a0a] transition-colors underline decoration-black/20 underline-offset-4">SOC2 Compliance Report</Link>
            <Link href="/privacy" className="hover:text-[#0a0a0a] transition-colors underline decoration-black/20 underline-offset-4">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#0a0a0a] transition-colors underline decoration-black/20 underline-offset-4">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
