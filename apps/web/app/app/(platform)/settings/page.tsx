'use client';
import { ArrowLeft, LogOut, Settings as SettingsIcon } from 'lucide-react';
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
      <div>
        <Link href="/dashboard" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-4 font-medium text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
          <SettingsIcon className="w-8 h-8 text-cyan-400" /> Settings
        </h1>
        <p className="text-slate-400">Manage your account and application preferences.</p>
      </div>
      
      <div className="bg-[#111827] border border-slate-800 p-8 rounded-2xl space-y-6">
        <div>
          <h2 className="text-xl font-bold text-white mb-2">RPC Configuration</h2>
          <p className="text-slate-400 text-sm mb-4">Select the Solana network for your scans.</p>
          <select className="w-full bg-black/40 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-cyan-500">
            <option>Devnet (Default)</option>
            <option>Localnet</option>
            <option>Mainnet-Beta</option>
          </select>
        </div>
        
        <div className="border-t border-slate-800 pt-6">
          <h2 className="text-xl font-bold text-red-400 mb-2">Danger Zone</h2>
          <p className="text-slate-400 text-sm mb-4">Logging out will clear your local session.</p>
          <button onClick={handleLogout} className="flex items-center gap-2 px-6 py-2.5 bg-red-500/10 text-red-400 border border-red-500/30 rounded-xl font-bold hover:bg-red-500/20 transition-all">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}