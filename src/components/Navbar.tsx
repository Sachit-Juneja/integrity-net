"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full pt-8 px-6 md:px-12 z-50 flex items-center justify-between"
    >
      <Link href="/" className="flex items-center gap-2">
        <Shield className="w-6 h-6 text-neon-blue" />
        <span className="font-bold text-xl tracking-tight text-white">IntegrityNet</span>
      </Link>
      <div className="hidden md:flex items-center gap-10 text-sm font-semibold text-white/60 tracking-tight">
        <a href="#problem" className="hover:text-white transition-colors">Overview</a>
        <a href="#how-it-works" className="hover:text-white transition-colors">Architecture</a>
        <a href="#features" className="hover:text-white transition-colors">Capabilities</a>
        <Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link>
      </div>

      <Link href="/contact" className="bg-neon-blue hover:bg-white text-[#0a0a0a] font-extrabold px-6 py-2.5 rounded-full text-sm transition-all duration-300 shadow-[0_0_20px_rgba(212,255,50,0.25)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:-translate-y-0.5">
        Contact Us
      </Link>
    </motion.nav>
  );
}
