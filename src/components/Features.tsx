"use client";

import { motion } from "framer-motion";
import { FileCode2, Users, ShieldHalf, Lock, Cpu, TerminalSquare } from "lucide-react";

export function Features() {
  const features = [
    {
      tag: "COMPLIANCE",
      title: "Immutable Cryptographic Ledger",
      description: "Every intercepted call generates an append-only zero-knowledge proof log, formatted directly for SOC2 and financial compliance audits.",
      icon: FileCode2
    },
    {
      tag: "HUMAN_IN_THE_LOOP",
      title: "Quorum Resolution Dashboard",
      description: "Automatically route ambiguous agent transaction intents to financial controllers via Slack, Telegram, or our multi-sig dashboard.",
      icon: Users
    },
    {
      tag: "AI_SECURITY",
      title: "Adversarial Prompt Shield",
      description: "Real-time semantic inspection of active context windows to catch prompt injections, model backdoors, and jailbroken reasoning loops.",
      icon: ShieldHalf
    },
    {
      tag: "PERFORMANCE",
      title: "Asynchronous Webhooks",
      description: "Stream verified transaction approvals directly to your clearing infrastructure with guaranteed 99.999% uptime SLA.",
      icon: TerminalSquare
    },
    {
      tag: "POLICY_ENGINE",
      title: "Granular Velocity Limits",
      description: "Define dynamic rolling limits per-agent, per-vendor, and per-asset class across disparate banking and exchange platforms.",
      icon: Lock
    },
    {
      tag: "INTEGRATION",
      title: "Drop-in TypeScript SDK",
      description: "Two lines of code wrap your existing OpenAI, LangChain, or autonomous agent frameworks with deterministic safety boundaries.",
      icon: Cpu
    }
  ];

  return (
    <section id="features" className="py-24 md:py-32 bg-[#f4f4f5] relative border-t border-black/[0.04]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="mb-20">
          <div className="text-xs font-mono uppercase text-[#0a0a0a]/50 tracking-widest mb-4 font-semibold">
            // Developer Capabilities
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] text-[#0a0a0a] max-w-2xl leading-[1.05]">
            Engineered for high-trust financial autonomy.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="p-9 bg-white/80 rounded-[2.2rem] border border-black/[0.06] shadow-[0_10px_35px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-[#f4f4f5] border border-black/5 flex items-center justify-center text-[#0a0a0a] group-hover:bg-[#0a0a0a] group-hover:text-neon-blue transition-colors duration-300">
                    <feat.icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono font-bold tracking-wider text-[#0a0a0a]/40 bg-[#0a0a0a]/[0.04] px-2.5 py-1 rounded-full">
                    {feat.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight text-[#0a0a0a]">{feat.title}</h3>
                <p className="text-[#0a0a0a]/65 text-sm leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
