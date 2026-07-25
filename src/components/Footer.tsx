import Link from "next/link";
import { Shield, Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer id="footer" className="py-20 bg-canvas text-ink border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Big Console CTA Panel */}
        <div className="bg-surface rounded-[6px] p-10 md:p-16 mb-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 border border-line shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-[#5a7cff]" />
          
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-[#5a7cff]/15 text-[#5a7cff] border border-[#5a7cff]/30 font-mono text-xs font-bold uppercase tracking-wider mb-6">
              <span>● ENTERPRISE_SANDBOX_ACCESS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-5 leading-tight text-ink font-sans">
              Deploy autonomous agents with absolute financial containment.
            </h2>
            <p className="text-ink-2 text-base sm:text-lg font-normal leading-relaxed font-sans">
              IntegrityNet provides deterministic guardrails for AI agents operating on live clearing houses and enterprise order books.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto shrink-0">
            <Link 
              href="/contact" 
              className="bg-[#5a7cff] hover:bg-[#3f63f5] text-white font-mono font-semibold px-9 py-4 rounded-[4px] text-center text-xs uppercase tracking-widest transition-colors border border-[#5a7cff]/40 shadow-sm"
            >
              Contact_Us (Demo & Pricing)
            </Link>
          </div>
        </div>

        {/* Footer Links & Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 font-mono text-xs">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[4px] bg-surface border border-line flex items-center justify-center text-[#5a7cff]">
              <Shield className="w-4 h-4" />
            </div>
            <span className="font-bold text-base tracking-tight text-ink">IntegrityNet_Console</span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-8 text-ink-2 font-semibold">
            <a href="#problem" className="hover:text-ink transition-colors">// Overview</a>
            <a href="#how-it-works" className="hover:text-ink transition-colors">// Architecture</a>
            <a href="#features" className="hover:text-ink transition-colors">// Capabilities</a>
            <Link href="/contact" className="hover:text-ink transition-colors">// Contact_Us</Link>
            <a href="https://github.com/Sachit-Juneja/integrity-net" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#5a7cff]" />
              <span>GitHub_Repo</span>
            </a>
          </div>
        </div>
        
        {/* Legal & Compliance Bottom Bar */}
        <div className="text-center md:flex md:justify-between items-center text-xs font-mono font-medium text-muted border-t border-line pt-8">
          <div>&copy; 2026 IntegrityNet Security Inc. // All rights reserved.</div>
          <div className="mt-4 md:mt-0 flex flex-wrap items-center justify-center gap-6 text-ink-2 font-bold">
            <Link href="/compliance" className="hover:text-[#5a7cff] transition-colors">[SOC2_Compliance_Report]</Link>
            <Link href="/privacy" className="hover:text-[#5a7cff] transition-colors">[Privacy_Policy]</Link>
            <Link href="/terms" className="hover:text-[#5a7cff] transition-colors">[Terms_of_Service]</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
