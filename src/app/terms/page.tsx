"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, AlertCircle } from "lucide-react";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f4f4f5] text-[#0a0a0a] flex flex-col justify-between p-6 md:p-12">
      
      {/* Sleek Dark Navbar Island */}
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

      {/* Main Content Card */}
      <div className="max-w-4xl mx-auto w-full py-16 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-10 sm:p-14 rounded-[3rem] border border-black/[0.06] shadow-[0_20px_60px_rgba(0,0,0,0.05)]"
        >
          <div className="text-sm font-semibold uppercase tracking-wider text-[#5a7cff] mb-4">
            Licensing & Legal Agreement
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-tight text-[#0a0a0a] mb-6">
            Terms of Service & <span className="text-[#5a7cff]">Enterprise SLA.</span>
          </h1>
          
          <p className="text-[#0a0a0a]/50 text-sm font-medium mb-12 pb-6 border-b border-black/[0.08]">
            Version: 2.4 • Effective: July 2026 • Governing Jurisdiction: State of Delaware.
          </p>

          <div className="space-y-10 text-base leading-relaxed text-[#0a0a0a]/75 font-normal">
            
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#0a0a0a] tracking-tight">
                1. Service Level Agreement (99.999% Uptime)
              </h2>
              <p>
                IntegrityNet warrants high-availability execution proxies designed specifically for critical financial autonomous workloads. If evaluation node availability drops below 99.999% across any calendar billing month, subscribed enterprise tenants become eligible for automatic pro-rated service fee credits against active contract invoices.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#0a0a0a] tracking-tight flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-[#f59e0b] shrink-0" />
                <span>2. Acceptable Use & Agent Containment</span>
              </h2>
              <p>
                The IntegrityNet infrastructure and SDKs are engineered strictly to prevent rogue unauthorized transactions and verify organization spending compliance. Subscribing clients agree not to employ our verification relays for circumventing anti-money laundering (AML) regulatory compliance, orchestrating automated network exploitation, or initiating stress vectors against exchange gateways.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#0a0a0a] tracking-tight">
                3. Liability Boundaries & Verification Rules
              </h2>
              <p>
                While IntegrityNet implements advanced semantic prompt anomaly detection, 30-day trailing volume baselines, and multi-sig supervisor quorums, subscribing engineering teams retain primary operational responsibility for defining accurate spending thresholds and quorum approval rules within the management portal.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#0a0a0a] tracking-tight">
                4. Open SDK Apache 2.0 Licensing
              </h2>
              <p>
                Our developer interception libraries (including `@integritynet/sdk` and corresponding Python and Go client connectors) are distributed under standard Apache-2.0 open-source licensing, granting enterprise development teams complete autonomy to inspect, audit, and extend integration connectors without vendor lock-in.
              </p>
            </section>

            <div className="pt-8 border-t border-black/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-[#0a0a0a] font-semibold">
                Inquiring about a custom Master Services Agreement (MSA)?
              </div>
              <Link
                href="/contact"
                className="px-7 py-3.5 rounded-xl bg-[#5a7cff] text-white font-semibold text-sm hover:bg-[#3f63f5] transition-all shadow-sm shrink-0"
              >
                Inquire via Enterprise Sales
              </Link>
            </div>

          </div>
        </motion.div>
      </div>

      <footer className="text-center text-xs font-medium text-[#0a0a0a]/50 py-8 border-t border-black/[0.06]">
        &copy; 2026 IntegrityNet Security Inc. All rights reserved.
      </footer>
    </main>
  );
}
