"use client";

import { motion } from "framer-motion";
import { Activity, Network, CheckCircle2, XCircle, AlertTriangle, Cpu, ArrowRight } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 relative bg-[#f4f4f5] border-t border-black/[0.05]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <div className="text-sm font-semibold uppercase tracking-wider text-[#5a7cff] mb-4">
            Core Architecture
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] text-[#0a0a0a] mb-6 leading-tight">
            How IntegrityNet controls capital in real time.
          </h2>
          <p className="text-[#0a0a0a]/70 text-lg sm:text-xl font-normal leading-relaxed">
            A high-throughput evaluation plane that inspects, cryptographically attests, or terminates autonomous transaction intents before wire broadcast.
          </p>
        </div>

        {/* Bento Box Grid */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Box 1: Evaluate - Zayn Cobalt Blue Island */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#5a7cff] text-white rounded-[2.5rem] p-10 flex flex-col justify-between relative overflow-hidden shadow-[0_20px_50px_rgba(90,124,255,0.25)] hover:shadow-[0_25px_60px_rgba(90,124,255,0.35)] transition-all duration-300 hover:-translate-y-1"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#0e0f11] text-[#5a7cff] flex items-center justify-center mb-8 shadow-md">
                <Activity className="w-7 h-7" />
              </div>
              <div className="text-xs uppercase tracking-widest text-white/80 font-bold mb-3">Phase 01 • Interception</div>
              <h3 className="text-3xl font-extrabold mb-4 tracking-tight">Evaluate</h3>
              <p className="text-white/90 text-base font-normal leading-relaxed">
                Intercept every LLM agent action via our ultra-low-latency gRPC evaluation proxy before hitting bank rails or blockchain mempools.
              </p>
            </div>
            <div className="mt-12 pt-6 border-t border-white/20 flex items-center justify-between font-mono text-xs font-bold uppercase text-white">
              <span>Latency: &lt; 1.2ms</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>

          {/* Box 2: Graph - High Contrast White Island */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="bg-white text-[#0a0a0a] rounded-[2.5rem] p-10 flex flex-col justify-between relative overflow-hidden border border-black/[0.06] shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 group"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#f4f4f5] border border-black/5 flex items-center justify-center mb-8 text-[#a37bff] group-hover:bg-[#a37bff] group-hover:text-white transition-all duration-300">
                <Network className="w-7 h-7" />
              </div>
              <div className="text-xs uppercase tracking-widest text-[#0a0a0a]/50 font-bold mb-3">Phase 02 • Synthesis</div>
              <h3 className="text-3xl font-extrabold mb-4 tracking-tight text-[#0a0a0a]">Graph</h3>
              <p className="text-[#0a0a0a]/70 text-base font-normal leading-relaxed">
                Cross-reference agent intents against real-time identity graphs, multi-tenant spend bounds, and cryptographic policy engines.
              </p>
            </div>
            <div className="mt-12 pt-6 border-t border-black/5 flex items-center justify-between font-mono text-xs font-semibold text-[#0a0a0a]/50">
              <span>Zero-Knowledge Proof</span>
              <Cpu className="w-4 h-4 text-[#a37bff]" />
            </div>
          </motion.div>

          {/* Box 3: Decide & Enforce - Deep Graphite Island */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-[#0e0f11] text-white rounded-[2.5rem] p-10 flex flex-col justify-between relative overflow-hidden border border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1"
          >
            <div>
              <div className="text-xs uppercase tracking-widest text-white/50 font-bold mb-3">Phase 03 • Enforcement</div>
              <h3 className="text-3xl font-extrabold mb-6 tracking-tight text-white">Decide & Enforce</h3>
              <p className="text-white/65 text-sm font-normal mb-8 leading-relaxed">
                Instantly resolve transaction attempts with immutable decision ledgers.
              </p>
            </div>
            
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between bg-[#141618] border border-white/10 rounded-2xl p-4">
                <div className="flex items-center gap-3 text-[#10b981]">
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] shrink-0" />
                  <span className="text-sm font-semibold tracking-tight text-white">Allow Execution</span>
                </div>
                <span className="text-xs font-mono text-white/40">Verified</span>
              </div>

              <div className="flex items-center justify-between bg-rose-500/10 border border-rose-500/20 rounded-2xl p-4">
                <div className="flex items-center gap-3 text-rose-400">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  <span className="text-sm font-semibold tracking-tight text-rose-200">Terminate Rogue</span>
                </div>
                <span className="text-xs font-mono text-rose-400/80">Blocked</span>
              </div>

              <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4">
                <div className="flex items-center gap-3 text-amber-400">
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span className="text-sm font-semibold tracking-tight text-amber-200">Require Quorum</span>
                </div>
                <span className="text-xs font-mono text-amber-400/80">Paused</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
