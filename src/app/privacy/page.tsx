"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, Lock } from "lucide-react";

export default function PrivacyPage() {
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
            Data Sovereignty Policy
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-tight text-[#0a0a0a] mb-6">
            Privacy Policy & <span className="text-[#5a7cff]">Zero-Token Retention.</span>
          </h1>
          
          <p className="text-[#0a0a0a]/50 text-sm font-medium mb-12 pb-6 border-b border-black/[0.08]">
            Last Updated: July 2026 • Applicable to all IntegrityNet gRPC evaluation proxies and client SDKs.
          </p>

          <div className="space-y-10 text-base leading-relaxed text-[#0a0a0a]/75 font-normal">
            
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#0a0a0a] tracking-tight flex items-center gap-2.5">
                <Lock className="w-5 h-5 text-[#5a7cff]" />
                <span>1. Zero Retention of LLM Prompt Tokens</span>
              </h2>
              <p>
                IntegrityNet operates strictly as an in-transit verification and financial control plane. We do not store, log, or persist raw LLM context windows, system prompts, or private cryptographic keys transmitted through our evaluation relays. Once an interception decision is evaluated (Allow, Terminate, or Require Quorum), all ephemeral buffer memory is purged within 50 milliseconds.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#0a0a0a] tracking-tight">
                2. Immutable Audit Metadata
              </h2>
              <p>
                For regulatory compliance and enterprise SOC2 Type II audits, we retain solely anonymized cryptographic checksums of transaction evaluations, including timestamps, protocol type (e.g., Stripe Connect, EVM RPC), transaction categorization, and rule resolution status. This metadata remains 100% owned by the subscribing client organization.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#0a0a0a] tracking-tight">
                3. Third-Party Model Isolation
              </h2>
              <p>
                We never trade, monetize, or transmit customer telemetry or behavioral financial baselines to external third parties or foundational model providers (including OpenAI, Anthropic, or DeepMind). Your custom spending rules and policy configurations remain isolated inside your tenant namespace.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-[#0a0a0a] tracking-tight">
                4. European Union GDPR & CCPA Compliance
              </h2>
              <p>
                All cloud infrastructures meet strict international data sovereignty mandates. European customer enterprise workloads execute exclusively inside verified Dublin and Frankfurt cloud availability enclaves with guaranteed data residency safeguards.
              </p>
            </section>

            <div className="pt-8 border-t border-black/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-[#0a0a0a] font-semibold">
                Have specific Data Processing Agreement (DPA) requirements?
              </div>
              <Link
                href="/contact"
                className="px-7 py-3.5 rounded-xl bg-[#5a7cff] text-white font-semibold text-sm hover:bg-[#3f63f5] transition-all shadow-sm shrink-0"
              >
                Contact Data Protection Lead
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
