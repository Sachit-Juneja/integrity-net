"use client";

import { motion } from "framer-motion";
import { CreditCard, Wallet, Building2, Server, ArrowUpRight, AlertCircle } from "lucide-react";

export function Problem() {
  const platforms = [
    { icon: CreditCard, name: "Visa & Mastercard", protocol: "ISO 8583 Gateway", status: "Isolated Rail", delay: 0 },
    { icon: Wallet, name: "On-Chain Wallets", protocol: "EVM & SVM RPCs", status: "Blind Spot", delay: 0.1 },
    { icon: Building2, name: "Workday ERP", protocol: "SOAP & REST APIs", status: "Siloed Data", delay: 0.2 },
    { icon: Server, name: "Stripe Connect", protocol: "Webhooks v2", status: "Uncoordinated", delay: 0.3 }
  ];

  return (
    <section id="problem" className="py-32 bg-[#f4f4f5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-black/[0.08] pb-12">
          <div className="max-w-2xl">
            <div className="text-sm font-semibold uppercase tracking-wider text-[#5a7cff] mb-4">
              The Infrastructure Blind Spot
            </div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] leading-[1.05] text-[#0a0a0a]"
            >
              Siloed payment rails mean <span className="text-rose-600 underline decoration-rose-500/30 underline-offset-8">infinite attack vectors.</span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-[#0a0a0a]/75 leading-relaxed max-w-md font-normal"
          >
            Stripe only sees Stripe. On-chain bridges only see gas. Autonomous AI agents move across all of them simultaneously—bypassing single-platform rate limits with zero friction.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {platforms.map((p) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: p.delay, duration: 0.5 }}
              className="group flex flex-col justify-between p-8 bg-white rounded-[2rem] border border-black/[0.06] shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-[#f4f4f5] border border-black/5 flex items-center justify-center text-[#0a0a0a] group-hover:bg-[#5a7cff] group-hover:text-white transition-all duration-300">
                    <p.icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-700 text-xs font-semibold tracking-tight">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    {p.status}
                  </div>
                </div>
                <h3 className="text-xl font-bold tracking-tight text-[#0a0a0a] mb-1.5">{p.name}</h3>
                <p className="text-sm text-[#0a0a0a]/50 font-mono">{p.protocol}</p>
              </div>

              <div className="mt-10 pt-5 border-t border-black/5 flex items-center justify-between text-xs text-[#0a0a0a]/50 font-semibold group-hover:text-[#5a7cff] transition-colors">
                <span>Requires Unified Monitoring</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
