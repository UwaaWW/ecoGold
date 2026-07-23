import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Truck, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { dataService } from '../services/dataService';
import { auth } from '../lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

export default function Pickup() {
  const [user] = useAuthState(auth);
  const [scheduled, setScheduled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState('Jl. Green World No. 42, Jakarta Selatan');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00 - 11:00');

  const handleRequestPickup = async () => {
    if (!user || !date) {
      alert("Pilih tanggal penjemputan");
      return;
    }

    setLoading(true);
    try {
      await dataService.requestPickup(
        user.uid,
        user.displayName || 'Nasabah',
        address,
        date,
        time
      );
      setScheduled(true);
    } catch (error) {
      console.error(error);
      alert("Gagal menjadwalkan pickup.");
    } finally {
      setLoading(false);
    }
  };

  if (scheduled) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-2"
        >
          <Truck size={48} />
        </motion.div>
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">Pickup Dijadwalkan!</h2>
          <p className="text-slate-500 max-w-sm mt-2">
            Kurir EcoGold akan datang ke lokasi Anda pada waktu yang ditentukan. Siapkan sampah Anda!
          </p>
        </div>
        <button 
          onClick={() => setScheduled(false)}
          className="px-8 py-3 bg-blue-500 text-white font-bold rounded-2xl hover:bg-blue-600 transition-all text-sm shadow-lg shadow-blue-500/20"
        >
          Kembali
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Jemput Sampah</h2>
        <p className="text-slate-500">Malas keluar? Biar kami yang jemput sampahmu ke rumah.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="glass-card rounded-3xl p-8 border border-slate-100 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-blue-600">
                <MapPin size={24} />
                <h3 className="font-bold text-lg text-slate-900">Alamat Penjemputan</h3>
              </div>
              <textarea 
                className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                placeholder="Masukkan alamat lengkap detail penjemputan..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-2">Tanggal</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="date" 
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-2">Waktu</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <select 
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm appearance-none"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  >
                    <option>09:00 - 11:00</option>
                    <option>13:00 - 15:00</option>
                    <option>16:00 - 18:00</option>
                  </select>
                </div>
              </div>
            </div>

            <button 
              onClick={handleRequestPickup}
              disabled={loading || !date}
              className="w-full py-5 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>Konfirmasi Jadwal <ChevronRight size={20} /></>}
            </button>

          </section>
        </div>

        <div className="space-y-6">
          <div className="bg-amber-50 border border-amber-100 rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-amber-700">
              <AlertCircle size={20} />
              <h4 className="font-bold text-sm">Ketentuan Pickup</h4>
            </div>
            <ul className="space-y-3">
              {[
                'Minimal berat 5kg',
                'Biaya transportasi Rp 5.000',
                'Sampah sudah dipilah',
                'Area Jakarta Only'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-xs text-amber-800/80">
                  <CheckCircle2 size={14} className="text-amber-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-blue-500/20 rounded-full blur-2xl" />
            <h4 className="font-bold mb-2">Poin Ekstra!</h4>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Dapatkan 50 poin tambahan setiap kali menjadwalkan penjemputan. Hemat waktu, hemat energi!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
