"use client";

import { motion } from "framer-motion";
import { CreditCard, Wallet, Building2, Server, ArrowUpRight, ShieldAlert } from "lucide-react";

export function Problem() {
  const platforms = [
    { icon: CreditCard, name: "Visa / Mastercard", protocol: "ISO 8583 Gateway", status: "Isolated", delay: 0 },
    { icon: Wallet, name: "On-Chain Wallets", protocol: "EVM & SVM RPCs", status: "Blind Spot", delay: 0.1 },
    { icon: Building2, name: "Workday ERP", protocol: "SOAP & REST API", status: "Siloed", delay: 0.2 },
    { icon: Server, name: "Stripe Connect", protocol: "Webhooks v2", status: "Uncoordinated", delay: 0.3 }
  ];

  return (
    <section id="problem" className="py-32 bg-[#f4f4f5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-[#0a0a0a]/10 pb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase text-[#0a0a0a]/50 tracking-widest mb-4 font-semibold">
              // The Infrastructure Blind Spot
            </div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[1.05] text-[#0a0a0a]"
            >
              Siloed payment rails mean <span className="text-rose-600 underline decoration-rose-500/30 underline-offset-8">infinite attack vectors.</span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-[#0a0a0a]/70 leading-relaxed max-w-md font-medium"
          >
            Stripe only sees Stripe. On-chain bridges only see gas. Autonomous agent workloads move across all of them simultaneously—bypassing single-platform rate limits with zero friction.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((p) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: p.delay, duration: 0.5 }}
              className="group flex flex-col justify-between p-7 bg-white/90 backdrop-blur-md rounded-[2rem] border border-black/[0.06] shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-[#f4f4f5] border border-black/5 flex items-center justify-center text-[#0a0a0a] group-hover:bg-[#0a0a0a] group-hover:text-neon-blue transition-colors duration-300">
                    <p.icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-700 font-mono text-[11px] font-semibold">
                    <ShieldAlert className="w-3 h-3 text-rose-600" />
                    {p.status}
                  </div>
                </div>
                <h3 className="text-lg font-bold tracking-tight text-[#0a0a0a] mb-1">{p.name}</h3>
                <p className="text-xs font-mono text-[#0a0a0a]/50">{p.protocol}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-black/5 flex items-center justify-between text-xs text-[#0a0a0a]/40 font-semibold group-hover:text-[#0a0a0a]/80 transition-colors">
                <span>Requires Unified Eye</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
