import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { ShieldCheck, Mail, Lock, Zap } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const { login } = useAdmin();
  const [email, setEmail] = useState('admin@dooarsbasket.com');
  const [password, setPassword] = useState('superadmin123');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide admin credentials');
      return;
    }
    login(email, 'super_admin');
  };

  const handleQuickDemo = () => {
    login('admin@dooarsbasket.com', 'super_admin');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#FEF7F6] dark:bg-[#181212] transition-colors">
      <div className="w-full max-w-md bg-white dark:bg-[#221A1A] rounded-4xl border border-[#F4DDDB] dark:border-[#4D3F3E] p-8 shadow-xl space-y-6">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-3xl bg-[#FFDAD6] dark:bg-[#410002] mx-auto flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6] shadow-sm">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#7D7575] dark:text-[#A09392]">
              Enterprise Console
            </span>
            <h2 className="text-2xl font-black text-[#201A1A] dark:text-[#F0E5E4] tracking-tight">
              Dooars Daily Basket
            </h2>
            <div className="mt-2 inline-block px-3 py-1 rounded-full bg-[#FFDAD6] dark:bg-[#410002] text-[#B71C1C] dark:text-[#FFDAD6] text-[10px] font-black tracking-wider uppercase">
              Restricted Access • Super Admin Only
            </div>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-xs font-semibold text-red-600 dark:text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1.5">
              Super Admin Email
            </label>
            <div className="relative">
              <Mail className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7D7575]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm font-semibold focus:outline-none focus:border-[#B71C1C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#7D7575] dark:text-[#A09392] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7D7575]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-[#F4DDDB] dark:border-[#4D3F3E] bg-white dark:bg-[#181212] text-sm font-semibold focus:outline-none focus:border-[#B71C1C]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#B71C1C] hover:bg-[#9b1515] text-white font-bold text-sm shadow-md transition-all active:scale-[0.98]"
          >
            Authenticate Admin
          </button>
        </form>

        <div className="pt-2 border-t border-[#F4DDDB] dark:border-[#4D3F3E] space-y-3">
          <button
            onClick={handleQuickDemo}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#FFDAD6] dark:bg-[#410002] text-[#410002] dark:text-[#FFDAD6] font-bold text-xs hover:opacity-90 transition-all active:scale-[0.98]"
          >
            <Zap className="w-4 h-4 text-[#B71C1C]" />
            Instant Super Admin Sign-In (Demo)
          </button>

          <p className="text-[11px] text-center text-[#7D7575] dark:text-[#A09392] leading-relaxed">
            Dooars Daily Basket v2.4 (Enterprise Netlify Edition)<br />
            Madarihat • Birpara • Alipurduar • Hasimara • Siliguri
          </p>
        </div>
      </div>
    </div>
  );
};
