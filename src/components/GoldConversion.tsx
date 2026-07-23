import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Coins, 
  ArrowRight, 
  CheckCircle2, 
  Info,
  ShieldCheck,
  TrendingUp,
  CreditCard,
  Award
} from 'lucide-react';
import { UserProfile, GlobalConfig } from '../types';
import { dataService } from '../services/dataService';
import { formatIDR, formatGold, cn } from '../lib/utils';

interface GoldConversionProps {
  user: UserProfile;
  config: GlobalConfig;
  onSuccess: () => void;
  onNavigate: (path: string) => void;
}

export default function GoldConversion({ user, config, onSuccess, onNavigate }: GoldConversionProps) {
  const [conversionAmount, setConversionAmount] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const currentGoldPrice = Number(config.goldPricePerGram || 1200000);
  const estimatedGold = conversionAmount / currentGoldPrice;

  const handleSubmit = async () => {
    if (conversionAmount <= 0 || conversionAmount > user.balanceIdr) return;
    setIsSubmitting(true);
    try {
      await dataService.convertToGold(user.uid, conversionAmount, currentGoldPrice);
      setShowSuccess(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 gold-gradient text-white rounded-full flex items-center justify-center mb-2 shadow-xl shadow-gold-coin/30"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">Konversi Berhasil!</h2>
          <p className="text-slate-500 max-w-sm mt-2">
            Selamat! Saldo Anda telah dikonversi menjadi <strong>{formatGold(estimatedGold)}</strong> Emas. Tabungan Anda semakin berkilau!
          </p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => onNavigate('dashboard')}
            className="px-8 py-3 bg-slate-100 text-slate-700 font-bold rounded-2xl hover:bg-slate-200 transition-all text-sm"
          >
            Dashboard
          </button>
          <button 
            onClick={() => onNavigate('history')}
            className="px-8 py-3 bg-amber-500 text-white font-bold rounded-2xl hover:bg-amber-600 transition-all text-sm shadow-lg shadow-amber-500/20"
          >
            Lihat Riwayat
          </button>
        </div>
      </div>
    );
  }

  const QUICK_PERCENTAGES = [25, 50, 75, 100];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Input Card */}
        <section className="glass-card rounded-3xl p-8 border border-slate-100 shadow-sm space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 gold-gradient rounded-xl flex items-center justify-center text-white">
              <Coins size={28} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900">Tukar ke Emas</h3>
              <p className="text-xs text-slate-500">Konversi saldo IDR ke Gram Emas Pegadaian</p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Saldo Tersedia</span>
              <span className="text-xl font-black text-slate-900">{formatIDR(user.balanceIdr)}</span>
            </div>
            
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-3 block">Jumlah Konversi (IDR)</label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={conversionAmount || ''}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value) || 0;
                      setConversionAmount(Math.min(val, user.balanceIdr));
                    }}
                    placeholder="Minimal Rp 10.000"
                    className="w-full bg-white border-none rounded-2xl py-5 pl-12 pr-4 text-2xl font-black text-slate-900 focus:ring-2 focus:ring-gold-coin transition-all placeholder:text-slate-200"
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">
                    <span className="font-bold">Rp</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-4 gap-2 mt-4">
                  {QUICK_PERCENTAGES.map(pct => (
                    <button 
                      key={pct}
                      onClick={() => setConversionAmount(Math.floor(user.balanceIdr * (pct / 100)))}
                      className="py-2 rounded-xl bg-white border border-slate-100 text-[10px] font-bold text-slate-500 hover:border-gold-coin hover:text-gold-coin hover:bg-gold-coin/5 transition-all"
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-amber-50 rounded-2xl border border-amber-100">
              <div className="flex items-center gap-3">
                <div className="text-amber-600"><TrendingUp size={20} /></div>
                <div>
                  <p className="text-[10px] text-amber-700 font-bold uppercase">Estimasi Emas</p>
                  <p className="text-xl font-black text-amber-900">{formatGold(estimatedGold)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-amber-600 font-medium">
                  Harga emas terbaru
                </p>
                <p className="text-[10px] text-amber-600 font-medium">
                  {formatIDR(currentGoldPrice)}/gr
                </p>
              </div>
            </div>

            <button 
              onClick={handleSubmit}
              disabled={conversionAmount < 10000 || isSubmitting}
              className="w-full py-5 rounded-2xl gold-gradient text-white font-black text-lg hover:shadow-2xl hover:shadow-gold-coin/40 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none flex items-center justify-center gap-3"
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Konversi Sekarang <ArrowRight size={20} /></>
              )}
            </button>
          </div>
        </section>

        {/* Info Area */}
        <section className="space-y-6">
          <div className="glass-card rounded-3xl p-8 border border-slate-100 space-y-6">
            <h4 className="font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck size={20} className="text-indigo-500" />
              Keamanan & Verifikasi
            </h4>
            <div className="space-y-4">
              {[
                { title: 'Mitra Resmi Pegadaian', desc: 'Kami bekerja sama langsung dengan PT Pegadaian untuk menjamin keamanan tabungan emas Anda.', icon: CreditCard },
                { title: 'Audit Real-Time', desc: 'Setiap gram yang Anda konversi langsung dicatat dalam sistem buku emas digital yang ter-audit.', icon: Info },
                { title: 'Tarik Fisik', desc: 'Emas yang telah terkumpul hingga 1 gram dapat dicetak dalam bentuk fisik di gerai Pegadaian terdekat.', icon: Award },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-800">{item.title}</h5>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="eco-gradient text-white rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/20 rounded-full blur-2xl" />
            <h4 className="text-lg font-bold mb-2">Tau Gak Sih?</h4>
            <p className="text-xs text-white/90 leading-relaxed">
              Dengan mengonversi hasil bank sampah ke emas, Anda tidak hanya menyelamatkan bumi dari plastik, tapi juga melindungi nilai uang Anda dari inflasi jangka panjang. Investasi hijau yang cerdas!
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
