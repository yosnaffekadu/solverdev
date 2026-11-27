'use client';
import Link from 'next/link';
import { Shield, ArrowRight, ShieldCheck, Database, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen relative font-sans text-white overflow-hidden">
      <div className="stars-container"></div>

      {/* Massive Background Glowing Orbs */}
      <div className="bg-orb bg-cyan-500/20 w-[600px] h-[600px] top-[-200px] left-[-200px]" />
      <div className="bg-orb bg-purple-500/20 w-[500px] h-[500px] top-[10%] right-[-100px]" />

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-slate-800/50 bg-[#050914]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_15px_rgba(0,242,254,0.8)]" />
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-400">
            SolVerDev
          </span>
        </div>
        <div className="flex gap-4">
          <Link href="/login" className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#00F2FE] to-[#8B5CF6] text-white font-bold transition-all hover:scale-105 shadow-[0_0_25px_rgba(139,92,246,0.5)]">
            Login to App
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 backdrop-blur-md mb-8">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-sm font-medium text-slate-300">Solana Devnet Integration Live</span>
        </div>

        <h1 className="text-6xl md:text-7xl font-black tracking-tight mb-8 leading-tight">
          Detect. Reproduce. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 drop-shadow-[0_0_30px_rgba(0,242,254,0.3)]">
            Verify On-Chain.
          </span>
        </h1>
        
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          SolVerDev is the ultimate local-first security verification toolkit for Solana Anchor developers. Stop guessing—prove your exploits and publish cryptographic proofs to Devnet.
        </p>
        
        <Link href="/login" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-black text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.5)]">
          Get Started Now <ArrowRight className="w-5 h-5" />
        </Link>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 text-left">
          {[
            { icon: ShieldCheck, title: "Detect", desc: "AST parsing identifies UncheckedAccount vulnerabilities instantly.", color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/30" },
            { icon: Zap, title: "Reproduce", desc: "LiteSVM executes deterministic adversarial transactions locally.", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30" },
            { icon: Database, title: "Verify", desc: "Anchor immutable proof receipts directly to the Solana Devnet.", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30" }
          ].map((f, i) => (
            <div key={i} className="glass-panel p-8 rounded-3xl group cursor-pointer">
              <div className={`w-14 h-14 rounded-2xl ${f.bg} border ${f.border} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <f.icon className={`w-7 h-7 ${f.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}