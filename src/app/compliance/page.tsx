"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, CheckCircle2, Lock, FileText, Server, Activity, Download, ArrowUpRight } from "lucide-react";

export default function CompliancePage() {
  const domains = [
    {
      code: "CTRL-01",
      name: "Cryptographic Financial Fencing",
      status: "Verified Pass",
      description: "Deterministic execution boundaries verify AI agent transaction intents via multi-sig quorums before transmitting instructions to bank clearing rails.",
      metric: "0% Leakage under stress tests",
      color: "#5a7cff",
      icon: Lock,
    },
    {
      code: "CTRL-02",
      name: "Adversarial Prompt & Anomaly Shield",
      status: "Verified Pass",
      description: "Real-time parsing of LLM reasoning chains to detect prompt injection attempts, model jailbreaks, and spend volume anomalies within sub-millisecond evaluation windows.",
      metric: "< 1.2ms Avg interception latency",
      color: "#10b981",
      icon: Activity,
    },
    {
      code: "CTRL-03",
      name: "Zero-Knowledge Audit Ledgers",
      status: "Verified Pass",
      description: "All transaction decisions are cryptographically certified and logged in append-only immutable databases without exposing sensitive banking metadata to third parties.",
      metric: "100% Cryptographic auditability",
      color: "#a37bff",
      icon: FileText,
    },
    {
      code: "CTRL-04",
      name: "Multi-Region Cloud Isolation",
      status: "Verified Pass",
      description: "SOC2 Type II validated architectures featuring zero-trust micro-segmentation across Tier-1 US and European cloud staging environments.",
      metric: "99.999% Historical SLA uptime",
      color: "#f59e0b",
      icon: Server,
    },
  ];

  return (
    <main className="min-h-screen bg-[#f4f4f5] text-[#0a0a0a] flex flex-col justify-between p-6 md:p-12">
      
      {/* Dark Island Navbar */}
      <motion.header 
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-7xl mx-auto w-full bg-[#0e0f11] text-white rounded-[2rem] py-4 px-8 flex items-center justify-between shadow-[0_20px_45px_rgba(0,0,0,0.15)] border border-white/10"
      >
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#5a7cff]/15 border border-[#5a7cff]/30 flex items-center justify-center text-[#5a7cff]">
            <Shield className="w-4 h-4" />
          </div>
          <span className="font-bold text-lg tracking-tight text-white">IntegrityNet</span>
        </Link>
        
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs font-semibold text-white/70 hover:text-white transition-colors px-4 py-2 rounded-xl bg-white/10 border border-white/10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
      </motion.header>

      {/* Main Compliance Header & Matrix */}
      <div className="max-w-5xl mx-auto w-full py-16 px-4">
        
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="border-b border-black/[0.08] pb-12 mb-12"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 text-[#10b981] border border-emerald-200 font-semibold text-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#10b981]" />
              SOC2 Type II Certified
            </span>
            <span className="text-xs font-medium text-[#0a0a0a]/50">Audit Period: 2025 – 2026 • Third-Party Verified</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-tight text-[#0a0a0a] mb-6">
            Live Compliance & <span className="text-[#5a7cff]">Security Matrix.</span>
          </h1>
          
          <p className="text-[#0a0a0a]/75 text-lg leading-relaxed max-w-3xl font-normal">
            IntegrityNet is engineered from the ground up to satisfy the strictest international banking controls and SOC2 Type II criteria. Below is our verified architectural control matrix for enterprise deployments.
          </p>
          
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm font-semibold">
            <a 
              href="https://github.com/Sachit-Juneja/integrity-net" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#5a7cff] text-white hover:bg-[#3f63f5] transition-all shadow-[0_4px_15px_rgba(90,124,255,0.3)] hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4" />
              <span>Download Audit Package</span>
            </a>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#0a0a0a] hover:bg-white/80 border border-black/[0.08] transition-all shadow-sm"
            >
              <span>Request Penetration Logs</span>
              <ArrowUpRight className="w-4 h-4 text-[#5a7cff]" />
            </Link>
          </div>
        </motion.div>

        {/* Audit Domain Cards */}
        <div className="space-y-6">
          {domains.map((d, index) => (
            <motion.div 
              key={d.code}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="p-8 bg-white rounded-[2.2rem] border border-black/[0.06] shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
            >
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-4 text-xs font-semibold">
                  <div 
                    className="w-9 h-9 rounded-xl bg-[#f4f4f5] border border-black/5 flex items-center justify-center font-bold"
                    style={{ color: d.color }}
                  >
                    <d.icon className="w-5 h-5" />
                  </div>
                  <span className="font-bold px-3 py-1 rounded-full bg-black/[0.04] text-[#0a0a0a]/70">
                    {d.code}
                  </span>
                  <span className="font-semibold text-[#10b981] flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-[#10b981] inline" />
                    {d.status}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold tracking-tight text-[#0a0a0a] mb-2">
                  {d.name}
                </h3>
                <p className="text-[#0a0a0a]/70 text-base leading-relaxed font-normal">
                  {d.description}
                </p>
              </div>

              <div className="md:text-right shrink-0 bg-[#f4f4f5] px-6 py-4 rounded-2xl border border-black/5 w-full md:w-auto">
                <div className="text-xs uppercase tracking-wider font-semibold text-[#0a0a0a]/50 mb-1">
                  Verified Benchmark
                </div>
                <div className="text-base font-extrabold text-[#0a0a0a]" style={{ color: d.color }}>
                  {d.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Security Enclave Callout */}
        <div className="mt-16 p-10 bg-[#0e0f11] text-white rounded-[2.5rem] flex flex-col sm:flex-row items-center justify-between gap-8 border border-white/10 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#10b981]" />
          <div className="relative z-10">
            <h4 className="text-2xl font-extrabold mb-2 tracking-tight text-white">Need dedicated bare-metal enclaves?</h4>
            <p className="text-white/70 text-base">We deploy isolated hardware security modules (HSMs) for Tier-1 financial institutions and enterprise ERPs.</p>
          </div>
          <Link 
            href="/contact" 
            className="px-8 py-4 rounded-2xl bg-[#5a7cff] hover:bg-[#3f63f5] text-white font-semibold text-sm transition-all shadow-md shrink-0 relative z-10"
          >
            Schedule Architect Call
          </Link>
        </div>

      </div>

      <footer className="text-center text-xs font-medium text-[#0a0a0a]/50 py-8 border-t border-black/[0.06]">
        &copy; 2026 IntegrityNet Security Inc. All rights reserved.
      </footer>
    </main>
  );
}
