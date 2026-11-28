'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, Database, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen relative font-sans text-white overflow-hidden bg-[#050914]">
      
      {/* 1. BACKGROUND IMAGE: back0.jpg */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center bg-no-repeat"
        
      />
      
      {/* Dark overlay to ensure text is readable over the background */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#050914]/60 via-[#050914]/80 to-[#050914]" />

      <div className="stars-container relative z-10"></div>

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-slate-800/50 glass-panel sticky top-0 z-50">
        <div className="flex items-center gap-3">
          {/* 2. LOGO IMAGE: logo.jpg */}
          <Image width={150} height={150} unoptimized 
            src="/logo.jpg" loading="eager" 
            alt="SolVerDev Logo" 
          className="w-20 h-20 rounded-full object-cover border border-cyan-400/50 drop-shadow-[0_0_15px_rgba(0,242,254,0.8)]" />
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-400">SolVerDev</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login" className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#00F2FE] to-[#8B5CF6] text-white font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(139,92,246,0.4)] cursor-pointer">
            Login to App
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-32 text-center relative z-10">
        
        {/* 3. DECREASED FONT SIZE: text-4xl md:text-5xl lg:text-6xl */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 leading-tight">
          Detect. Reproduce. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 text-glow">Verify On-Chain.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto mb-10">
          SolVerDev is the ultimate local-first security verification toolkit for Solana Anchor developers. Stop guessing—prove your exploits and publish cryptographic proofs to Devnet.
        </p>
        
        <Link href="/login" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-black text-lg transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] cursor-pointer">
          Get Started <ArrowRight className="w-4 h-4" />
        </Link>

        {/* Features Grid - 4. SEPARATED COLORS & BOLD TEXT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32">
          
          {/* DETECT (CYAN) */}
          <div className="glass-panel p-8 rounded-3xl text-left hover:border-cyan-500/50 transition-all cursor-pointer group">
            <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-7 h-7 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
            </div>
            <h3 className="text-2xl font-black text-cyan-400 mb-2">Detect</h3>
            <p className="text-slate-300 leading-relaxed font-medium">AST parsing identifies UncheckedAccount vulnerabilities instantly.</p>
          </div>

          {/* REPRODUCE (PURPLE) */}
          <div className="glass-panel p-8 rounded-3xl text-left hover:border-purple-500/50 transition-all cursor-pointer group">
            <div className="w-14 h-14 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-7 h-7 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
            </div>
            <h3 className="text-2xl font-black text-purple-400 mb-2">Reproduce</h3>
            <p className="text-slate-300 leading-relaxed font-medium">LiteSVM executes deterministic adversarial transactions locally.</p>
          </div>

          {/* VERIFY (GREEN) */}
          <div className="glass-panel p-8 rounded-3xl text-left hover:border-emerald-500/50 transition-all cursor-pointer group">
            <div className="w-14 h-14 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Database className="w-7 h-7 text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            </div>
            <h3 className="text-2xl font-black text-emerald-400 mb-2">Verify</h3>
            <p className="text-slate-300 leading-relaxed font-medium">Anchor immutable proof receipts directly to the Solana Devnet.</p>
          </div>

        </div>
      </main>
    </div>
  );
}