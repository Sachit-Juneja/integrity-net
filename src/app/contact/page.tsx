"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, Send, CheckCircle2, Mail, MessageSquare, AlertCircle } from "lucide-react";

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

      {/* Main Form Section */}
      <div className="max-w-5xl mx-auto w-full py-16 px-4">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Human Context & Details */}
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 lg:sticky lg:top-24 space-y-6"
          >
            <div className="text-sm font-semibold uppercase tracking-wider text-[#5a7cff]">
              Direct Inquiry Pipeline
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.05] text-[#0a0a0a]">
              Let&apos;s talk about <span className="text-[#5a7cff]">deterministic</span> AI security.
            </h1>
            <p className="text-[#0a0a0a]/70 text-lg leading-relaxed font-normal">
              Whether you need live interactive architecture demos, custom enterprise SLA pricing, or a technical dive into our gRPC interception layer—reach out directly to engineering leads.
            </p>
            
            <div className="space-y-4 pt-6 border-t border-black/[0.08] text-sm">
              <div className="flex items-center gap-3 text-[#0a0a0a]/80">
                <Mail className="w-4 h-4 text-[#5a7cff] shrink-0" />
                <span>Direct Mailbox: <strong className="text-[#0a0a0a]">sachit.college@gmail.com</strong></span>
              </div>
              <div className="flex items-center gap-3 text-[#0a0a0a]/80">
                <MessageSquare className="w-4 h-4 text-[#10b981] shrink-0" />
                <span>Average Response Time: <strong className="text-[#0a0a0a]">&lt; 2 hours</strong></span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean White Card Form */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-[2.5rem] border border-black/[0.06] shadow-[0_20px_60px_rgba(0,0,0,0.06)] relative overflow-hidden"
          >
            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 text-[#10b981] flex items-center justify-center mb-6 shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-extrabold tracking-tight text-[#0a0a0a] mb-3">
                  Inquiry Transmitted
                </h3>
                <p className="text-[#0a0a0a]/70 text-base max-w-md mx-auto mb-8 leading-relaxed">
                  We have logged your request into our secure system and routed an alert directly to <strong className="text-[#0a0a0a]">sachit.college@gmail.com</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-4 rounded-xl bg-[#0a0a0a] hover:bg-[#202020] text-white font-semibold text-sm transition-all duration-300 shadow-md"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 text-sm">
                
                {error && (
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-semibold flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0a0a0a]/60 block">
                      Your Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Alan Turing"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full bg-[#f4f4f5] border border-black/[0.08] rounded-xl px-4 py-3 text-[#0a0a0a] placeholder:text-black/40 focus:outline-none focus:border-[#5a7cff] focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0a0a0a]/60 block">
                      Work Email <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="alan@bletchley.ai"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full bg-[#f4f4f5] border border-black/[0.08] rounded-xl px-4 py-3 text-[#0a0a0a] placeholder:text-black/40 focus:outline-none focus:border-[#5a7cff] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0a0a0a]/60 block">
                      Organization / Team
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Bletchley Park Corp"
                      value={form.company}
                      onChange={handleChange}
                      className="w-full bg-[#f4f4f5] border border-black/[0.08] rounded-xl px-4 py-3 text-[#0a0a0a] placeholder:text-black/40 focus:outline-none focus:border-[#5a7cff] focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0a0a0a]/60 block">
                      Inquiry Type
                    </label>
                    <select
                      name="inquiryType"
                      value={form.inquiryType}
                      onChange={handleChange}
                      className="w-full bg-[#f4f4f5] border border-black/[0.08] rounded-xl px-4 py-3 text-[#0a0a0a] focus:outline-none focus:border-[#5a7cff] focus:bg-white transition-all cursor-pointer font-medium"
                    >
                      <option value="Demo & Enterprise Pricing">Demo & Enterprise Pricing</option>
                      <option value="SDK & Technical Deep Dive">SDK & Technical Deep Dive</option>
                      <option value="Partnership & Integration">Partnership & Integration</option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#0a0a0a]/60 block">
                    Requirements Overview <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Describe target AI agent workflow, estimated monthly transaction volume, or live demo timing preferences..."
                    value={form.message}
                    onChange={handleChange}
                    className="w-full bg-[#f4f4f5] border border-black/[0.08] rounded-xl px-4 py-3 text-[#0a0a0a] placeholder:text-black/40 focus:outline-none focus:border-[#5a7cff] focus:bg-white transition-all resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#5a7cff] hover:bg-[#3f63f5] text-white font-semibold py-4 rounded-xl text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_8px_20px_rgba(90,124,255,0.35)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none mt-2"
                >
                  {loading ? (
                    <span>Transmitting Payload...</span>
                  ) : (
                    <>
                      <span>Submit Inquiry</span>
                      <Send className="w-4 h-4 text-white" />
                    </>
                  )}
                </button>
                <div className="text-xs text-center font-medium text-[#0a0a0a]/50 pt-1">
                  ⚡ Encrypted dispatch routed directly to developer engineering leads.
                </div>
              </form>
            )}
          </motion.div>

        </div>
      </div>

      <footer className="text-center text-xs font-medium text-[#0a0a0a]/50 py-8 border-t border-black/[0.06]">
        &copy; 2026 IntegrityNet Security Inc. All rights reserved.
      </footer>
    </main>
  );
}
