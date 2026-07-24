"use client";

import { motion } from "framer-motion";
import { Terminal, ShieldAlert } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-blue/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Copy */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            The security and control layer for <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-green">AI agents.</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 mb-8 leading-relaxed max-w-xl">
            Agents are moving money across Stripe, ERPs, and trading platforms. We provide the cross-system audit trail and anomaly detection to keep them compliant.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-neon-blue hover:bg-neon-blue/90 text-background font-semibold px-6 py-3 rounded-md text-base transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)]">
              Start Building
            </button>
            <button className="glass hover:bg-white/10 text-foreground font-semibold px-6 py-3 rounded-md text-base transition-colors flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              Read Docs
            </button>
          </div>
        </motion.div>

        {/* Visual: Code Editor */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative"
        >
          <div className="glass rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            {/* Editor Header */}
            <div className="flex items-center px-4 py-3 border-b border-white/10 bg-black/40">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="mx-auto text-xs text-foreground/50 font-mono">agent-eval.ts</div>
            </div>
            
            {/* Code Content */}
            <div className="p-6 bg-[#0d0d0d] font-mono text-sm leading-relaxed overflow-x-auto">
              <pre className="text-foreground/80">
                <code className="block">
                  <span className="text-pink-500">import</span> {"{ IntegrityClient }"} <span className="text-pink-500">from</span> <span className="text-green-400">'@integritynet/sdk'</span>;
                  {"\n\n"}
                  <span className="text-pink-500">const</span> client = <span className="text-pink-500">new</span> <span className="text-yellow-200">IntegrityClient</span>(process.env.API_KEY);
                  {"\n\n"}
                  <span className="text-foreground/50">// Intercept agent transaction intent</span>{"\n"}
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
              <div className="text-foreground/50 text-xs font-mono mt-1 ml-6">
                Reason: Transfer amount exceeds 24h behavioral baseline.
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
