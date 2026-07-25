"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, Terminal, AlertTriangle } from "lucide-react";

export default function TermsPage() {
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

      {/* Main Content Card */}
      <div className="max-w-4xl mx-auto w-full py-16 px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 sm:p-14 rounded-[2.5rem] border border-black/[0.06] shadow-[0_20px_60px_rgba(0,0,0,0.04)]"
        >
          <div className="text-xs font-mono uppercase text-[#0a0a0a]/50 tracking-widest mb-4 font-bold">
            // Developer SLA & Licensing Terms
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-tight text-[#0a0a0a] mb-6">
            Terms of Service & <span className="text-neon-blue bg-[#0a0a0a] px-3 py-1 rounded-2xl inline-block shadow-sm">Enterprise SLA.</span>
          </h1>
          
          <p className="text-[#0a0a0a]/60 text-sm font-mono mb-10 pb-6 border-b border-black/10">
            Version 2.4 // Effective Date: July 2026 // Governing Law: State of Delaware & Global Tech Operations.
          </p>

          <div className="space-y-10 text-base leading-relaxed text-[#0a0a0a]/80 font-normal">
            
            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#0a0a0a] tracking-tight">
                1. Service Level Agreement (99.999% Uptime SLA)
              </h2>
              <p>
                IntegrityNet guarantees high-availability interception gateways designed for financial enterprise workloads. If evaluation node uptime drops below 99.999% across any calendar month, subscribed tenants are eligible for pro-rated service credits directly against active invoice contracts.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#0a0a0a] tracking-tight flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500 inline" />
                2. Acceptable Use & Autonomous Agent Policy
              </h2>
              <p>
                The IntegrityNet network is engineered strictly to prevent rogue unauthorized transaction actions and ensure compliance. Customers agree not to employ our evaluation relays for circumventing anti-money laundering (AML) protocols, orchestrating malicious automated exploitation, or intentionally overloading bank gateway infrastructure.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#0a0a0a] tracking-tight">
                3. Zero-Trust Guardrail Warranty & Liability Limitations
              </h2>
              <p>
                While IntegrityNet employs robust anomaly heuristics, behavioral baselines, and multi-signature consensus quorums, subscribing customers maintain ultimate responsibility for configuring accurate spending boundaries and quorum thresholds within the dashboard.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#0a0a0a] tracking-tight">
                4. License to Client SDKs
              </h2>
              <p>
                Our open-source developer libraries (such as `@integritynet/sdk`) are distributed under standard Apache-2.0 licensing, granting enterprise engineering teams free rein to modify, inspect, and wrap their internal agent orchestration code bases without proprietary lock-in.
              </p>
            </section>

            <div className="pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm font-semibold">
                Looking for customized master service agreements (MSA)?
              </div>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full bg-[#0a0a0a] text-white font-extrabold text-xs hover:bg-neon-blue hover:text-[#0a0a0a] transition-all shadow-md shrink-0"
              >
                Inquire via Contact Portal
              </Link>
            </div>

          </div>
        </motion.div>
      </div>

      <div className="text-center text-xs font-semibold text-[#0a0a0a]/40 py-6">
        &copy; 2026 IntegrityNet Security Inc. All rights reserved.
      </div>
    </main>
  );
}
