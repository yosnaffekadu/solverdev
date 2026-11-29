'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { LayoutDashboard, ShieldAlert, FolderKanban, History, Wallet, Settings } from 'lucide-react';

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
    <div className="min-h-screen flex bg-transparent text-slate-200 relative overflow-hidden">
      <div className="shooting-star pointer-events-none" style={{ animationDelay: '2s' }}></div>
      <div className="shooting-star pointer-events-none" style={{ animationDelay: '6s', top: '-20%', left: '50%' }}></div>

      {/* Premium Sidebar */}
      <aside className="w-64 bg-[#0B1120]/80 backdrop-blur-xl border-r border-slate-800/80 flex-col hidden md:flex z-20 shadow-[4px_0_24px_rgba(0,0,0,0.5)]">
        
        {/* Logo Header */}
        <div className="h-20 flex items-center px-6 border-b border-slate-800/80 bg-gradient-to-r from-transparent to-slate-900/20">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center mr-3 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
            <Image 
              src="/logo.jpg" 
              alt="SolVerDev Logo" 
              width={100} 
              height={100} 
              className="rounded-md" 
            />
          </div>
          <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            SolVerDev
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer overflow-hidden group ${
                  isActive
                    ? 'text-cyan-400 bg-gradient-to-r from-cyan-500/15 to-transparent shadow-[inset_2px_0_0_rgba(34,211,238,1)]'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {/* Icon */}
                <item.icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : 'group-hover:scale-110'}`} /> 
                
                {/* Text */}
                <span className="relative z-10">{item.name}</span>

                {/* Subtle Hover Glow for inactive items */}
                {!isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-700/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}
              </Link>
            );
          })}
        </nav>
        
        {/* Footer */}
        <div className="p-4 border-t border-slate-800/80">
          <div className="flex items-center justify-center text-xs text-slate-500 font-medium">
            SolVerDev v0.2.0
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-y-auto z-10 relative">
        {/* Subtle top glow for the main content area */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none -z-10" />
        {children}
      </main>
    </div>
  );
}