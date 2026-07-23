import React, { useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { Recycle, Mail, Lock, User, LogIn, UserPlus, Fingerprint } from 'lucide-react';
import { auth } from '../lib/firebase';
import { dataService } from '../services/dataService';
import { cn } from '../lib/utils';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
        await dataService.createUserProfile(userCredential.user.uid, name, email);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      // Check if profile exists, if not create it
      const profile = await dataService.getUserProfile(user.uid);
      if (!profile) {
        await dataService.createUserProfile(user.uid, user.displayName || 'User', user.email || '');
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 overflow-hidden relative">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, 50, 0],
            scale: [1, 1.2, 1]
          }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-48 -left-48 w-96 h-96 bg-emerald-500 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            x: [0, -80, 0], 
            y: [0, 100, 0],
            scale: [1, 1.5, 1]
          }} 
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-48 -right-48 w-96 h-96 bg-gold-coin rounded-full blur-[120px]" 
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 eco-gradient rounded-2xl shadow-xl shadow-emerald-500/20 mb-4">
            <Recycle size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight">Eco<span className="text-gold-coin">Gold</span></h1>
          <p className="text-slate-400 mt-2 font-medium">Sampahmu = Emasmu ♻️🥇</p>
        </div>

        <div className="glass-card-dark rounded-[32px] overflow-hidden shadow-2xl border border-white/5">
          <div className="flex border-b border-white/5">
            <button 
              onClick={() => setIsLogin(true)}
              className={cn(
                "flex-1 py-4 text-sm font-bold transition-all",
                isLogin ? "text-white bg-white/5" : "text-slate-500 hover:text-slate-300"
              )}
            >
              Masuk
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={cn(
                "flex-1 py-4 text-sm font-bold transition-all",
                !isLogin ? "text-white bg-white/5" : "text-slate-500 hover:text-slate-300"
              )}
            >
              Daftar
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs p-4 rounded-xl font-medium">
                {error}
              </div>
            )}

            <div className="space-y-4">
              {!isLogin && (
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Nama Lengkap" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-white/5 border-none rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-slate-600"
                  />
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>
              )}

              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white/5 border-none rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-slate-600"
                />
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              </div>

              <div className="relative">
                <input 
                  type="password" 
                  placeholder="Password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-white/5 border-none rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-slate-600"
                />
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-emerald-500 text-white font-bold hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {isLogin ? <LogIn size={18} /> : <UserPlus size={18} />}
                  {isLogin ? 'Masuk ke Akun' : 'Buat Akun'}
                </>
              )}
            </button>

            <div className="relative py-2 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
              <span className="relative px-4 text-[10px] font-black text-slate-600 uppercase tracking-widest bg-slate-900">Atau gunakan</span>
            </div>

            <button 
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full py-4 rounded-2xl bg-white text-slate-900 font-bold hover:bg-slate-100 transition-all flex items-center justify-center gap-3 shadow-sm"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
              Google Login
            </button>
          </form>
        </div>

        <p className="text-center mt-8 text-xs text-slate-500">
          EcoGold oleh Induk Bank Sampah &times; Pegadaian
        </p>
      </motion.div>
    </div>
  );
}
