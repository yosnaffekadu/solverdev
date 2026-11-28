'use client';
import { ArrowLeft, LogOut, Settings as SettingsIcon, Server, AlertTriangle, ChevronDown, Network } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('solverdev_auth');
    router.push('/login');
  };

  return (
    <div className="p-8 max-w-4xl mx-auto w-full space-y-8">
      
      {/* HEADER */}
      <div>
        <Link href="/dashboard" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-4 font-medium text-sm transition-all cursor-pointer w-fit hover:-translate-x-1">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
          <SettingsIcon className="w-10 h-10 text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]" /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-400">
            Settings
          </span>
        </h1>
        <p className="text-slate-400 text-lg">Manage your account and application preferences.</p>
      </div>
      
      {/* SETTINGS CARD */}
      <div className="bg-gradient-to-br from-[#111827] to-[#0B1120] border border-slate-800 p-8 rounded-3xl space-y-8 shadow-2xl relative overflow-hidden group">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none transition-opacity group-hover:opacity-100 opacity-50" />

        {/* RPC Configuration Section */}
        <div className="space-y-5 relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-xl">
              <Server className="w-6 h-6 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">RPC Configuration</h2>
              <p className="text-slate-400 text-sm">Select the Solana network for your scans and validations.</p>
            </div>
          </div>
          
          {/* Custom Styled Dropdown */}
          <div className="relative max-w-md group/select">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
              <Network className="w-5 h-5 text-slate-400 group-hover/select:text-cyan-400 transition-colors" />
            </div>
            <select className="appearance-none w-full bg-black/40 border border-slate-700 group-hover/select:border-slate-500 rounded-xl py-3.5 pl-12 pr-10 text-white font-medium focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all cursor-pointer">
              <option value="devnet">Devnet (Default)</option>
              <option value="localnet">Localnet</option>
              <option value="mainnet">Mainnet-Beta</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none group-hover/select:text-cyan-400 transition-colors" />
          </div>
        </div>
        
        {/* Danger Zone Section */}
        <div className="border-t border-slate-800/80 pt-8 relative z-10">
          <div className="bg-red-950/20 border border-red-500/30 p-6 rounded-2xl hover:border-red-500/60 hover:bg-red-950/40 transition-all duration-300 shadow-[0_0_0_rgba(239,68,68,0)] hover:shadow-[0_0_25px_rgba(239,68,68,0.15)] group/danger">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20 group-hover/danger:bg-red-500/20 transition-colors">
                <AlertTriangle className="w-6 h-6 text-red-400 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-red-400">Danger Zone</h2>
                <p className="text-slate-400 text-sm">Logging out will clear your local session and active tokens.</p>
              </div>
            </div>
            
            <button 
              onClick={handleLogout} 
              className="flex items-center gap-2 px-6 py-3 bg-red-500/10 text-red-400 border border-red-500/30 rounded-xl font-bold hover:bg-red-500 hover:text-white hover:scale-105 transition-all cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.2)]"
            >
              <LogOut className="w-5 h-5" /> Logout Securely
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}