"use client";

import { motion } from "framer-motion";
import { FileCode2, Users, ShieldHalf } from "lucide-react";

export function Features() {
  const features = [
    {
      title: "Immutable Audit Trail",
      description: "Append-only logs for every evaluation, ready for external auditors.",
      icon: FileCode2
    },
    {
      title: "Multiplayer Resolution",
      description: "Route suspicious agent actions to human finance teams in a shared dashboard.",
      icon: Users
    },
    {
      title: "Threat Detection",
      description: "Scan recent context windows for prompt injections and model backdoors.",
      icon: ShieldHalf
    }
  ];

  return (
    <section id="features" className="py-24 bg-[#f4f4f5] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl glass hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group"
            >
              <feat.icon className="w-8 h-8 text-[#0a0a0a] mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3 text-[#0a0a0a]">{feat.title}</h3>
              <p className="text-[#0a0a0a]/70 leading-relaxed">
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
