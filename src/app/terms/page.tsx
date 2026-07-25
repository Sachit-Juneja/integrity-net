"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, AlertTriangle } from "lucide-react";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink selection:bg-[#5a7cff]/30 selection:text-white flex flex-col justify-between p-4 sm:p-8">
      
      {/* Top Navbar inside console bar */}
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

      {/* Main Content Card */}
      <div className="max-w-4xl mx-auto w-full py-16 px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-surface p-8 sm:p-12 rounded-[6px] border border-line shadow-sm"
        >
          <div className="text-xs font-mono uppercase text-muted tracking-widest mb-3 font-bold">
            // 05_DEVELOPER_SLA_&_LICENSING_TERMS
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-ink mb-5 font-sans">
            Terms of Service & <span className="text-[#5a7cff]">Enterprise SLA.</span>
          </h1>
          
          <p className="text-muted text-xs font-mono mb-10 pb-6 border-b border-line">
            VERSION: 2.4_CONSOLE // EFFECTIVE: JULY 2026 // GOVERNING_JURISDICTION: STATE OF DELAWARE.
          </p>

          <div className="space-y-10 text-sm sm:text-base leading-relaxed text-ink-2 font-normal font-sans">
            
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight font-mono">
                01 // SERVICE_LEVEL_AGREEMENT [99.999%_UPTIME]
              </h2>
              <p>
                IntegrityNet guarantees high-availability interception gateways designed for enterprise autonomous workloads. If evaluation node availability drops below 99.999% across any calendar billing cycle, subscribed tenants become eligible for automatic pro-rated service credits against active contract invoices.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight font-mono flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#f5a524]" />
                <span>02 // ACCEPTABLE_USE_&_AGENT_CONTAINMENT</span>
              </h2>
              <p>
                The IntegrityNet console and infrastructure are engineered strictly to prevent rogue unauthorized transaction attempts and assure policy alignment. Tenants agree not to employ our evaluation proxies for circumventing anti-money laundering (AML) regulatory limits, orchestrating automated exploitation, or launching denial-of-service stress vectors against exchange gateways.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight font-mono">
                03 // ZERO_TRUST_WARRANTY_&_LIABILITY_BOUNDARIES
              </h2>
              <p>
                While IntegrityNet implements robust semantic anomaly heuristics, 30-day velocity baselines, and multi-sig supervisor quorums, subscribing engineering teams retain primary administrative responsibility for defining accurate spending thresholds and quorum rules within the console control plane.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight font-mono">
                04 // OPEN_SDK_APACHE_2.0_LICENSE
              </h2>
              <p>
                Our developer interception libraries (including `@integritynet/sdk` and associated Python/Go wrappers) are distributed under standard Apache-2.0 open-source licensing, granting enterprise engineering organizations absolute freedom to inspect, wrap, and extend integration connectors without vendor lock-in.
              </p>
            </section>

            <div className="pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
              <div className="text-ink-2 font-semibold font-sans">
                Inquiring about a custom Master Service Agreement (MSA)?
              </div>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-[4px] bg-[#5a7cff] text-white font-semibold uppercase tracking-wider hover:bg-[#3f63f5] transition-colors border border-[#5a7cff]/40 shadow-sm shrink-0"
              >
                INQUIRE_VIA_CONSOLE
              </Link>
            </div>

          </div>
        </motion.div>
      </div>

      <div className="text-center font-mono text-xs font-medium text-muted py-6 border-t border-line">
        &copy; 2026 IntegrityNet Security Inc. // All rights reserved.
      </div>
    </main>
  );
}
