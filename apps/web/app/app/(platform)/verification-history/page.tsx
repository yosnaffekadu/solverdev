'use client';
import { Clock, ExternalLink } from 'lucide-react';

export default function VerificationHistoryPage() {
  const history = [
    { id: 1, project: "DeFiVaultProtocol", date: "Nov 25, 2026", status: "Passed", tx: "4sGj...9z2", verified: true },
    { id: 2, project: "Escrow111", date: "Nov 24, 2026", status: "Passed", tx: "8kLm...3x1", verified: true },
    { id: 3, project: "NFTMarketplace", date: "Nov 24, 2026", status: "Failed", tx: null, verified: false },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto w-full space-y-8">
      <header>
        <h1 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
          <Clock className="w-8 h-8 text-purple-400" /> Verification History
        </h1>
        <p className="text-slate-400">A ledger of all your on-chain security proofs.</p>
      </header>

      <div className="bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-black/40 border-b border-slate-800 text-slate-400">
            <tr>
              <th className="px-6 py-4 font-medium">Project Name</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Proof (Solana Tx)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {history.map((item) => (
              <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4 font-semibold text-white">{item.project}</td>
                <td className="px-6 py-4 text-slate-400">{item.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-lg ${
                    item.verified ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {item.tx ? (
                    <a href={`https://explorer.solana.com/tx/${item.tx}?cluster=devnet`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-cyan-400 hover:underline font-mono">
                      {item.tx} <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-slate-600">Not Published</span>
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