"use client";

import { motion } from "framer-motion";
import { FileCode2, Users, ShieldHalf, Lock, Cpu, TerminalSquare } from "lucide-react";

export function Features() {
  const features = [
    {
      tag: "COMPLIANCE",
      color: "#5a7cff",
      title: "Immutable ZK Ledger",
      description: "Every intercepted call generates an append-only zero-knowledge proof log, formatted directly for SOC2 and financial compliance audits.",
      icon: FileCode2
    },
    {
      tag: "MULTI_SIG_QUORUM",
      color: "#f5a524",
      title: "Quorum Resolution Dashboard",
      description: "Automatically route ambiguous agent transaction intents to financial supervisors via Slack, Telegram, or our console control plane.",
      icon: Users
    },
    {
      tag: "ADVERSARIAL_SHIELD",
      color: "#ff4d4f",
      title: "Adversarial Prompt Shield",
      description: "Real-time semantic inspection of active context windows to catch prompt injections, model backdoors, and jailbroken reasoning loops.",
      icon: ShieldHalf
    },
    {
      tag: "HIGH_AVAILABILITY",
      color: "#2fcf7f",
      title: "Asynchronous Webhooks",
      description: "Stream verified transaction approvals directly to your clearing infrastructure with guaranteed 99.999% console uptime SLA.",
      icon: TerminalSquare
    },
    {
      tag: "POLICY_ENGINE",
      color: "#a37bff",
      title: "Granular Velocity Limits",
      description: "Define dynamic rolling limits per-agent, per-vendor, and per-asset class across disparate banking and exchange platforms.",
      icon: Lock
    },
    {
      tag: "SDK_INTEGRATION",
      color: "#38bdf8",
      title: "Drop-in TypeScript SDK",
      description: "Two lines of code wrap your existing OpenAI, LangChain, or autonomous agent orchestration layers with deterministic safety boundaries.",
      icon: Cpu
    }
  ];

  return (
    <section id="features" className="py-28 bg-canvas border-b border-line relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="mb-16">
          <div className="text-xs font-mono uppercase text-muted tracking-widest mb-3 font-bold">
            // 03_DEVELOPER_CAPABILITIES
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink max-w-2xl leading-tight">
            Engineered for high-trust autonomous execution.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="p-7 bg-surface rounded-[6px] border border-line hover:bg-surface-2 transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div 
                    className="w-10 h-10 rounded-[4px] bg-surface-2 border border-line flex items-center justify-center font-mono"
                    style={{ color: feat.color }}
                  >
                    <feat.icon className="w-5 h-5" />
                  </div>
                  <span 
                    className="text-[10px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-[3px] border"
                    style={{ 
                      color: feat.color, 
                      borderColor: `color-mix(in srgb, ${feat.color} 30%, transparent)`,
                      backgroundColor: `color-mix(in srgb, ${feat.color} 12%, transparent)` 
                    }}
                  >
                    [{feat.tag}]
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2 tracking-tight text-ink font-mono">{feat.title}</h3>
                <p className="text-ink-2 text-sm leading-relaxed font-normal">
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
