'use client';
import { FolderKanban, Plus, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function ProjectsPage() {
  const projects = [
    { id: 1, name: "DeFiVaultProtocol", scans: 12, status: "Verified", lastScan: "2 hours ago" },
    { id: 2, name: "NFTMarketplace", scans: 5, status: "Pending", lastScan: "1 day ago" },
    { id: 3, name: "Escrow111", scans: 28, status: "Verified", lastScan: "3 days ago" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
            <FolderKanban className="w-8 h-8 text-cyan-400" />
            Projects
          </h1>
          <p className="text-slate-400">Manage your Solana programs and security audits.</p>
        </div>
        <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-2.5 rounded-xl transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" /> New Project
        </button>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {projects.map((proj) => (
          <div key={proj.id} className="bg-[#111827] border border-slate-800 p-6 rounded-2xl flex items-center justify-between hover:border-cyan-500/50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{proj.name}</h3>
                <p className="text-sm text-slate-400">{proj.scans} total scans • Last scan {proj.lastScan}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <span className={`px-3 py-1 text-xs font-bold rounded-lg ${
                proj.status === 'Verified' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
              }`}>
                {proj.status}
              </span>
              <Link href="/scanner" className="text-cyan-400 hover:text-cyan-300 font-medium text-sm">
                Run Scan →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}