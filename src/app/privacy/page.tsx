"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, Lock, FileText, CheckCircle } from "lucide-react";

export default function PrivacyPage() {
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
            // Legal & Developer Data Policy
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-tight text-[#0a0a0a] mb-6">
            Privacy Policy & <span className="text-rose-600 underline decoration-rose-500/20 underline-offset-8">Zero-Token Retention.</span>
          </h1>
          
          <p className="text-[#0a0a0a]/60 text-sm font-mono mb-10 pb-6 border-b border-black/10">
            Last Updated: July 2026 // Applicable to all IntegrityNet gRPC endpoints & client SDKs.
          </p>

          <div className="space-y-10 text-base leading-relaxed text-[#0a0a0a]/80 font-normal">
            
            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#0a0a0a] tracking-tight flex items-center gap-2.5">
                <Lock className="w-6 h-6 text-neon-blue bg-[#0a0a0a] rounded-lg p-1" />
                1. Zero Retention of Autonomous Prompt Tokens
              </h2>
              <p>
                IntegrityNet acts strictly as a transit inspection and deterministic verification layer. We do not store, log, or persist raw LLM context windows, system prompts, or private API keys transmitted through our interception gateway. Once an evaluation decision (ALLOW, TERMINATE, or REQUIRE_QUORUM) is generated, all ephemeral memory buffers are wiped within 50 milliseconds.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#0a0a0a] tracking-tight">
                2. Immutable Audit Metadata
              </h2>
              <p>
                For regulatory auditing and SOC2 compliance, we retain solely anonymized cryptographic checksums of transaction evaluations, including timestamps, protocol type (e.g., Stripe Connect, EVM RPC), action categorization, and final rule resolution status. This data is fully owned by the subscribing enterprise and can be exported or purged on demand.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#0a0a0a] tracking-tight">
                3. Third-Party Data & Telemetry Isolation
              </h2>
              <p>
                We do not monetize, trade, or share customer telemetry or behavioral baselines with external third parties or foundation model providers (such as OpenAI, Anthropic, or Google). Your custom boundary policies remain strictly confidential within your designated tenant space.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#0a0a0a] tracking-tight">
                4. European Union (GDPR) & California (CCPA) Compliance
              </h2>
              <p>
                All infrastructure hosting meets strict data sovereignty mandates. European customer workloads are processed entirely within Frankfurt and Dublin cloud zones with explicit data residency safeguards.
              </p>
            </section>

            <div className="pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm font-semibold">
                Have specific data security or DPA requirements?
              </div>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full bg-[#0a0a0a] text-white font-extrabold text-xs hover:bg-neon-blue hover:text-[#0a0a0a] transition-all shadow-md shrink-0"
              >
                Contact Data Protection Officer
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
