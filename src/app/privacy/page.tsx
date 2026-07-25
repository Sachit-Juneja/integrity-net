"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, Lock, FileText, CheckCircle2 } from "lucide-react";

export default function PrivacyPage() {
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

      {/* Main Content Card */}
      <div className="max-w-4xl mx-auto w-full py-16 px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-surface p-8 sm:p-12 rounded-[6px] border border-line shadow-sm"
        >
          <div className="text-xs font-mono uppercase text-muted tracking-widest mb-3 font-bold">
            // 04_LEGAL_&_DATA_SOVEREIGNTY_POLICY
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-ink mb-5 font-sans">
            Privacy Policy & <span className="text-[#5a7cff]">Zero-Token Retention.</span>
          </h1>
          
          <p className="text-muted text-xs font-mono mb-10 pb-6 border-b border-line">
            LAST_UPDATED: JULY 2026 // APPLICABLE TO ALL INTEGRITYNET GRPC NODES & CLIENT SDKS.
          </p>

          <div className="space-y-10 text-sm sm:text-base leading-relaxed text-ink-2 font-normal font-sans">
            
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight flex items-center gap-2.5 font-mono">
                <Lock className="w-5 h-5 text-[#5a7cff]" />
                <span>01 // ZERO_RETENTION_OF_PROMPT_TOKENS</span>
              </h2>
              <p>
                IntegrityNet operates strictly as a transit inspection and deterministic verification plane. We do not store, log, or persist raw LLM context windows, system prompt instructions, or private cryptographic API keys transmitted through our interception relays. Once an evaluation decision (ALLOW, TERMINATE, or REQUIRE_QUORUM) is produced, all ephemeral buffer arrays are wiped within 50 milliseconds.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight font-mono">
                02 // IMMUTABLE_AUDIT_METADATA
              </h2>
              <p>
                For regulatory compliance and SOC2 Type II validation, we retain solely anonymized cryptographic checksums of transaction evaluations, including timestamps, protocol classification (e.g., Stripe Connect, EVM RPC), action categorization, and final rule resolution status. This data remains 100% owned by the subscribing enterprise tenant.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight font-mono">
                03 // THIRD_PARTY_TELEMETRY_ISOLATION
              </h2>
              <p>
                We do not monetize, trade, or expose customer telemetry or behavioral baselines to external third parties or foundational model providers (such as OpenAI, Anthropic, or DeepMind). Your custom spending boundary policies remain isolated within your private console namespace.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight font-mono">
                04 // EUROPEAN_UNION_GDPR_&_CCPA_COMPLIANCE
              </h2>
              <p>
                All infrastructure hosting meets strict data sovereignty mandates. European customer workloads are executed exclusively inside Frankfurt and Dublin cloud availability enclaves with verified data residency safeguards.
              </p>
            </section>

            <div className="pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
              <div className="text-ink-2 font-semibold font-sans">
                Have specific Data Processing Agreement (DPA) requirements?
              </div>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-[4px] bg-[#5a7cff] text-white font-semibold uppercase tracking-wider hover:bg-[#3f63f5] transition-colors border border-[#5a7cff]/40 shadow-sm shrink-0"
              >
                CONTACT_DPO_LEAD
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
