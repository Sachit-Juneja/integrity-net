"use client";

import { motion } from "framer-motion";
import { Activity, Network, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">How It Works</h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            A unified intelligence layer that prevents rogue agent actions before they execute.
          </p>
        </div>

        {/* Bento Box Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          
          {/* Box 1: Evaluate */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 flex flex-col md:col-span-1 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/10 rounded-full blur-3xl -z-10 group-hover:bg-neon-blue/20 transition-all duration-500" />
            <Activity className="w-8 h-8 text-neon-blue mb-6" />
            <h3 className="text-2xl font-bold mb-3">1. Evaluate</h3>
            <p className="text-foreground/70 leading-relaxed">
              Intercept every agent action via our ultra-low-latency API.
            </p>
          </motion.div>

          {/* Box 2: Graph */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass rounded-3xl p-8 flex flex-col md:col-span-1 relative overflow-hidden group"
          >
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -z-10 group-hover:bg-purple-500/20 transition-all duration-500" />
            <Network className="w-8 h-8 text-purple-400 mb-6" />
            <h3 className="text-2xl font-bold mb-3">2. Graph</h3>
            <p className="text-foreground/70 leading-relaxed">
              Analyze behavior across our privacy-safe relationship graph.
            </p>
          </motion.div>

          {/* Box 3: Decide */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass rounded-3xl p-8 flex flex-col md:col-span-1 relative overflow-hidden group"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-neon-green/10 rounded-full blur-3xl -z-10 group-hover:bg-neon-green/20 transition-all duration-500" />
            <h3 className="text-2xl font-bold mb-6">3. Decide</h3>
            
            <div className="flex flex-col gap-3 mt-auto">
              <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-sm font-bold text-green-500 tracking-wider">ALLOW</span>
              </div>
              <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                <XCircle className="w-5 h-5 text-red-500" />
                <span className="text-sm font-bold text-red-500 tracking-wider">BLOCK</span>
              </div>
              <div className="flex items-center gap-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
                <span className="text-xs font-bold text-yellow-500 tracking-wider break-all">REQUIRE_HUMAN_APPROVAL</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
