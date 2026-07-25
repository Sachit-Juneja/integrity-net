"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowUpRight, Lock, Activity } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[88vh] flex items-center py-20 px-6 md:px-12 bg-[#f4f4f5] overflow-hidden">
      
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-10 items-center relative z-10">
        
        {/* Left Copy: High-Contrast Editorial Authority */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-black/[0.06] shadow-[0_4px_15px_rgba(0,0,0,0.03)] text-[#0a0a0a] text-xs font-semibold tracking-tight">
            <span className="w-2 h-2 rounded-full bg-[#5a7cff]" />
            <span>Zero-Trust AI Agent Firewall</span>
            <span className="text-black/20">•</span>
            <span className="text-[#10b981] flex items-center gap-1 font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#10b981]" />
              99.999% SLA Uptime
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] leading-[1.02] text-[#0a0a0a]">
            The deterministic control layer for <span className="text-[#5a7cff] underline decoration-[#5a7cff]/30 underline-offset-8">AI agents.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#0a0a0a]/75 leading-relaxed max-w-xl font-normal tracking-tight">
            Agents move capital across clearing houses, ERPs, and exchange payment rails. We enforce immutable execution boundaries, consensus quorums, and sub-millisecond anomaly interception.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link 
              href="/contact" 
              className="bg-[#0a0a0a] hover:bg-[#202020] text-white font-semibold px-8 py-4 rounded-2xl text-base transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>Contact Us for Pricing & Demo</span>
              <ArrowUpRight className="w-5 h-5 text-[#5a7cff]" />
            </Link>
            <a 
              href="#how-it-works" 
              className="bg-white/80 hover:bg-white text-[#0a0a0a] font-semibold px-7 py-4 rounded-2xl text-base border border-black/[0.08] transition-all duration-300 hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)]"
            >
              Explore Architecture
            </a>
          </div>

          {/* Real-time Telemetry Bar */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-black/[0.08]">
            <div>
              <div className="text-xs font-semibold text-[#0a0a0a]/50 uppercase tracking-wider mb-1">Evaluation Latency</div>
              <div className="text-2xl font-bold tracking-tight text-[#0a0a0a]">&lt; 1.2ms</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#0a0a0a]/50 uppercase tracking-wider mb-1">Unauthorized Spend</div>
              <div className="text-2xl font-bold tracking-tight text-[#10b981]">0% Leakage</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#0a0a0a]/50 uppercase tracking-wider mb-1">Audit Ledger</div>
              <div className="text-2xl font-bold tracking-tight text-[#5a7cff]">Zero-Knowledge</div>
            </div>
          </div>
        </motion.div>

        {/* Right Visual: Sophisticated Dark Code Island */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative lg:col-span-5"
        >
          <div className="absolute -inset-2 bg-gradient-to-b from-[#5a7cff]/25 to-transparent blur-3xl rounded-[3rem] opacity-70 pointer-events-none" />
          
          <div className="relative rounded-[2.2rem] overflow-hidden border border-black/8 bg-[#0e0f11] shadow-[0_25px_80px_rgba(0,0,0,0.25)]">
            
            {/* Code Window Top Header Bar */}
            <div className="flex items-center justify-between px-6 py-4 bg-[#141618] border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                </div>
                <span className="text-xs text-white/70 font-mono font-medium ml-2">middleware/intercept.ts</span>
              </div>
              <span className="text-[11px] font-mono font-semibold uppercase px-2.5 py-0.5 rounded-full bg-[#5a7cff]/20 text-[#5a7cff] border border-[#5a7cff]/40">
                Live Intercept
              </span>
            </div>

            {/* Code Content */}
            <div className="p-7 bg-[#0e0f11] font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-[#f2f3f5]">
              <pre className="text-white/90 font-mono">
                <code className="block">
                  <span className="text-white/40">1</span> <span className="text-[#a37bff]">import</span> {"{ Integrity }"} <span className="text-[#a37bff]">from</span> <span className="text-[#5a7cff]">'@integritynet/sdk'</span>;{"\n\n"}
                  <span className="text-white/40">2</span> <span className="text-[#a37bff]">const</span> firewall = <span className="text-[#a37bff]">new</span> <span className="text-[#f59e0b]">Integrity</span>(process.env.KEY);{"\n\n"}
                  <span className="text-white/40">3</span> <span className="text-white/40">// Zero-latency transaction verification</span>{"\n"}
                  <span className="text-white/40">4</span> <span className="text-[#a37bff]">const</span> check = <span className="text-[#a37bff]">await</span> firewall.<span className="text-cyan-400">verify</span>({"{"}{"\n"}
                  <span className="text-white/40">5</span> {"  "}agentId: <span className="text-[#10b981]">'treasury-bot-04'</span>,{"\n"}
                  <span className="text-white/40">6</span> {"  "}protocol: <span className="text-[#10b981]">'Stripe_Connect'</span>,{"\n"}
                  <span className="text-white/40">7</span> {"  "}action: <span className="text-[#10b981]">'WIRE_TRANSFER'</span>,{"\n"}
                  <span className="text-white/40">8</span> {"  "}amount: <span className="text-[#f59e0b]">250000.00</span>{"\n"}
                  <span className="text-white/40">9</span> {"}"});
                </code>
              </pre>
            </div>

            {/* Verification Status Banner */}
            <div className="border-t border-white/10 bg-[#141618] p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5 text-[#f59e0b] font-semibold text-xs sm:text-sm font-sans">
                  <Lock className="w-4 h-4 text-[#f59e0b] shrink-0" />
                  <span className="tracking-tight">Anomaly Detected: Human Approval Required</span>
                </div>
                <span className="text-xs text-white/40 font-mono">0.84ms</span>
              </div>
              
              <div className="text-white/60 text-xs pl-6 border-l-2 border-[#f59e0b] ml-1 leading-relaxed font-sans mt-2">
                <span className="text-white font-medium">Policy check triggered:</span> Transfer volume exceeds 30-day baseline by 4.2x. Transaction execution paused pending supervisor confirmation.
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
