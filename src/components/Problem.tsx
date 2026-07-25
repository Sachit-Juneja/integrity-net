"use client";

import { motion } from "framer-motion";
import { CreditCard, Wallet, Building2, Server, ArrowUpRight, ShieldAlert } from "lucide-react";

export function Problem() {
  const platforms = [
    { icon: CreditCard, name: "Visa / Mastercard", protocol: "ISO_8583_GATEWAY", status: "ISOLATED_NODE", delay: 0 },
    { icon: Wallet, name: "On-Chain Wallets", protocol: "EVM_SVM_RPCS", status: "BLIND_SPOT", delay: 0.1 },
    { icon: Building2, name: "Workday ERP", protocol: "SOAP_REST_API", status: "SILOED_RAILS", delay: 0.2 },
    { icon: Server, name: "Stripe Connect", protocol: "WEBHOOKS_V2", status: "UNCOORDINATED", delay: 0.3 }
  ];

  return (
    <section id="problem" className="py-28 bg-canvas border-b border-line relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 border-b border-line pb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase text-muted tracking-widest mb-3 font-bold">
              // 01_INFRASTRUCTURE_BLIND_SPOT
            </div>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-ink"
            >
              Siloed payment rails mean <span className="text-[#ff4d4f]">infinite attack vectors.</span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base text-ink-2 leading-relaxed max-w-md font-normal"
          >
            Stripe only sees Stripe. On-chain bridges only see gas. Autonomous agent workloads execute across multiple clearing layers simultaneously—bypassing single-platform rate limits with zero friction.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((p) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: p.delay, duration: 0.4 }}
              className="group flex flex-col justify-between p-6 bg-surface hover:bg-surface-2 rounded-[6px] border border-line transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-[4px] bg-surface-2 border border-line flex items-center justify-center text-[#5a7cff] group-hover:border-[#5a7cff]/50 transition-colors">
                    <p.icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] bg-[#ff4d4f]/15 text-[#ff4d4f] border border-[#ff4d4f]/30 font-mono text-[10px] font-bold tracking-wider">
                    <ShieldAlert className="w-3 h-3 text-[#ff4d4f]" />
                    {p.status}
                  </div>
                </div>
                <h3 className="text-base font-bold tracking-tight text-ink mb-1 font-mono">{p.name}</h3>
                <p className="text-xs font-mono text-muted">{p.protocol}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-line flex items-center justify-between text-xs font-mono text-muted group-hover:text-ink transition-colors">
                <span>[UNIFIED_EYE_REQUIRED]</span>
                <ArrowUpRight className="w-4 h-4 text-[#5a7cff]" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
