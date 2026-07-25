import Link from "next/link";
import { Shield, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer id="footer" className="py-20 bg-[#f4f4f5] px-6 md:px-12 border-t border-black/[0.05]">
      <div className="max-w-7xl mx-auto">
        
        {/* Massive High-Contrast Dark Island CTA */}
        <div className="bg-[#0e0f11] text-white rounded-[3rem] p-10 md:p-20 mb-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.4)] relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-gradient-to-br from-[#5a7cff]/30 to-transparent blur-3xl rounded-full pointer-events-none" />
          
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#5a7cff] border border-[#5a7cff]/30 text-xs font-semibold mb-6">
              <span>Enterprise Sandbox Access</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] mb-6 leading-[1.05] text-white">
              Deploy autonomous agents with absolute financial containment.
            </h2>
            <p className="text-white/70 text-lg sm:text-xl font-normal leading-relaxed">
              IntegrityNet provides deterministic safety boundaries for AI agents operating on live clearing houses and production order books.
            </p>
          </div>
          
          <div className="shrink-0 relative z-10">
            <Link 
              href="/contact" 
              className="bg-[#5a7cff] hover:bg-[#3f63f5] text-white font-semibold px-9 py-5 rounded-2xl text-base transition-all duration-300 shadow-[0_10px_30px_rgba(90,124,255,0.35)] hover:shadow-[0_15px_45px_rgba(90,124,255,0.5)] hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              <span>Contact Us (Pricing & Demo)</span>
              <ArrowUpRight className="w-5 h-5 text-white" />
            </Link>
          </div>
        </div>

        {/* Navigation Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 text-sm text-[#0a0a0a]">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#5a7cff]/15 border border-[#5a7cff]/30 flex items-center justify-center text-[#5a7cff]">
              <Shield className="w-4 h-4" />
            </div>
            <span className="font-bold text-lg tracking-tight text-[#0a0a0a]">IntegrityNet</span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-9 text-[#0a0a0a]/70 font-semibold tracking-tight">
            <a href="#problem" className="hover:text-[#0a0a0a] transition-colors">Overview</a>
            <a href="#how-it-works" className="hover:text-[#0a0a0a] transition-colors">Architecture</a>
            <a href="#features" className="hover:text-[#0a0a0a] transition-colors">Capabilities</a>
            <Link href="/contact" className="hover:text-[#5a7cff] transition-colors">Contact Us</Link>
            <a 
              href="https://github.com/Sachit-Juneja/integrity-net" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-[#0a0a0a] transition-colors flex items-center gap-1.5"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
        
        {/* Legal Bottom Bar */}
        <div className="text-center md:flex md:justify-between items-center text-xs font-medium text-[#0a0a0a]/50 border-t border-black/[0.08] pt-8">
          <div>&copy; 2026 IntegrityNet Security Inc. All rights reserved.</div>
          <div className="mt-4 md:mt-0 flex flex-wrap items-center justify-center gap-8 font-semibold text-[#0a0a0a]/70">
            <Link href="/compliance" className="hover:text-[#5a7cff] transition-colors">SOC2 Compliance Report</Link>
            <Link href="/privacy" className="hover:text-[#5a7cff] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#5a7cff] transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
