import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Trash2, 
  Search, 
  Trash, 
  ArrowRight, 
  CheckCircle2, 
  Info,
  Scale,
  Leaf
} from 'lucide-react';
import { UserProfile, GlobalConfig, WasteItem } from '../types';
import { dataService } from '../services/dataService';
import { formatIDR, cn } from '../lib/utils';

interface WasteDepositProps {
  user: UserProfile;
  config: GlobalConfig;
  onSuccess: () => void;
  onNavigate: (path: string) => void;
}

const CATEGORIES = [
  { id: 'plastik_pet', name: 'Plastik PET', icon: '🥤', description: 'Botol bening, gelas plastik' },
  { id: 'plastik_hdpe', name: 'Plastik HDPE', icon: '🧴', description: 'Botol susu, deterjen' },
  { id: 'plastik_campur', name: 'Plastik Campur', icon: '🛍️', description: 'Kresek, bungkus sachet' },
  { id: 'kertas_hvs', name: 'Kertas HVS', icon: '📝', description: 'Kertas kantor, buku' },
  { id: 'kertas_karton', name: 'Kardus', icon: '📦', description: 'Kardus coklat, box' },
  { id: 'logam_besi', name: 'Besi & Kaleng', icon: '🥫', description: 'Kaleng susu, besi tua' },
  { id: 'logam_aluminium', name: 'Aluminium', icon: '🥤', description: 'Kaleng minuman, panci' },
  { id: 'elektronik_hp', name: 'E-Waste HP', icon: '📱', description: 'HP bekas, komponen' },
  { id: 'minyak_jelantah', name: 'Minyak Jelantah', icon: '🛢️', description: 'Minyak goreng bekas' },
];

export default function WasteDeposit({ user, config, onSuccess, onNavigate }: WasteDepositProps) {
  const [selectedItems, setSelectedItems] = useState<WasteItem[]>([]);
  const [currentWeight, setCurrentWeight] = useState<number>(0);
  const [currentCategory, setCurrentCategory] = useState<string>('plastik_pet');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const addItem = () => {
    if (currentWeight <= 0) return;
    
    const price = config.wastePrices[currentCategory] || 0;
    const newItem: WasteItem = {
      type: currentCategory,
      weight: currentWeight,
      idrAmount: currentWeight * price
    };
    
    setSelectedItems([...selectedItems, newItem]);
    setCurrentWeight(0);
  };

  const removeItem = (index: number) => {
    setSelectedItems(selectedItems.filter((_, i) => i !== index));
  };

  const totalWeight = selectedItems.reduce((sum, item) => sum + item.weight, 0);
  const totalAmount = selectedItems.reduce((sum, item) => sum + item.idrAmount, 0);

  const handleSubmit = async () => {
    if (selectedItems.length === 0) return;
    setIsSubmitting(true);
    try {
      await dataService.submitWasteDeposit(user.uid, selectedItems);
      setShowSuccess(true);
      setTimeout(() => {
        onSuccess();
      }, 2000);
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
          className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-2"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">Setoran Berhasil!</h2>
          <p className="text-slate-500 max-w-sm mt-2">
            Terima kasih telah berkontribusi menjaga bumi. Saldo Anda telah diperbarui sebesar {formatIDR(totalAmount)}.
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
            className="px-8 py-3 bg-emerald-500 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-all text-sm shadow-lg shadow-emerald-500/20"
          >
            Lihat Riwayat
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Selection Area */}
        <div className="lg:col-span-3 space-y-6">
          <section className="glass-card rounded-3xl p-6 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Trash2 className="text-emerald-500" size={20} />
              Pilih Jenis Sampah
            </h3>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCurrentCategory(cat.id)}
                  className={cn(
                    "p-4 rounded-2xl border text-left transition-all",
                    currentCategory === cat.id 
                      ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500/20" 
                      : "border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-300"
                  )}
                >
                  <span className="text-2xl mb-2 block">{cat.icon}</span>
                  <p className="font-bold text-sm text-slate-800">{cat.name}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{formatIDR(config.wastePrices[cat.id] || 0)}/kg</p>
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">
                  Berat Sampah (kg)
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={currentWeight || ''}
                    onChange={(e) => setCurrentWeight(parseFloat(e.target.value) || 0)}
                    placeholder="Contoh: 1.5"
                    className="w-full bg-slate-50 border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-slate-900 font-bold focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-all"
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <Scale size={20} />
                  </div>
                </div>
                <div className="flex justify-between mt-2 px-1">
                  <span className="text-[10px] text-slate-400">Gunakan timbangan akurat</span>
                  <span className="text-[10px] font-bold text-emerald-600">Estimasi: {formatIDR(currentWeight * (config.wastePrices[currentCategory] || 0))}</span>
                </div>
              </div>

              <button 
                onClick={addItem}
                disabled={currentWeight <= 0}
                className="w-full py-4 rounded-2xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-2"
              >
                Tambahkan Item <ArrowRight size={18} />
              </button>
            </div>
          </section>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex gap-3 text-blue-700">
            <Info size={20} className="shrink-0" />
            <div className="text-xs">
              <p className="font-bold mb-1">Panduan Setoran</p>
              <p>Pastikan sampah sudah dibersihkan dan dipilah sesuai kategori untuk mendapatkan nilai maksimal.</p>
            </div>
          </div>
        </div>

        {/* Summary Area */}
        <div className="lg:col-span-2 space-y-6">
          <section className="glass-card rounded-3xl p-6 border border-slate-100 shadow-sm min-h-[400px] flex flex-col">
            <h3 className="font-bold text-lg text-slate-900 mb-6 flex items-center gap-2">
              <Search className="text-slate-400" size={20} />
              Rincian Setoran
            </h3>

            <div className="flex-1 overflow-y-auto space-y-3 mb-6 pr-1">
              {selectedItems.length > 0 ? (
                selectedItems.map((item, index) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={index}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100 group"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-800 capitalize">{item.type}</p>
                      <p className="text-[10px] text-slate-400">{item.weight} kg @ {formatIDR(config.wastePrices[item.type])}/kg</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="text-sm font-bold text-emerald-600">{formatIDR(item.idrAmount)}</p>
                      <button 
                        onClick={() => removeItem(index)}
                        className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <Trash size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-slate-300">
                  <Trash size={48} className="mb-4 opacity-50" />
                  <p className="text-sm">Belum ada item dipilih</p>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-4">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Total Berat:</span>
                  <span className="font-bold text-slate-900">{totalWeight} kg</span>
                </div>
                <div className="flex justify-between items-center bg-emerald-50 px-3 py-3 rounded-xl border border-emerald-100">
                  <span className="text-emerald-700 text-sm font-bold">Total Saldo:</span>
                  <span className="text-xl font-black text-emerald-600">{formatIDR(totalAmount)}</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-500 p-1">
                  <Leaf size={14} />
                  <span className="text-[10px] font-medium">Bantu hemat { (totalWeight * 2.5).toFixed(1) }kg emisi CO2</span>
                </div>
              </div>

              <button 
                onClick={handleSubmit}
                disabled={selectedItems.length === 0 || isSubmitting}
                className="w-full py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-black transition-all hover:shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Konfirmasi Setoran <CheckCircle2 size={18} /></>
                )}
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
