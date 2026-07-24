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
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Choose your right plan</h2>
          <p className="text-[#0a0a0a]/70 text-lg md:text-xl">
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
              className={`p-8 rounded-3xl flex flex-col hover:-translate-y-1 transition-all duration-300 ${
                plan.highlight ? "bg-[#121212] shadow-2xl" : "glass"
              }`}
            >
              <div className="mb-6">
                <h3 className={`text-xl font-bold ${plan.highlight ? 'text-white' : 'text-[#0a0a0a]'}`}>{plan.name}</h3>
                <p className={`text-sm mt-1 ${plan.highlight ? 'text-white/50' : 'text-[#0a0a0a]/50'}`}>{plan.desc}</p>
              </div>
              
              <div className="mb-8">
                <span className={`text-4xl font-bold tracking-tight ${plan.highlight ? 'text-white' : 'text-[#0a0a0a]'}`}>{plan.price}</span>
                <span className={`text-sm ${plan.highlight ? 'text-white/50' : 'text-[#0a0a0a]/50'}`}>/month</span>
              </div>

              <ul className="flex flex-col gap-4 mb-8 flex-1">
                {plan.features.map(feat => (
                  <li key={feat} className={`flex items-center gap-3 text-sm ${plan.highlight ? 'text-white/80' : 'text-[#0a0a0a]/80'}`}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlight ? 'bg-neon-blue/20' : 'bg-neon-blue/20'}`}>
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
                    : "bg-white border border-gray-200 hover:-translate-y-0.5 shadow-sm text-[#0a0a0a]"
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
