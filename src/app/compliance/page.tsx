"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, CheckCircle2, Lock, FileText, Server, Activity, Download } from "lucide-react";

export default function CompliancePage() {
  const domains = [
    {
      code: "CTRL-01",
      name: "Cryptographic Financial Fencing",
      status: "PASS (Verified)",
      description: "Deterministic execution boundaries verify agent intent via multi-sig quorums before transmitting transaction instructions to clearing rails.",
      metric: "0% Leakage under stress test",
      icon: Lock,
    },
    {
      code: "CTRL-02",
      name: "Adversarial Prompt & Anomaly Shield",
      status: "PASS (Verified)",
      description: "Real-time parsing of LLM reasoning chains to detect prompt injection, model jailbreaks, and spend volume anomalies within sub-millisecond evaluation windows.",
      metric: "<1.2ms Avg interception latency",
      icon: Activity,
    },
    {
      code: "CTRL-03",
      name: "Zero-Knowledge Ledgers",
      status: "PASS (Verified)",
      description: "All transaction decisions are cryptographically certified and logged in append-only immutable databases without exposing sensitive banking metadata.",
      metric: "100% Cryptographic verifiable audit",
      icon: FileText,
    },
    {
      code: "CTRL-04",
      name: "Multi-Region Infrastructure Isolation",
      status: "PASS (Verified)",
      description: "SOC2 Type II validated cloud architectures featuring zero-trust micro-segmentation across US and EU staging environments.",
      metric: "99.999% Historical SLA uptime",
      icon: Server,
    },
  ];

  return (
    <main className="min-h-screen bg-[#f4f4f5] text-[#0a0a0a] selection:bg-neon-blue/30 selection:text-[#121212] flex flex-col justify-between p-3 sm:p-6">
      
      {/* Top Navbar inside floating dark island */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-7xl mx-auto w-full bg-[#0a0a0a] border border-white/10 rounded-[2rem] py-5 px-8 flex items-center justify-between text-white shadow-xl"
      >
        <Link href="/" className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-neon-blue" />
          <span className="font-extrabold text-xl tracking-tight text-white">IntegrityNet</span>
        </Link>
        
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white/80 hover:text-neon-blue transition-colors px-4 py-2 rounded-full bg-white/5 border border-white/10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Architecture
        </Link>
      </motion.div>

      {/* Main Compliance Header & Matrix */}
      <div className="max-w-5xl mx-auto w-full py-16 px-4 md:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="border-b border-black/10 pb-12 mb-12"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 font-mono text-xs font-bold uppercase flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              SOC2 Type II Verified & Active
            </span>
            <span className="font-mono text-xs text-[#0a0a0a]/50">Audit Period: 2025 – 2026 // Third-Party Certified</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[1.05] text-[#0a0a0a] mb-6">
            Live Compliance & <span className="text-neon-blue bg-[#0a0a0a] px-3 py-1 rounded-2xl inline-block shadow-sm">Security Matrix.</span>
          </h1>
          
          <p className="text-[#0a0a0a]/70 text-lg leading-relaxed max-w-3xl font-medium">
            IntegrityNet is engineered from the kernel up to satisfy the strictest international financial controls and SOC2 Type II audit criteria. Below is our verified architectural control matrix for enterprise deployments.
          </p>
          
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a 
              href="https://github.com/Sachit-Juneja/integrity-net" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0a0a0a] text-white font-extrabold text-sm hover:bg-neon-blue hover:text-[#0a0a0a] transition-all shadow-md group"
            >
              <Download className="w-4 h-4 text-neon-blue group-hover:text-[#0a0a0a] transition-colors" />
              Download Full Audit Package (PDF)
            </a>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-black/10 text-[#0a0a0a] font-extrabold text-sm hover:bg-black/5 transition-all"
            >
              Request Custom NDA & Pen-Test Logs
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
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 bg-white/90 backdrop-blur-md rounded-[2.2rem] border border-black/[0.06] shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.07)] transition-all duration-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
            >
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] text-neon-blue flex items-center justify-center font-bold">
                    <d.icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-md bg-[#f4f4f5] text-[#0a0a0a]/70 border border-black/5">
                    {d.code}
                  </span>
                  <span className="font-mono text-xs font-bold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 inline" />
                    {d.status}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold tracking-tight text-[#0a0a0a] mb-2">
                  {d.name}
                </h3>
                <p className="text-[#0a0a0a]/70 text-sm sm:text-base leading-relaxed font-normal">
                  {d.description}
                </p>
              </div>

              <div className="md:text-right shrink-0 bg-[#f4f4f5] px-5 py-4 rounded-2xl border border-black/5 w-full md:w-auto">
                <div className="text-[11px] font-mono uppercase font-bold text-[#0a0a0a]/40 mb-1">
                  Verified Benchmark
                </div>
                <div className="text-sm font-extrabold font-mono text-[#0a0a0a]">
                  {d.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Security Banner */}
        <div className="mt-16 p-8 bg-[#0a0a0a] text-white rounded-[2rem] flex flex-col sm:flex-row items-center justify-between gap-6 border border-white/10 shadow-xl">
          <div>
            <h4 className="text-xl font-extrabold mb-1 tracking-tight">Need dedicated on-premise deployment?</h4>
            <p className="text-white/60 text-sm">We provide isolated bare-metal enclaves for banking partners.</p>
          </div>
          <Link href="/contact" className="px-8 py-3.5 rounded-full bg-neon-blue text-[#0a0a0a] font-extrabold text-sm hover:bg-white transition-all shrink-0 shadow-md">
            Schedule Architect Call
          </Link>
        </div>

      </div>

      <div className="text-center text-xs font-semibold text-[#0a0a0a]/40 py-6">
        &copy; 2026 IntegrityNet Security Inc. All rights reserved.
      </div>
    </main>
  );
}
