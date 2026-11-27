'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Shield, LayoutDashboard, ShieldAlert, FolderKanban, History, Wallet, Settings } from 'lucide-react';

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('solverdev_auth', 'true');
    }
  }, []);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Security Scanner', path: '/scanner', icon: ShieldAlert },
    { name: 'Projects', path: '/projects', icon: FolderKanban },
    { name: 'Verification History', path: '/verification-history', icon: History },
    { name: 'Wallet', path: '/wallet', icon: Wallet },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex bg-[#0B1120] text-slate-200 relative overflow-hidden">
      <div className="shooting-star pointer-events-none" style={{ animationDelay: '2s' }}></div>
      <div className="shooting-star pointer-events-none" style={{ animationDelay: '6s', top: '-20%', left: '50%' }}></div>

      <aside className="w-64 bg-[#111827] border-r border-slate-800 flex-col hidden md:flex z-10">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <Shield className="w-6 h-6 text-cyan-400 mr-3" />
          <span className="text-lg font-black text-white">SolVerDev</span>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-800 text-cyan-400'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <item.icon className="w-5 h-5" /> {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-y-auto z-10">
        {children}
      </main>
    </div>
  );
}
