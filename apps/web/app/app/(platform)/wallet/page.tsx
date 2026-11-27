'use client';
import { useState, useEffect } from 'react';
import { Wallet, ShieldCheck, Copy, ExternalLink } from 'lucide-react';

// Strictly type the Phantom wallet provider to remove 'any'
interface SolanaProvider {
  isPhantom?: boolean;
  connect: (opts?: { onlyIfTrusted?: boolean }) => Promise<{ publicKey: { toString: () => string } }>;
}

export default function WalletPage() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  useEffect(() => {
    const checkWallet = async () => {
      const { solana } = window as unknown as { solana?: SolanaProvider };
      if (solana && solana.isPhantom) {
        try {
          const response = await solana.connect({ onlyIfTrusted: true });
          setWalletAddress(response.publicKey.toString());
        } catch  {
         console.error("Wallet connection rejected or failed");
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
    if (walletAddress) navigator.clipboard.writeText(walletAddress);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto w-full space-y-8">
      <header>
        <h1 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
          <Wallet className="w-8 h-8 text-cyan-400" /> Web3 Wallet
        </h1>
        <p className="text-slate-400">Manage the wallet used to publish proofs to Solana Devnet.</p>
      </header>

      <div className="bg-[#111827] border border-slate-800 p-8 rounded-2xl flex flex-col items-center justify-center min-h-[300px] text-center">
        {walletAddress ? (
          <>
            <ShieldCheck className="w-16 h-16 text-emerald-400 mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Wallet Connected</h2>
            <div className="flex items-center gap-3 bg-black/40 px-4 py-2 rounded-xl border border-slate-700 mb-6">
              <span className="font-mono text-cyan-400">{walletAddress.slice(0, 6)}...{walletAddress.slice(-6)}</span>
              <button onClick={copyToClipboard} className="text-slate-400 hover:text-white"><Copy className="w-4 h-4" /></button>
              <a href={`https://explorer.solana.com/address/${walletAddress}?cluster=devnet`} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400"><ExternalLink className="w-4 h-4" /></a>
            </div>
            <p className="text-sm text-slate-400">This wallet will be used for all on-chain verifications.</p>
          </>
        ) : (
          <>
            <Wallet className="w-16 h-16 text-slate-600 mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">No Wallet Connected</h2>
            <p className="text-slate-400 mb-6">Connect your Phantom wallet to publish security proofs.</p>
            <button onClick={connectWallet} className="px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold rounded-xl hover:brightness-110 transition-all">
              Connect Phantom
            </button>
          </>
        )}
      </div>
    </div>
  );
}