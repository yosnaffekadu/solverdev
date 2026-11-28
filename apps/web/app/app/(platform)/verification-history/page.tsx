'use client';
import { Clock, ExternalLink, Activity, ShieldCheck, XCircle } from 'lucide-react';

export default function VerificationHistoryPage() {
  const history = [
    { id: 1, project: "DeFiVaultProtocol", date: "Nov 25, 2026", status: "Passed", tx: "4sGjX7...9z2", verified: true },
    { id: 2, project: "Escrow111", date: "Nov 24, 2026", status: "Passed", tx: "8kLm3...3x1", verified: true },
    { id: 3, project: "NFTMarketplace", date: "Nov 24, 2026", status: "Failed", tx: null, verified: false },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto w-full space-y-8">
      {/* HEADER */}
      <header>
        <h1 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
          <Clock className="w-8 h-8 text-purple-400 drop-shadow-[0_0_10px_rgba(192,132,252,0.6)]" /> 
          Verification History
        </h1>
        <p className="text-slate-400">A cryptographic ledger of all your on-chain security proofs.</p>
      </header>

      {/* LEDGER TABLE */}
      <div className="bg-[#111827]/80 backdrop-blur-md border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <table className="w-full text-left text-sm">
          <thead className="bg-black/40 border-b border-slate-800 text-slate-400 uppercase tracking-wider text-xs font-bold">
            <tr>
              <th className="px-6 py-5">Project Name</th>
              <th className="px-6 py-5">Date</th>
              <th className="px-6 py-5">Status</th>
              <th className="px-6 py-5">Proof (Solana Tx)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {history.map((item) => (
              <tr key={item.id} className="hover:bg-slate-800/40 transition-colors group cursor-pointer">
                <td className="px-6 py-5 font-bold text-white flex items-center gap-3">
                  <Activity className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                  {item.project}
                </td>
                <td className="px-6 py-5 text-slate-400 font-mono">{item.date}</td>
                <td className="px-6 py-5">
                  <span className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-full border ${
                    item.verified 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : 'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${item.verified ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-5">
                  {item.tx ? (
                    <a 
                      href={`https://explorer.solana.com/tx/${item.tx}?cluster=devnet`} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-mono bg-cyan-500/5 hover:bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-500/20 transition-all hover:-translate-y-0.5"
                    >
                      {item.tx} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-slate-600 font-mono text-xs flex items-center gap-2">
                      <XCircle className="w-4 h-4" /> Not Published
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}