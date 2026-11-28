'use client';
import { FolderKanban, Plus, ShieldCheck, ArrowRight, Activity } from 'lucide-react';
import Link from 'next/link';

export default function ProjectsPage() {
  const projects = [
    { id: 1, name: "DeFiVaultProtocol", scans: 12, status: "Verified", lastScan: "2 hours ago" },
    { id: 2, name: "NFTMarketplace", scans: 5, status: "Pending", lastScan: "1 day ago" },
    { id: 3, name: "Escrow111", scans: 28, status: "Verified", lastScan: "3 days ago" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
      
      {/* HEADER */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
            <FolderKanban className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
            Projects
          </h1>
          <p className="text-slate-400">Manage your Solana programs and security audits.</p>
        </div>
        
        {/* Upgraded New Project Button */}
        <button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-bold px-6 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer hover:scale-105 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
          <Plus className="w-4 h-4" /> New Project
        </button>
      </header>

      {/* PROJECTS LIST */}
      <div className="grid grid-cols-1 gap-4">
        {projects.map((proj) => {
          const isVerified = proj.status === 'Verified';

          return (
            <div 
              key={proj.id} 
              className="bg-[#111827]/80 backdrop-blur-md border border-slate-800 p-6 rounded-2xl flex items-center justify-between hover:border-cyan-500/50 hover:bg-[#111827] transition-all cursor-pointer group shadow-lg"
            >
              <div className="flex items-center gap-5">
                {/* Dynamic Icon Color based on status */}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors ${
                  isVerified ? 'bg-emerald-500/10' : 'bg-amber-500/10'
                }`}>
                  <ShieldCheck className={`w-7 h-7 group-hover:scale-110 transition-transform ${
                    isVerified ? 'text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]' : 'text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                  }`} />
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {proj.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-slate-400 mt-1">
                    <Activity className="w-3.5 h-3.5" />
                    <span>{proj.scans} total scans</span>
                    <span className="text-slate-600">•</span>
                    <span>Last scan {proj.lastScan}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                {/* Modern Status Pill */}
                <span className={`px-3 py-1.5 text-xs font-bold rounded-full flex items-center gap-2 border ${
                  isVerified 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${isVerified ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                  {proj.status}
                </span>

                {/* Run Scan Action Button */}
                <Link 
                  href="/scanner" 
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 group-hover:bg-cyan-500/10 text-cyan-400 hover:text-cyan-300 font-bold text-sm transition-all cursor-pointer"
                >
                  Run Scan 
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}