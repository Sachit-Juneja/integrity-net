"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Shield className="w-6 h-6 text-neon-blue group-hover:text-neon-green transition-colors" />
          <span className="font-semibold text-lg tracking-tight">IntegrityNet</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/70">
          <a href="#how-it-works" className="hover:text-foreground transition-colors">How it works</a>
          <a href="#problem" className="hover:text-foreground transition-colors">Network</a>
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
        </div>

        <a href="#pricing" className="bg-neon-blue hover:bg-neon-blue/90 text-[#121212] font-bold px-6 py-2.5 rounded-full text-sm transition-all shadow-sm">
          Request Access
        </a>
      </div>
    </motion.nav>
  );
}
