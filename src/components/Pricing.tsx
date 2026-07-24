"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function Pricing() {
  const plans = [
    {
      name: "Basic",
      desc: "For solo developers",
      price: "$9.00",
      features: ["1,000 evaluations/mo", "Basic API access", "Standard support"],
      highlight: false
    },
    {
      name: "Smart",
      desc: "For small teams",
      price: "$19.00",
      features: ["10,000 evaluations/mo", "Multiplayer dashboard", "Priority support"],
      highlight: false
    },
    {
      name: "Pro",
      desc: "For scale-ups",
      price: "$39.00",
      features: ["Unlimited evaluations", "Advanced threat detection", "Dedicated account manager"],
      highlight: true
    }
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Choose your right plan</h2>
          <p className="text-foreground/70 text-lg">
            Flexible transparent pricing that scales with your autonomous agent fleets.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-3xl flex flex-col ${
                plan.highlight ? "bg-[#1a1a1a] border border-white/10" : "glass"
              }`}
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="text-foreground/50 text-sm mt-1">{plan.desc}</p>
              </div>
              
              <div className="mb-8">
                <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                <span className="text-foreground/50 text-sm">/month</span>
              </div>

              <ul className="flex flex-col gap-4 mb-8 flex-1">
                {plan.features.map(feat => (
                  <li key={feat} className="flex items-center gap-3 text-sm text-foreground/80">
                    <div className="w-5 h-5 rounded-full bg-neon-blue/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-neon-blue" />
                    </div>
                    {feat}
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-3 rounded-full font-bold transition-all text-sm ${
                  plan.highlight 
                    ? "bg-neon-blue text-[#121212] hover:bg-neon-blue/90" 
                    : "glass hover:bg-white/[0.05] text-foreground"
                }`}
              >
                Get started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
