"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, Send, CheckCircle2, Terminal, MessageSquare, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    inquiryType: "Demo & Enterprise Pricing",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit inquiry.");
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || "An unexpected network error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-canvas text-ink selection:bg-[#5a7cff]/30 selection:text-white flex flex-col justify-between p-4 sm:p-8">
      
      {/* Top Navbar inside console panel */}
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

      {/* Main Form Section */}
      <div className="max-w-5xl mx-auto w-full py-16 px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Context & Direct Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 lg:sticky lg:top-12 space-y-6"
          >
            <div className="text-xs font-mono uppercase text-muted tracking-widest font-bold">
              // DIRECT_INQUIRY_PIPELINE
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-ink font-sans">
              Let&apos;s build <span className="text-[#5a7cff]">deterministic</span> security together.
            </h1>
            <p className="text-ink-2 text-base leading-relaxed font-normal font-sans">
              Whether you need live interactive console demos, enterprise SLA pricing, or a technical dive into our gRPC interception layer—reach out directly to engineering leads.
            </p>
            
            <div className="space-y-4 pt-6 border-t border-line text-xs font-mono">
              <div className="flex items-center gap-3 text-ink-2">
                <Terminal className="w-4 h-4 text-[#5a7cff] shrink-0" />
                <span>MAILBOX: <strong className="text-ink">sachit.college@gmail.com</strong></span>
              </div>
              <div className="flex items-center gap-3 text-ink-2">
                <MessageSquare className="w-4 h-4 text-[#2fcf7f] shrink-0" />
                <span>AVG_RESPONSE_WINDOW: &lt; 2 hours</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Console Form Card */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-surface p-8 sm:p-10 rounded-[6px] border border-line shadow-sm relative overflow-hidden"
          >
            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center justify-center font-mono">
                <div className="w-16 h-16 rounded-[6px] bg-[#2fcf7f]/15 text-[#2fcf7f] border border-[#2fcf7f]/30 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-ink mb-2">
                  [INQUIRY_TRANSMITTED_SUCCESSFULLY]
                </h3>
                <p className="text-ink-2 text-sm max-w-md mx-auto mb-8 leading-relaxed font-sans">
                  We have logged your message into our secure system and routed an email alert directly to <strong className="text-ink">sachit.college@gmail.com</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3.5 rounded-[4px] bg-[#5a7cff] hover:bg-[#3f63f5] text-white font-mono font-semibold text-xs uppercase tracking-widest transition-colors border border-[#5a7cff]/40"
                >
                  SEND_NEW_MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 font-mono text-xs">
                
                {error && (
                  <div className="p-4 rounded-[4px] bg-[#ff4d4f]/15 border border-[#ff4d4f]/30 text-[#ff4d4f] font-semibold flex items-center gap-3">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-muted block">
                      YOUR_NAME <span className="text-[#ff4d4f]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Alan Turing"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full bg-surface-2 border border-line rounded-[4px] px-3.5 py-3 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-[#5a7cff] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-muted block">
                      WORK_EMAIL <span className="text-[#ff4d4f]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="alan@bletchley.ai"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full bg-surface-2 border border-line rounded-[4px] px-3.5 py-3 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-[#5a7cff] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-muted block">
                      ORGANIZATION / TEAM
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Bletchley Park Corp"
                      value={form.company}
                      onChange={handleChange}
                      className="w-full bg-surface-2 border border-line rounded-[4px] px-3.5 py-3 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-[#5a7cff] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-muted block">
                      INQUIRY_TYPE
                    </label>
                    <select
                      name="inquiryType"
                      value={form.inquiryType}
                      onChange={handleChange}
                      className="w-full bg-surface-2 border border-line rounded-[4px] px-3.5 py-3 text-xs text-ink focus:outline-none focus:border-[#5a7cff] transition-colors cursor-pointer"
                    >
                      <option value="Demo & Enterprise Pricing">Demo & Enterprise Pricing</option>
                      <option value="SDK & Technical Deep Dive">SDK & Technical Deep Dive</option>
                      <option value="Partnership / Integration">Partnership / Integration</option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-muted block">
                    REQUIREMENTS_OVERVIEW <span className="text-[#ff4d4f]">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Describe target agent workflow, estimated monthly volume, or live demo preferences..."
                    value={form.message}
                    onChange={handleChange}
                    className="w-full bg-surface-2 border border-line rounded-[4px] px-3.5 py-3 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-[#5a7cff] transition-colors resize-none leading-relaxed font-sans"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#5a7cff] hover:bg-[#3f63f5] text-white font-mono font-semibold py-3.5 rounded-[4px] text-xs uppercase tracking-widest transition-colors border border-[#5a7cff]/40 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none mt-4 shadow-sm"
                >
                  {loading ? (
                    <span>[TRANSMITTING_PAYLOAD...]</span>
                  ) : (
                    <>
                      <span>SUBMIT_INQUIRY</span>
                      <Send className="w-3.5 h-3.5 text-white" />
                    </>
                  )}
                </button>
                <div className="text-[11px] text-center font-mono text-muted pt-2">
                  ⚡ End-to-end encrypted dispatch directly to developer engineering leads.
                </div>
              </form>
            )}
          </motion.div>

        </div>
      </div>

      <div className="text-center font-mono text-xs font-medium text-muted py-6 border-t border-line">
        &copy; 2026 IntegrityNet Security Inc. // All rights reserved.
      </div>
    </main>
  );
}
