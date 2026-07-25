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
    <main className="min-h-screen bg-[#f4f4f5] text-[#0a0a0a] selection:bg-neon-blue/30 selection:text-[#121212] flex flex-col justify-between p-3 sm:p-6">
      
      {/* Top Navbar Bar inside floating dark island */}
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

      {/* Main Form Section */}
      <div className="max-w-5xl mx-auto w-full py-16 px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Context & Direct Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 lg:sticky lg:top-12"
          >
            <div className="text-xs font-mono uppercase text-[#0a0a0a]/50 tracking-widest mb-4 font-bold">
              // Direct Inquiry Pipeline
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.05] text-[#0a0a0a] mb-6">
              Let&apos;s build <span className="text-rose-600">deterministic</span> security together.
            </h1>
            <p className="text-[#0a0a0a]/70 text-base leading-relaxed mb-8 font-medium">
              Whether you need live interactive demos, tailored enterprise pricing, or a technical dive into our gRPC interception layer—reach out directly.
            </p>
            
            <div className="space-y-4 pt-6 border-t border-black/10 text-sm font-semibold">
              <div className="flex items-center gap-3 text-[#0a0a0a]/80">
                <Terminal className="w-5 h-5 text-neon-blue bg-[#0a0a0a] rounded p-1 shrink-0" />
                <span>Direct Mailbox: <strong className="text-[#0a0a0a] underline">sachit.college@gmail.com</strong></span>
              </div>
              <div className="flex items-center gap-3 text-[#0a0a0a]/80">
                <MessageSquare className="w-5 h-5 text-neon-blue bg-[#0a0a0a] rounded p-1 shrink-0" />
                <span>Average engineer response window: &lt; 2 hours</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-[2.5rem] border border-black/[0.06] shadow-[0_20px_60px_rgba(0,0,0,0.06)] relative overflow-hidden"
          >
            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-6 shadow-sm border border-emerald-500/20">
                  <CheckCircle2 className="w-10 h-10 animate-bounce" />
                </div>
                <h3 className="text-3xl font-bold tracking-tight text-[#0a0a0a] mb-3">
                  Inquiry Transmitted!
                </h3>
                <p className="text-[#0a0a0a]/70 text-base max-w-md mx-auto mb-8 leading-relaxed font-medium">
                  We have logged your message into our secure system and routed an email alert directly to <strong className="text-[#0a0a0a]">sachit.college@gmail.com</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3.5 rounded-full bg-[#0a0a0a] hover:bg-black text-white font-bold text-sm transition-all shadow-md"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {error && (
                  <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-700 text-sm font-semibold flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0a0a0a]/70 block">
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Alan Turing"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full bg-[#f4f4f5] border border-black/10 rounded-2xl px-4 py-3.5 text-sm font-semibold text-[#0a0a0a] placeholder:text-[#0a0a0a]/30 focus:outline-none focus:ring-2 focus:ring-[#0a0a0a] transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0a0a0a]/70 block">
                      Work Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="alan@bletchley.ai"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full bg-[#f4f4f5] border border-black/10 rounded-2xl px-4 py-3.5 text-sm font-semibold text-[#0a0a0a] placeholder:text-[#0a0a0a]/30 focus:outline-none focus:ring-2 focus:ring-[#0a0a0a] transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0a0a0a]/70 block">
                      Organization / Team
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Bletchley Park Corp"
                      value={form.company}
                      onChange={handleChange}
                      className="w-full bg-[#f4f4f5] border border-black/10 rounded-2xl px-4 py-3.5 text-sm font-semibold text-[#0a0a0a] placeholder:text-[#0a0a0a]/30 focus:outline-none focus:ring-2 focus:ring-[#0a0a0a] transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0a0a0a]/70 block">
                      Inquiry Type
                    </label>
                    <select
                      name="inquiryType"
                      value={form.inquiryType}
                      onChange={handleChange}
                      className="w-full bg-[#f4f4f5] border border-black/10 rounded-2xl px-4 py-3.5 text-sm font-semibold text-[#0a0a0a] focus:outline-none focus:ring-2 focus:ring-[#0a0a0a] transition-all cursor-pointer"
                    >
                      <option value="Demo & Enterprise Pricing">Demo & Enterprise Pricing</option>
                      <option value="SDK & Technical Deep Dive">SDK & Technical Deep Dive</option>
                      <option value="Partnership / Integration">Partnership / Integration</option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#0a0a0a]/70 block">
                    How can we help? <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us about your AI agent workflow, target volume, or demo requirements..."
                    value={form.message}
                    onChange={handleChange}
                    className="w-full bg-[#f4f4f5] border border-black/10 rounded-2xl px-4 py-3.5 text-sm font-semibold text-[#0a0a0a] placeholder:text-[#0a0a0a]/30 focus:outline-none focus:ring-2 focus:ring-[#0a0a0a] transition-all resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#0a0a0a] hover:bg-neon-blue hover:text-[#0a0a0a] text-white font-extrabold py-4 rounded-full text-base transition-all duration-300 shadow-[0_10px_25px_rgba(0,0,0,0.3)] flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:pointer-events-none group"
                >
                  {loading ? (
                    <span>Transmitting payload...</span>
                  ) : (
                    <>
                      <span>Submit Inquiry</span>
                      <Send className="w-4 h-4 text-neon-blue group-hover:text-[#0a0a0a] transition-colors" />
                    </>
                  )}
                </button>
                <div className="text-[11px] text-center font-mono text-[#0a0a0a]/50">
                  ⚡ End-to-end encrypted dispatch directly to developer engineering leads.
                </div>
              </form>
            )}
          </motion.div>

        </div>
      </div>

      <div className="text-center text-xs font-semibold text-[#0a0a0a]/40 py-6">
        &copy; 2026 IntegrityNet Security Inc. All rights reserved.
      </div>
    </main>
  );
}
