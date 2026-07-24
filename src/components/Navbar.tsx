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
          <Link href="#developers" className="hover:text-foreground transition-colors">Developers</Link>
          <Link href="#network" className="hover:text-foreground transition-colors">Network</Link>
          <Link href="#company" className="hover:text-foreground transition-colors">Company</Link>
          <Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
        </div>

        <button className="bg-neon-blue hover:bg-neon-blue/90 text-background font-semibold px-4 py-2 rounded-md text-sm transition-all shadow-[0_0_15px_rgba(0,229,255,0.4)] hover:shadow-[0_0_25px_rgba(0,229,255,0.6)]">
          Request Access
        </button>
      </div>
    </motion.nav>
  );
}
