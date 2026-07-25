"use client";

import { motion } from "framer-motion";
import { Activity, Network, CheckCircle2, XCircle, AlertTriangle, Cpu, ArrowRight } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative bg-[#f4f4f5]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <div className="text-xs font-mono uppercase text-[#0a0a0a]/50 tracking-widest mb-4 font-semibold">
            // Core Architecture
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] text-[#0a0a0a] mb-6 leading-tight">
            How IntegrityNet protects your money in real time.
          </h2>
          <p className="text-[#0a0a0a]/70 text-lg sm:text-xl font-medium leading-relaxed">
            A zero-latency consensus layer that inspects, cryptographically certifies, or terminates autonomous transaction intents before broadcast.
          </p>
        </div>

        {/* Bento Box Grid */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Box 1: Evaluate */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-neon-blue text-[#0a0a0a] rounded-[2.5rem] p-10 flex flex-col justify-between relative overflow-hidden group shadow-[0_15px_40px_rgba(212,255,50,0.25)] hover:shadow-[0_20px_50px_rgba(212,255,50,0.35)] transition-all duration-300 hover:-translate-y-1"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#0a0a0a] text-neon-blue flex items-center justify-center mb-8 shadow-md">
                <Activity className="w-7 h-7" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#0a0a0a]/60 font-bold mb-2">Phase 01 // Interception</div>
              <h3 className="text-3xl font-extrabold mb-4 tracking-tight">Evaluate</h3>
              <p className="text-[#0a0a0a]/80 text-base font-medium leading-relaxed">
                Intercept every LLM agent action via our 1.2ms ultra-low-latency gRPC evaluation proxy before hitting Stripe or blockchain mempools.
              </p>
            </div>
            <div className="mt-12 pt-6 border-t border-black/10 flex items-center justify-between font-mono text-xs font-bold uppercase text-[#0a0a0a]">
              <span>Latency: &lt;1.2ms</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>

          {/* Box 2: Graph */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-[2.5rem] p-10 flex flex-col justify-between relative overflow-hidden group border border-black/[0.06] shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#f4f4f5] border border-black/5 flex items-center justify-center mb-8 text-[#0a0a0a] group-hover:bg-[#0a0a0a] group-hover:text-white transition-colors duration-300">
                <Network className="w-7 h-7" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#0a0a0a]/50 font-semibold mb-2">Phase 02 // Synthesis</div>
              <h3 className="text-3xl font-extrabold mb-4 tracking-tight text-[#0a0a0a]">Graph</h3>
              <p className="text-[#0a0a0a]/70 text-base font-normal leading-relaxed">
                Cross-reference the intent against historical identity graphs, cross-platform spend bounds, and organization policy engines.
              </p>
            </div>
            <div className="mt-12 pt-6 border-t border-black/5 flex items-center justify-between font-mono text-xs font-semibold text-[#0a0a0a]/50">
              <span>Zero-Knowledge Proof</span>
              <Cpu className="w-4 h-4" />
            </div>
          </motion.div>

          {/* Box 3: Decide */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-[#0a0a0a] text-white rounded-[2.5rem] p-10 flex flex-col justify-between relative overflow-hidden group border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-1"
          >
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-white/50 font-semibold mb-2">Phase 03 // Enforcement</div>
              <h3 className="text-3xl font-extrabold mb-6 tracking-tight text-white">Decide & Enforce</h3>
              <p className="text-white/60 text-sm font-normal mb-8 leading-relaxed">
                Instantly resolve transaction attempts with immutable verification logs.
              </p>
            </div>
            
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center gap-3 bg-white/[0.04] border border-white/10 rounded-2xl p-3.5 backdrop-blur-sm">
                <CheckCircle2 className="w-5 h-5 text-neon-blue shrink-0" />
                <span className="text-xs font-mono font-bold text-white tracking-widest uppercase">ALLOW_EXECUTION</span>
              </div>
              <div className="flex items-center gap-3 bg-rose-500/10 border border-rose-500/20 rounded-2xl p-3.5 backdrop-blur-sm">
                <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                <span className="text-xs font-mono font-bold text-rose-300 tracking-widest uppercase">TERMINATE_ROGUE</span>
              </div>
              <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl p-3.5 backdrop-blur-sm">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 animate-pulse" />
                <span className="text-[11px] font-mono font-bold text-amber-300 tracking-widest uppercase break-all">REQUIRE_HUMAN_QUORUM</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
