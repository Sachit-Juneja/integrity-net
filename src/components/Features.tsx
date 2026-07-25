"use client";

import { motion } from "framer-motion";
import { FileCode2, Users, ShieldHalf, Lock, Cpu, TerminalSquare } from "lucide-react";

export function Features() {
  const features = [
    {
      category: "Audit & Compliance",
      color: "#5a7cff",
      title: "Immutable Cryptographic Ledgers",
      description: "Every intercepted call generates an append-only zero-knowledge audit log, formatted directly for enterprise SOC2 and financial compliance validation.",
      icon: FileCode2
    },
    {
      category: "Multi-Sig Control",
      color: "#f59e0b",
      title: "Quorum Resolution Dashboard",
      description: "Automatically route anomalous or high-value agent transaction requests to human financial controllers via Slack, Telegram, or our interactive portal.",
      icon: Users
    },
    {
      category: "Runtime Defense",
      color: "#ef4444",
      title: "Adversarial Prompt Shield",
      description: "Real-time semantic parsing of active agent reasoning loops to identify prompt injection attacks, model jailbreaks, and unauthorized API parameter changes.",
      icon: ShieldHalf
    },
    {
      category: "Enterprise Infrastructure",
      color: "#10b981",
      title: "High-Throughput Webhooks",
      description: "Stream verified transaction confirmations directly to your clearing infrastructure and ERPs with a guaranteed 99.999% SLA uptime warranty.",
      icon: TerminalSquare
    },
    {
      category: "Policy Management",
      color: "#a37bff",
      title: "Granular Velocity Limits",
      description: "Define rolling transactional limits and spending allowances per-agent, per-vendor, and per-asset class across disparate banking architectures.",
      icon: Lock
    },
    {
      category: "Developer Experience",
      color: "#38bdf8",
      title: "Drop-in TypeScript SDK",
      description: "Two lines of code wrap your existing OpenAI, LangChain, or custom autonomous orchestration engines with rigorous deterministic safety boundaries.",
      icon: Cpu
    }
  ];

  return (
    <section id="features" className="py-28 md:py-32 bg-[#f4f4f5] relative border-t border-black/[0.05]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="mb-20">
          <div className="text-sm font-semibold uppercase tracking-wider text-[#5a7cff] mb-3">
            Developer Capabilities
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] text-[#0a0a0a] max-w-2xl leading-[1.05]">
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
              className="p-9 bg-white rounded-[2.2rem] border border-black/[0.06] shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.09)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div 
                    className="w-12 h-12 rounded-2xl bg-[#f4f4f5] border border-black/5 flex items-center justify-center group-hover:bg-[#0e0f11] transition-all duration-300"
                    style={{ color: feat.color }}
                  >
                    <feat.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold tracking-tight px-3 py-1 rounded-full bg-black/[0.04] text-[#0a0a0a]/60">
                    {feat.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-3 tracking-tight text-[#0a0a0a]">{feat.title}</h3>
                <p className="text-[#0a0a0a]/70 text-base leading-relaxed font-normal">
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
