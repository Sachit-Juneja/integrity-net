"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Terminal, ShieldAlert } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center py-24 px-6 md:px-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,_rgba(212,255,50,0.06)_0%,_transparent_60%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Copy */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-white/70 text-xs font-semibold uppercase tracking-wider mb-8 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-neon-blue shadow-[0_0_8px_#d4ff32]" />
            Zero-Trust Agent Firewall
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.96] mb-8 text-white">
            The security & control layer for <span className="text-neon-blue">AI agents.</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/60 mb-10 leading-relaxed max-w-xl font-normal">
            Agents move capital across Stripe, ERPs, and order books. We provide deterministic boundaries, cross-system audit trails, and instant anomaly interception.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/contact" className="group bg-neon-blue hover:bg-white text-[#0a0a0a] font-extrabold px-8 py-4 rounded-full text-base transition-all duration-300 shadow-[0_0_25px_rgba(212,255,50,0.2)] hover:shadow-[0_0_35px_rgba(255,255,255,0.4)] hover:-translate-y-0.5">
              Contact Us (Demo / Pricing)
            </Link>
            <a href="#features" className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-white/30 text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 flex items-center gap-2.5">
              <Terminal className="w-4 h-4 text-neon-blue" />
              View Architecture
            </a>
          </div>
        </motion.div>

        {/* Visual: Code Editor */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="relative lg:col-span-5"
        >
          <div className="absolute -inset-1 bg-gradient-to-b from-neon-blue/20 to-transparent blur-2xl rounded-3xl opacity-50" />
          <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#080808] shadow-[0_30px_100px_rgba(0,0,0,0.8)] backdrop-blur-xl">
            {/* Window Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-white/[0.03] border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                </div>
                <span className="text-[11px] text-white/50 ml-3 font-mono">middleware/intercept.ts</span>
              </div>
              <span className="text-[10px] font-mono uppercase bg-neon-blue/10 text-neon-blue px-2 py-0.5 rounded border border-neon-blue/20 font-semibold">Active</span>
            </div>
            
            {/* Code Content */}
            <div className="p-6 bg-[#0c0c0c]/90 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
              <pre className="text-white/80">
                <code className="block">
                  <span className="text-white/40">1</span> <span className="text-pink-400">import</span> {"{ Integrity }"} <span className="text-pink-400">from</span> <span className="text-neon-blue">'@integritynet/sdk'</span>;{"\n\n"}
                  <span className="text-white/40">2</span> <span className="text-pink-400">const</span> firewall = <span className="text-pink-400">new</span> <span className="text-amber-300">Integrity</span>(process.env.KEY);{"\n\n"}
                  <span className="text-white/40">3</span> <span className="text-white/40">// Deterministic financial fence</span>{"\n"}
                  <span className="text-white/40">4</span> <span className="text-pink-400">const</span> check = <span className="text-pink-400">await</span> firewall.<span className="text-cyan-400">verify</span>({"{"}{"\n"}
                  <span className="text-white/40">5</span> {"  "}agentId: <span className="text-emerald-400">'treasury-bot-04'</span>,{"\n"}
                  <span className="text-white/40">6</span> {"  "}protocol: <span className="text-emerald-400">'Stripe_Connect'</span>,{"\n"}
                  <span className="text-white/40">7</span> {"  "}action: <span className="text-emerald-400">'WIRE_TRANSFER'</span>,{"\n"}
                  <span className="text-white/40">8</span> {"  "}amount: <span className="text-amber-400">250000.00</span>{"\n"}
                  <span className="text-white/40">9</span> {"}"});
                </code>
              </pre>
            </div>
            
            {/* Output Panel */}
            <div className="border-t border-white/10 bg-[#050505] p-5">
              <div className="flex items-center gap-2.5 text-amber-400 font-mono text-xs sm:text-sm font-semibold">
                <ShieldAlert className="w-4 h-4 animate-pulse shrink-0 text-amber-400" />
                <span className="tracking-wide">&gt; INTERCEPTED_FOR_APPROVAL</span>
              </div>
              <div className="text-white/50 text-xs font-mono mt-2 pl-6.5 leading-relaxed border-l border-white/10 ml-2 py-0.5">
                <span className="text-white/70 font-semibold">Anomaly detected:</span> Transfer volume exceeds 30-day trailing baseline by 4.2x. Consensus required.
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
