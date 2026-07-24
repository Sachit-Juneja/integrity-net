"use client";

import { motion } from "framer-motion";
import { Terminal, ShieldAlert } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center py-20 px-6 md:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/[0.03] via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Copy */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass bg-white/[0.05] border-white/10 text-white/80 text-sm font-semibold mb-8">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            SOC2 Type II Compliant Infrastructure
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-white">
            The security and control layer for <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-green">AI agents.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 mb-8 leading-relaxed max-w-xl">
            Agents are moving money across Stripe, ERPs, and trading platforms. We provide the cross-system audit trail and anomaly detection to keep them compliant.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#how-it-works" className="bg-neon-blue hover:bg-neon-blue/90 text-[#121212] font-bold px-8 py-4 rounded-full text-base transition-all shadow-sm">
              Start Building
            </a>
            <a href="#docs" className="bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold px-8 py-4 rounded-full text-base transition-colors flex items-center gap-2">
              <Terminal className="w-5 h-5" />
              Read Docs
            </a>
          </div>
        </motion.div>

        {/* Visual: Code Editor */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-neon-blue/10 blur-3xl rounded-full" />
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-2xl">
            {/* Window Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs text-white/40 ml-2 font-mono">agent-eval.ts</span>
            </div>
            
            {/* Code Content */}
            <div className="p-6 bg-[#0d0d0d] font-mono text-sm leading-relaxed overflow-x-auto">
              <pre className="text-white/80">
                <code className="block">
                  <span className="text-pink-500">import</span> {"{ IntegrityClient }"} <span className="text-pink-500">from</span> <span className="text-green-400">'@integritynet/sdk'</span>;
                  {"\n\n"}
                  <span className="text-pink-500">const</span> client = <span className="text-pink-500">new</span> <span className="text-yellow-200">IntegrityClient</span>(process.env.API_KEY);
                  {"\n\n"}
                  <span className="text-white/50">// Intercept agent transaction intent</span>{"\n"}
                  <span className="text-pink-500">const</span> evaluation = <span className="text-pink-500">await</span> client.<span className="text-blue-400">evaluateAction</span>({"{"}{"\n"}
                  {"  "}agentId: <span className="text-green-400">'auto-trader-01'</span>,{"\n"}
                  {"  "}platform: <span className="text-green-400">'Stripe'</span>,{"\n"}
                  {"  "}action: <span className="text-green-400">'TRANSFER'</span>,{"\n"}
                  {"  "}amount: <span className="text-orange-400">50000</span>,{"\n"}
                  {"  "}currency: <span className="text-green-400">'USD'</span>{"\n"}
                  {"}"});
                  {"\n\n"}
                  console.<span className="text-blue-400">log</span>(evaluation.status);
                </code>
              </pre>
            </div>
            
            {/* Output Panel */}
            <div className="border-t border-white/10 bg-black/60 p-4">
              <div className="flex items-center gap-2 text-yellow-400 font-mono text-sm">
                <ShieldAlert className="w-4 h-4" />
                <span>&gt; REQUIRE_HUMAN_APPROVAL</span>
              </div>
              <div className="text-white/50 text-xs font-mono mt-1 ml-6">
                Reason: Transfer amount exceeds 24h behavioral baseline.
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
