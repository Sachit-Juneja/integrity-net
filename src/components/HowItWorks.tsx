"use client";

import { motion } from "framer-motion";
import { Activity, Network, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">How It Works</h2>
          <p className="text-[#0a0a0a]/70 text-lg md:text-xl max-w-2xl mx-auto">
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
            className="bg-neon-blue text-[#121212] rounded-3xl p-8 flex flex-col md:col-span-1 relative overflow-hidden group shadow-sm"
          >
            <Activity className="w-8 h-8 mb-6 text-[#121212]/80" />
            <h3 className="text-2xl font-bold mb-3">1. Evaluate</h3>
            <p className="text-[#121212]/80 font-medium leading-relaxed">
              Intercept every agent action via our ultra-low-latency API.
            </p>
          </motion.div>

          {/* Box 2: Graph */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass rounded-3xl p-8 flex flex-col md:col-span-1 relative overflow-hidden group hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
          >
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl -z-10 transition-all duration-500" />
            <Network className="w-8 h-8 text-purple-600 mb-6" />
            <h3 className="text-2xl font-bold mb-3 text-[#0a0a0a]">2. Graph</h3>
            <p className="text-[#0a0a0a]/70 leading-relaxed">
              Analyze behavior across our privacy-safe relationship graph.
            </p>
          </motion.div>

          {/* Box 3: Decide */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#121212] rounded-3xl p-8 flex flex-col md:col-span-1 relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/5 rounded-full blur-3xl -z-10" />
            <h3 className="text-2xl font-bold mb-6 text-white">3. Decide</h3>
            
            <div className="flex flex-col gap-3 mt-auto">
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg p-3">
                <CheckCircle2 className="w-5 h-5 text-neon-blue" />
                <span className="text-sm font-bold text-white tracking-wider">ALLOW</span>
              </div>
              <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                <XCircle className="w-5 h-5 text-red-400" />
                <span className="text-sm font-bold text-red-400 tracking-wider">BLOCK</span>
              </div>
              <div className="flex items-center gap-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <span className="text-xs font-bold text-yellow-400 tracking-wider break-all">REQUIRE_HUMAN_APPROVAL</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
