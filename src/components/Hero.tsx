"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Terminal, ShieldAlert, CheckCircle2, AlertTriangle, Cpu } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center py-24 px-4 sm:px-8 border-b border-line bg-canvas">
      
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        
        {/* Left Copy: Console Developer Focus */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[4px] bg-surface-2 border border-line text-ink-2 text-xs font-mono font-medium shadow-sm">
            <span className="w-2 h-2 rounded-[2px] bg-[#5a7cff]" />
            <span className="uppercase tracking-widest text-[11px] font-bold">// Zero-Trust Agent Firewall</span>
            <span className="text-muted">|</span>
            <span className="text-[#2fcf7f] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              99.999% SLA
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] text-ink font-sans">
            The deterministic control layer for <span className="text-[#5a7cff] underline decoration-[#5a7cff]/30 underline-offset-8">AI agents.</span>
          </h1>

          <p className="text-base sm:text-lg text-ink-2 leading-relaxed max-w-xl font-normal font-sans">
            Agents move capital across clearing houses, ERPs, and order books. We provide immutable execution boundaries, consensus quorums, and sub-millisecond anomaly interception.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link 
              href="/contact" 
              className="bg-[#5a7cff] hover:bg-[#3f63f5] text-white font-mono font-semibold px-8 py-3.5 rounded-[4px] text-xs uppercase tracking-widest transition-colors border border-[#5a7cff]/40 shadow-sm flex items-center gap-2"
            >
              <span>Contact_Us (Demo & Pricing)</span>
            </Link>
            <a 
              href="#how-it-works" 
              className="bg-surface-2 hover:bg-surface-3 text-ink font-mono font-medium px-7 py-3.5 rounded-[4px] text-xs uppercase tracking-widest border border-line transition-colors flex items-center gap-2"
            >
              <Cpu className="w-3.5 h-3.5 text-[#a37bff]" />
              <span>Inspect_Architecture</span>
            </a>
          </div>

          {/* Console Live Status Bar */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-line text-xs font-mono">
            <div className="space-y-1">
              <div className="text-muted text-[10px] uppercase font-bold tracking-wider">// EVAL_LATENCY</div>
              <div className="text-ink font-bold text-sm sm:text-base">&lt;1.2ms</div>
            </div>
            <div className="space-y-1 border-l border-line pl-4">
              <div className="text-muted text-[10px] uppercase font-bold tracking-wider">// PROTOCOL_RETRY</div>
              <div className="text-[#2fcf7f] font-bold text-sm sm:text-base">0% LEAKAGE</div>
            </div>
            <div className="space-y-1 border-l border-line pl-4">
              <div className="text-muted text-[10px] uppercase font-bold tracking-wider">// AUDIT_MODE</div>
              <div className="text-[#a37bff] font-bold text-sm sm:text-base">ZK_LEDGER</div>
            </div>
          </div>
        </motion.div>

        {/* Right Visual: Console Terminal Window */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative lg:col-span-5"
        >
          <div className="relative rounded-[6px] overflow-hidden border border-line bg-surface shadow-[0_20px_48px_rgba(0,0,0,0.45)]">
            
            {/* Terminal Top Window Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-surface-2 border-b border-line text-xs font-mono">
              <div className="flex items-center gap-2 text-ink-2 font-semibold">
                <Terminal className="w-3.5 h-3.5 text-[#5a7cff]" />
                <span>middleware/intercept.ts</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-[3px] bg-[#2fcf7f]/15 text-[#2fcf7f] border border-[#2fcf7f]/30 font-mono text-[10px] font-bold uppercase">
                  ● ACTIVE_NODE
                </span>
              </div>
            </div>

            {/* Code Content */}
            <div className="p-6 bg-surface font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-ink">
              <pre className="text-ink">
                <code className="block">
                  <span className="text-muted">1</span> <span className="text-[#a37bff]">import</span> {"{ Integrity }"} <span className="text-[#a37bff]">from</span> <span className="text-[#5a7cff]">'@integritynet/sdk'</span>;{"\n\n"}
                  <span className="text-muted">2</span> <span className="text-[#a37bff]">const</span> firewall = <span className="text-[#a37bff]">new</span> <span className="text-[#f5a524]">Integrity</span>(process.env.KEY);{"\n\n"}
                  <span className="text-muted">3</span> <span className="text-muted">// Deterministic financial fence evaluation</span>{"\n"}
                  <span className="text-muted">4</span> <span className="text-[#a37bff]">const</span> check = <span className="text-[#a37bff]">await</span> firewall.<span className="text-[#38bdf8]">verify</span>({"{"}{"\n"}
                  <span className="text-muted">5</span> {"  "}agentId: <span className="text-[#2fcf7f]">'treasury-bot-04'</span>,{"\n"}
                  <span className="text-muted">6</span> {"  "}protocol: <span className="text-[#2fcf7f]">'Stripe_Connect'</span>,{"\n"}
                  <span className="text-muted">7</span> {"  "}action: <span className="text-[#2fcf7f]">'WIRE_TRANSFER'</span>,{"\n"}
                  <span className="text-muted">8</span> {"  "}amount: <span className="text-[#f5a524]">250000.00</span>{"\n"}
                  <span className="text-muted">9</span> {"}"});
                </code>
              </pre>
            </div>

            {/* Terminal Output Panel */}
            <div className="border-t border-line bg-surface-2 p-5 font-mono text-xs">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-[#f5a524] font-bold">
                  <AlertTriangle className="w-4 h-4 text-[#f5a524] shrink-0 animate-pulse" />
                  <span>&gt; DECISION: REVIEW_REQUIRED (QUORUM)</span>
                </div>
                <span className="text-[10px] text-muted uppercase font-bold">0.84ms</span>
              </div>
              
              <div className="text-ink-2 pl-6 border-l-2 border-[#f5a524]/50 ml-1 leading-normal">
                <span className="text-ink font-bold">Risk Score [82/100]:</span> Transfer velocity exceeds 30-day baseline by 4.2x. Interception lock engaged; routing to supervisor multi-sig quorum.
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
