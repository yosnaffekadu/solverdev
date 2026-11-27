'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, ArrowRight, Loader2 } from 'lucide-react';
import { signIn } from 'next-auth/react';

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return alert("Please fill in all fields");
    
    setError('');
    setLoading(true);

    try {
      if (isSignUp) {
        // ✅ FIXED: Points to /api/register, not /api/auth/register
        const res = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          const textError = await res.text();
          console.error("SERVER CRASHED. Raw response:", textError);
          throw new Error(`Server Error (${res.status}). Check VS Code terminal.`);
        }

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Registration failed");

        const result = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (result?.error) throw new Error(result.error);
        router.push('/dashboard');

      } else {
        const result = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (result?.error) {
          throw new Error("Invalid email or password");
        }
        
        router.push('/dashboard');
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0B1120]">
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#0f172a] to-[#0B1120] border-r border-slate-800 flex-col justify-center p-20 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 blur-[100px] rounded-full" />
        <Shield className="w-16 h-16 text-cyan-400 mb-8" />
        <h1 className="text-4xl font-black text-white mb-6 leading-tight">
          SolVerDev<br />
          <span className="text-cyan-400">Security</span><br />
          Platform
        </h1>
        <ul className="space-y-4 text-slate-400">
          <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-cyan-400" /> Automated Security Testing</li>
          <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-cyan-400" /> AI-Powered Analytics</li>
          <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-cyan-400" /> Enterprise-Grade Reliability</li>
        </ul>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">
              {isSignUp ? 'Create an Account' : 'Welcome Back'}
            </h2>
            <p className="text-slate-400">
              {isSignUp ? 'Start securing your Anchor programs today.' : 'Sign in to access your dashboard.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm text-slate-400 mb-2">Email address</label>
              <input 
                type="email" 
                placeholder="admin@solverdev.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#111827] border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#111827] border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isSignUp ? 'Sign Up' : 'Sign In')}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <p className="mt-6 text-center text-slate-400 text-sm">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button 
              onClick={() => { setIsSignUp(!isSignUp); setError(''); }}
              className="text-cyan-400 hover:underline font-medium"
            >
              {isSignUp ? 'Log in' : 'Sign up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}