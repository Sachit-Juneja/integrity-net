"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Terminal } from "lucide-react";

export function Navbar() {
  return (
    <motion.div
      initial={{ y: -15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full pt-6 px-4 sm:px-8 z-50 sticky top-4"
    >
      <nav className="max-w-7xl mx-auto bg-surface border border-line rounded-[6px] px-6 py-3.5 flex items-center justify-between shadow-[0_16px_48px_rgba(0,0,0,0.55)] backdrop-blur-md">
        
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-[4px] bg-surface-2 border border-line flex items-center justify-center text-[#5a7cff] group-hover:border-[#5a7cff] transition-colors">
            <Shield className="w-4 h-4" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-base tracking-tight text-ink font-mono">IntegrityNet</span>
            <span className="text-[10px] font-mono text-muted uppercase border border-line-2 bg-surface-2 px-1.5 py-0.5 rounded-[3px]">
              v2.4_console
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-[13px] font-medium text-ink-2 tracking-normal font-mono">
          <a href="#problem" className="hover:text-ink transition-colors">// Overview</a>
          <a href="#how-it-works" className="hover:text-ink transition-colors">// Architecture</a>
          <a href="#features" className="hover:text-ink transition-colors">// Capabilities</a>
          <Link href="/contact" className="hover:text-[#5a7cff] transition-colors">// Contact_Pipeline</Link>
        </div>

        <div className="flex items-center gap-3">
          <a 
            href="https://github.com/Sachit-Juneja/integrity-net"
            target="_blank"
            rel="noopener noreferrer" 
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-surface-2 hover:bg-surface-3 border border-line text-ink-2 hover:text-ink text-xs font-mono font-medium transition-colors"
          >
            <Terminal className="w-3.5 h-3.5 text-muted" />
            <span>CLI_Docs</span>
          </a>

          <Link 
            href="/contact" 
            className="bg-[#5a7cff] hover:bg-[#3f63f5] text-white font-mono font-semibold px-5 py-2 rounded-[4px] text-xs tracking-wider transition-colors uppercase border border-[#5a7cff]/40 flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[#2fcf7f] animate-pulse" />
            <span>Request_Demo</span>
          </Link>
        </div>

      </nav>
    </motion.div>
  );
}
