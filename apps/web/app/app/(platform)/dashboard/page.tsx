'use client';
import { Activity, Shield, AlertTriangle, CheckCircle, FolderKanban } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [statsData, setStatsData] = useState({ totalScans: 0, vulnerabilities: 0 });

  useEffect(() => {
    fetch('/api/reports')
      .then(res => res.json())
      .then(data => {
        if (!data.error && data.totalScans !== undefined) {
          setStatsData(data);
        }
      })
      .catch(console.error);
  }, []);

  const stats = [
    { label: "Total Scans", value: (statsData?.totalScans || 0).toString(), icon: Activity, color: "text-blue-400" },
    { label: "Vulnerabilities Found", value: (statsData?.vulnerabilities || 0).toString(), icon: AlertTriangle, color: "text-amber-400" },
    { label: "Verified Fixes", value: "0", icon: CheckCircle, color: "text-emerald-400" },
    { label: "Programs Secured", value: "1", icon: Shield, color: "text-purple-400" },
  ];

  const recentProjects = [
    { name: "DeFiVaultProtocol", status: "Verified", time: "2 minutes ago" },
    { name: "Escrow111", status: "Verified", time: "1 day ago" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Welcome back. Here is your security overview.</p>
        </div>
        <Link href="/scanner" className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-2.5 rounded-xl transition-all cursor-pointer">
          New Scan
        </Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          // Added cursor-pointer and hover effect to the stat boxes
          <div key={i} className="bg-[#111827] border border-slate-800 p-6 rounded-2xl hover:border-slate-600 transition-colors cursor-pointer group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{stat.label}</p>
                <h3 className="text-3xl font-black text-white mt-1">{stat.value}</h3>
              </div>
              {/* Added group-hover to make the icon glow slightly when the card is hovered */}
              <div className={`p-2 rounded-lg bg-white/5 ${stat.color} group-hover:bg-white/10 transition-colors`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#111827] border border-slate-800 p-6 rounded-2xl h-[400px] flex flex-col">
          <h3 className="font-bold text-white mb-6 flex items-center gap-2">
             <Activity className="w-5 h-5 text-cyan-400" /> Activity Monitoring
          </h3>
          <div className="flex-1 flex items-end justify-between gap-2 pb-4">
             {[40, 70, 45, 90, 65, 85, 100, 50, 75, 60].map((height, i) => (
                <div key={i} className="w-full bg-slate-800/50 rounded-t-sm relative group cursor-pointer">
                  <div className="absolute bottom-0 w-full bg-cyan-500/80 rounded-t-sm transition-all group-hover:bg-cyan-400" style={{ height: `${height}%` }} />
                </div>
             ))}
          </div>
        </div>

        <div className="bg-[#111827] border border-slate-800 p-6 rounded-2xl">
          <h3 className="font-bold text-white mb-6 flex items-center gap-2">
            <FolderKanban className="w-5 h-5 text-purple-400" /> Recent Projects
          </h3>
          <div className="space-y-4">
            {recentProjects.map((proj, i) => (
              // Added cursor-pointer and hover effect to the project items
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 border border-slate-800 hover:bg-slate-800 transition-colors cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-white">{proj.name}</p>
                  <p className="text-xs text-slate-500">{proj.time}</p>
                </div>
                <div className={`px-2 py-1 text-[10px] font-bold rounded bg-emerald-500/10 text-emerald-400`}>
                  {proj.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}