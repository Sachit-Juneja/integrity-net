"use client";

import { motion } from "framer-motion";
import { CreditCard, Wallet, Building2, Server } from "lucide-react";

export function Problem() {
  const platforms = [
    { icon: CreditCard, name: "Visa", delay: 0 },
    { icon: Wallet, name: "Crypto Wallets", delay: 0.1 },
    { icon: Building2, name: "Workday", delay: 0.2 },
    { icon: Server, name: "Stripe", delay: 0.3 }
  ];

  return (
    <section id="problem" className="py-24 bg-[#f4f4f5] relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter"
          >
            Siloed Systems = <span className="text-red-500">Blind Spots</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-foreground/70 leading-relaxed"
          >
            Stripe sees Stripe. Visa sees Visa. Agents see everything. We bridge the visibility gap to stop cross-platform limit evasion and behavioral drift.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mt-12">
          {platforms.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: p.delay, duration: 0.5 }}
              className="flex flex-col items-center justify-center p-8 glass rounded-3xl w-44 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <p.icon className="w-10 h-10 text-[#0a0a0a]/80 mb-5" />
              <span className="text-sm font-semibold text-[#0a0a0a]/90">{p.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
