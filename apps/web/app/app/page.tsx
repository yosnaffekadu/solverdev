'use client';
import Link from 'next/link';
import { Shield, ArrowRight, ShieldCheck, Database, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen relative font-sans text-white">
      <div className="stars-container"></div>

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-slate-800/50 glass-panel sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_15px_rgba(0,242,254,0.5)]" />
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-400">SolVerDev</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login" className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#00F2FE] to-[#8B5CF6] text-white font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(139,92,246,0.4)]">
            Login to App
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-32 text-center relative z-10">
        <h1 className="text-6xl font-black tracking-tight mb-6">
          Detect. Reproduce. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 text-glow">Verify On-Chain.</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          SolVerDev is the ultimate local-first security verification toolkit for Solana Anchor developers. Stop guessing—prove your exploits and publish cryptographic proofs to Devnet.
        </p>
        <Link href="/login" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-black text-lg transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
          Get Started <ArrowRight className="w-5 h-5" />
        </Link>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32">
          {[
            { icon: ShieldCheck, title: "Detect", desc: "AST parsing identifies UncheckedAccount vulnerabilities." },
            { icon: Zap, title: "Reproduce", desc: "LiteSVM executes deterministic adversarial transactions." },
            { icon: Database, title: "Verify", desc: "Anchor immutable proof receipts to Solana Devnet." }
          ].map((f, i) => (
            <div key={i} className="glass-panel p-8 rounded-3xl text-left hover:border-cyan-500/30 transition-all">
              <f.icon className="w-10 h-10 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}