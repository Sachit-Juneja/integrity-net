"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export function Navbar() {
  return (
    <motion.header 
      initial={{ y: -15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full pt-6 px-6 md:px-12 z-50 sticky top-4"
    >
      <nav className="max-w-7xl mx-auto bg-[#0e0f11] text-[#f2f3f5] rounded-[2rem] px-8 py-4 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white/10 backdrop-blur-md">
        
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-[#5a7cff]/15 border border-[#5a7cff]/30 flex items-center justify-center text-[#5a7cff] group-hover:bg-[#5a7cff] group-hover:text-white transition-all duration-300">
            <Shield className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white font-sans">IntegrityNet</span>
        </Link>

        <div className="hidden md:flex items-center gap-9 text-sm font-medium text-white/70 tracking-tight font-sans">
          <a href="#problem" className="hover:text-white transition-colors">Overview</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">Architecture</a>
          <a href="#features" className="hover:text-white transition-colors">Capabilities</a>
          <Link href="/contact" className="hover:text-white transition-colors">Pricing & Demo</Link>
        </div>

        <Link 
          href="/contact" 
          className="bg-[#5a7cff] hover:bg-[#3f63f5] text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-all duration-300 shadow-[0_4px_15px_rgba(90,124,255,0.3)] hover:shadow-[0_6px_20px_rgba(90,124,255,0.45)] hover:-translate-y-0.5"
        >
          Contact Us
        </Link>

      </nav>
    </motion.header>
  );
}
