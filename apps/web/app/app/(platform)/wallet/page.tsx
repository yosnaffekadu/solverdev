'use client';
import { useState, useEffect } from 'react';
import { Wallet, ShieldCheck, Copy, ExternalLink, ShieldAlert } from 'lucide-react';

interface SolanaProvider {
  isPhantom?: boolean;
  connect: (opts?: { onlyIfTrusted?: boolean }) => Promise<{ publicKey: { toString: () => string } }>;
}

export default function WalletPage() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const checkWallet = async () => {
      const { solana } = window as unknown as { solana?: SolanaProvider };
      if (solana && solana.isPhantom) {
        try {
          const response = await solana.connect({ onlyIfTrusted: true });
          setWalletAddress(response.publicKey.toString());
        } catch {
          // Ignore silent connection errors
        }
      }
    };
    checkWallet().catch(() => {});
  }, []);

  const connectWallet = async () => {
    const { solana } = window as unknown as { solana?: SolanaProvider };
    if (solana && solana.isPhantom) {
      try {
        const response = await solana.connect();
        setWalletAddress(response.publicKey.toString());
      } catch (err) { 
        console.error(err); 
      }
    } else {
      window.open("https://phantom.app/", "_blank");
    }
  };

  const copyToClipboard = () => {
    if (walletAddress) {
      navigator.clipboard.writeText(walletAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto w-full space-y-8">
      <header>
        <h1 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
          <Wallet className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" /> 
          Web3 Wallet
        </h1>
        <p className="text-slate-400">Manage the wallet used to publish proofs to Solana Devnet.</p>
      </header>

      <div className="bg-gradient-to-br from-[#111827] to-[#0B1120] border border-slate-800 p-12 rounded-3xl flex flex-col items-center justify-center min-h-[400px] text-center shadow-2xl relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {walletAddress ? (
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
              <ShieldCheck className="w-12 h-12 text-emerald-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.6)]" />
            </div>
            <h2 className="text-2xl font-black text-white mb-2">Wallet Connected</h2>
            <p className="text-slate-400 mb-8 max-w-sm">This wallet is authorized to sign and publish immutable security proofs.</p>
            
            <div className="flex items-center gap-3 bg-black/50 px-6 py-4 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-colors shadow-lg">
              <span className="font-mono text-lg text-cyan-400 tracking-wider">
                {walletAddress.slice(0, 6)}...{walletAddress.slice(-6)}
              </span>
              <div className="h-6 w-px bg-slate-700 mx-2"></div>
              <button 
                onClick={copyToClipboard} 
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all cursor-pointer" 
                title="Copy Address"
              >
                {copied ? <ShieldCheck className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
              </button>
              <a 
                href={`https://explorer.solana.com/address/${walletAddress}?cluster=devnet`} 
                target="_blank" 
                rel="noreferrer" 
                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-all cursor-pointer" 
                title="View on Explorer"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 border border-slate-700">
              <ShieldAlert className="w-12 h-12 text-slate-500" />
            </div>
            <h2 className="text-2xl font-black text-white mb-2">No Wallet Connected</h2>
            <p className="text-slate-400 mb-8 max-w-sm">Connect your Phantom wallet to authorize the creation of ProofReceipt PDAs on Devnet.</p>
            <button 
              onClick={connectWallet} 
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-black text-lg rounded-2xl hover:scale-105 hover:brightness-110 transition-all cursor-pointer shadow-[0_0_30px_rgba(168,85,247,0.3)] flex items-center gap-3"
            >
              <Wallet className="w-6 h-6" /> Connect Phantom
            </button>
          </div>
        )}
      </div>
    </div>
  );
}