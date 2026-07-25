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
      status: "PASS [VERIFIED]",
      description: "Deterministic execution boundaries verify agent intent via multi-sig quorums before transmitting transaction instructions to clearing rails.",
      metric: "0% Leakage under stress test",
      color: "#5a7cff",
      icon: Lock,
    },
    {
      code: "CTRL-02",
      name: "Adversarial Prompt & Anomaly Shield",
      status: "PASS [VERIFIED]",
      description: "Real-time parsing of LLM reasoning chains to detect prompt injection, model jailbreaks, and spend volume anomalies within sub-millisecond evaluation windows.",
      metric: "<1.2ms Avg interception latency",
      color: "#2fcf7f",
      icon: Activity,
    },
    {
      code: "CTRL-03",
      name: "Zero-Knowledge Ledgers",
      status: "PASS [VERIFIED]",
      description: "All transaction decisions are cryptographically certified and logged in append-only immutable databases without exposing sensitive banking metadata.",
      metric: "100% Cryptographic verifiable audit",
      color: "#a37bff",
      icon: FileText,
    },
    {
      code: "CTRL-04",
      name: "Multi-Region Infrastructure Isolation",
      status: "PASS [VERIFIED]",
      description: "SOC2 Type II validated cloud architectures featuring zero-trust micro-segmentation across US and EU staging environments.",
      metric: "99.999% Historical SLA uptime",
      color: "#f5a524",
      icon: Server,
    },
  ];

  return (
    <main className="min-h-screen bg-canvas text-ink selection:bg-[#5a7cff]/30 selection:text-white flex flex-col justify-between p-4 sm:p-8">
      
      {/* Top Navbar inside floating console bar */}
      <motion.div 
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-7xl mx-auto w-full bg-surface border border-line rounded-[6px] py-4 px-6 flex items-center justify-between shadow-sm"
      >
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-[4px] bg-surface-2 border border-line flex items-center justify-center text-[#5a7cff]">
            <Shield className="w-4 h-4" />
          </div>
          <span className="font-bold text-base tracking-tight text-ink font-mono">IntegrityNet_Console</span>
        </Link>
        
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-ink-2 hover:text-ink transition-colors px-4 py-2 rounded-[4px] bg-surface-2 border border-line"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>[RETURN_TO_ARCHITECTURE]</span>
        </Link>
      </motion.div>

      {/* Main Compliance Header & Matrix */}
      <div className="max-w-5xl mx-auto w-full py-16 px-4 md:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="border-b border-line pb-12 mb-12"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-xs">
            <span className="px-2.5 py-1 rounded-[3px] bg-[#2fcf7f]/15 text-[#2fcf7f] border border-[#2fcf7f]/30 font-bold uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2fcf7f] animate-ping" />
              SOC2_TYPE_II_VERIFIED
            </span>
            <span className="text-muted">AUDIT_PERIOD: 2025 – 2026 // THIRD_PARTY_CERTIFIED</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-ink mb-5 font-sans">
            Live Compliance & <span className="text-[#5a7cff]">Security Matrix.</span>
          </h1>
          
          <p className="text-ink-2 text-base sm:text-lg leading-relaxed max-w-3xl font-normal font-sans">
            IntegrityNet is engineered from the kernel up to satisfy the strictest international financial controls and SOC2 Type II audit criteria. Below is our verified console architectural control matrix for enterprise deployments.
          </p>
          
          <div className="mt-8 flex flex-wrap items-center gap-4 font-mono text-xs">
            <a 
              href="https://github.com/Sachit-Juneja/integrity-net" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#5a7cff] text-white font-semibold hover:bg-[#3f63f5] transition-colors border border-[#5a7cff]/40 shadow-sm uppercase tracking-wider"
            >
              <Download className="w-3.5 h-3.5" />
              <span>DOWNLOAD_AUDIT_PACKAGE_PDF</span>
            </a>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-surface-2 hover:bg-surface-3 border border-line text-ink font-semibold transition-colors uppercase tracking-wider"
            >
              <span>REQUEST_NDA_&_PEN_TEST_LOGS</span>
            </Link>
          </div>
        </motion.div>

        {/* Audit Domain Cards */}
        <div className="space-y-4">
          {domains.map((d, index) => (
            <motion.div 
              key={d.code}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="p-7 bg-surface rounded-[6px] border border-line hover:bg-surface-2 transition-colors duration-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
            >
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-3 font-mono text-xs">
                  <div 
                    className="w-8 h-8 rounded-[4px] bg-surface-2 border border-line flex items-center justify-center font-bold"
                    style={{ color: d.color }}
                  >
                    <d.icon className="w-4 h-4" />
                  </div>
                  <span className="font-bold px-2 py-0.5 rounded-[3px] bg-surface-2 text-ink border border-line">
                    [{d.code}]
                  </span>
                  <span className="font-bold text-[#2fcf7f] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2fcf7f] inline" />
                    {d.status}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold tracking-tight text-ink mb-2 font-mono">
                  {d.name}
                </h3>
                <p className="text-ink-2 text-sm sm:text-base leading-relaxed font-normal font-sans">
                  {d.description}
                </p>
              </div>

              <div className="md:text-right shrink-0 bg-surface-2 px-4 py-3 rounded-[4px] border border-line w-full md:w-auto font-mono">
                <div className="text-[10px] uppercase font-bold text-muted mb-1">
                  // VERIFIED_BENCHMARK
                </div>
                <div className="text-xs font-bold text-ink" style={{ color: d.color }}>
                  {d.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Security Banner */}
        <div className="mt-16 p-8 bg-surface rounded-[6px] flex flex-col sm:flex-row items-center justify-between gap-6 border border-line relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-[#2fcf7f]" />
          <div>
            <h4 className="text-lg font-bold mb-1 tracking-tight text-ink font-mono">// NEED_DEDICATED_ON_PREMISE_ENCLAVE?</h4>
            <p className="text-ink-2 text-sm font-sans">We provide isolated bare-metal enclaves and HSM integrations for Tier-1 banking partners.</p>
          </div>
          <Link 
            href="/contact" 
            className="px-7 py-3 rounded-[4px] bg-[#5a7cff] text-white font-mono font-semibold text-xs uppercase tracking-wider hover:bg-[#3f63f5] transition-colors shrink-0 border border-[#5a7cff]/40 shadow-sm"
          >
            SCHEDULE_ARCHITECT_CALL
          </Link>
        </div>

      </div>

      <div className="text-center font-mono text-xs font-medium text-muted py-6 border-t border-line">
        &copy; 2026 IntegrityNet Security Inc. // All rights reserved.
      </div>
    </main>
  );
}
