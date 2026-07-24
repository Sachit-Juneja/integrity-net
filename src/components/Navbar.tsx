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
      <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-white/70">
        <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
        <a href="#problem" className="hover:text-white transition-colors">Network</a>
        <a href="#features" className="hover:text-white transition-colors">Features</a>
        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
      </div>

      <a href="#pricing" className="bg-neon-blue hover:bg-neon-blue/90 text-[#121212] font-bold px-6 py-2.5 rounded-full text-sm transition-all shadow-sm">
        Request Access
      </a>
    </motion.nav>
  );
}
