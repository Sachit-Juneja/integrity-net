"use client";

import { motion } from "framer-motion";
import { Activity, Network, CheckCircle2, XCircle, AlertTriangle, Cpu, ArrowRight } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 relative bg-canvas border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <div className="text-xs font-mono uppercase text-muted tracking-widest mb-3 font-bold">
            // 02_CORE_INTERCEPTION_ARCHITECTURE
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink mb-5 leading-tight">
            How IntegrityNet controls capital in real time.
          </h2>
          <p className="text-ink-2 text-base sm:text-lg font-normal leading-relaxed">
            A deterministic verification gateway that evaluates, cryptographically attests, or blocks autonomous AI transaction intents before wire broadcast.
          </p>
        </div>

        {/* Console Architecture Panels Grid */}
        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          
          {/* Box 1: Evaluate */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface rounded-[6px] p-8 flex flex-col justify-between border border-line shadow-sm hover:bg-surface-2 transition-colors duration-200"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-10 h-10 rounded-[4px] bg-surface-2 border border-line flex items-center justify-center text-[#5a7cff]">
                  <Activity className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-[3px] bg-[#5a7cff]/15 text-[#5a7cff] border border-[#5a7cff]/30 font-mono text-[10px] font-bold uppercase tracking-wider">
                  PHASE_01 // INTERCEPT
                </span>
              </div>
              
              <h3 className="text-2xl font-bold mb-3 tracking-tight text-ink font-mono">01 / Evaluate</h3>
              <p className="text-ink-2 text-sm sm:text-base font-normal leading-relaxed">
                Intercept every autonomous LLM agent call via our sub-1.2ms high-throughput gRPC proxy before reaching bank rails or mempools.
              </p>
            </div>

            <div className="mt-12 pt-4 border-t border-line flex items-center justify-between font-mono text-xs font-semibold text-muted">
              <span>[EVAL_WINDOW: &lt;1.2ms]</span>
              <ArrowRight className="w-4 h-4 text-[#5a7cff]" />
            </div>
          </motion.div>

          {/* Box 2: Graph */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="bg-surface rounded-[6px] p-8 flex flex-col justify-between border border-line shadow-sm hover:bg-surface-2 transition-colors duration-200"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-10 h-10 rounded-[4px] bg-surface-2 border border-line flex items-center justify-center text-[#a37bff]">
                  <Network className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-[3px] bg-[#a37bff]/15 text-[#a37bff] border border-[#a37bff]/30 font-mono text-[10px] font-bold uppercase tracking-wider">
                  PHASE_02 // SYNTHESIS
                </span>
              </div>
              
              <h3 className="text-2xl font-bold mb-3 tracking-tight text-ink font-mono">02 / Graph</h3>
              <p className="text-ink-2 text-sm sm:text-base font-normal leading-relaxed">
                Cross-reference agent intent against real-time entity graphs, multi-tenant spending bounds, and cryptographic organization policy engines.
              </p>
            </div>

            <div className="mt-12 pt-4 border-t border-line flex items-center justify-between font-mono text-xs font-semibold text-muted">
              <span>[ZK_VERIFICATION_ENABLED]</span>
              <Cpu className="w-4 h-4 text-[#a37bff]" />
            </div>
          </motion.div>

          {/* Box 3: Decide */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-surface rounded-[6px] p-8 flex flex-col justify-between border border-line shadow-sm hover:bg-surface-2 transition-colors duration-200"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="text-xs font-mono uppercase tracking-wider text-muted font-bold">
                  PHASE_03 // RESOLUTION
                </div>
                <span className="w-2 h-2 rounded-full bg-[#2fcf7f]" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight text-ink font-mono">03 / Decide & Enforce</h3>
              <p className="text-ink-2 text-sm font-normal mb-8 leading-relaxed">
                Instantly enforce deterministic outcomes logged to immutable ledgers.
              </p>
            </div>
            
            {/* Zayn's Solid Status Signal Chips */}
            <div className="space-y-3 font-mono text-xs font-semibold">
              <div className="flex items-center justify-between bg-surface-2 border border-line rounded-[4px] p-3">
                <div className="flex items-center gap-2 text-[#2fcf7f]">
                  <CheckCircle2 className="w-4 h-4 text-[#2fcf7f] shrink-0" />
                  <span>ALLOW</span>
                </div>
                <span className="text-[11px] text-muted">&gt; EXECUTE_WIRE</span>
              </div>
              
              <div className="flex items-center justify-between bg-surface-2 border border-line rounded-[4px] p-3">
                <div className="flex items-center gap-2 text-[#f5a524]">
                  <AlertTriangle className="w-4 h-4 text-[#f5a524] shrink-0" />
                  <span>REVIEW</span>
                </div>
                <span className="text-[11px] text-muted">&gt; QUORUM_REQ</span>
              </div>
              
              <div className="flex items-center justify-between bg-surface-2 border border-line rounded-[4px] p-3">
                <div className="flex items-center gap-2 text-[#ff4d4f]">
                  <XCircle className="w-4 h-4 text-[#ff4d4f] shrink-0" />
                  <span>BLOCK</span>
                </div>
                <span className="text-[11px] text-muted">&gt; KILL_SESSION</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
