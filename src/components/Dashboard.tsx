import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Trash2, 
  Leaf, 
  Droplets, 
  Zap, 
  Award,
  ChevronRight,
  ArrowUpRight,
  Coins,
  History,
  Truck,
  Phone,
  Sparkles
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { UserProfile, Transaction, GlobalConfig } from '../types';
import { formatIDR, formatWeight, formatGold, cn } from '../lib/utils';

interface DashboardProps {
  user: UserProfile;
  transactions: Transaction[];
  config: GlobalConfig;
  onNavigate: (path: string) => void;
}

export default function Dashboard({ user, transactions, config, onNavigate }: DashboardProps) {
  const currentGoldPrice = Number(config?.goldPricePerGram || 1200000);
  const chartData = [
    { name: 'Jan', value: 40 },
    { name: 'Feb', value: 30 },
    { name: 'Mar', value: 60 },
    { name: 'Apr', value: 45 },
    { name: 'May', value: user.totalWasteKg },
  ];

  const compositionData = [
    { name: 'Plastik', value: 400, color: '#2ecc71' },
    { name: 'Kertas', value: 300, color: '#3498db' },
    { name: 'Logam', value: 150, color: '#f1c40f' },
    { name: 'Elektronik', value: 100, color: '#e74c3c' },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Hero Header */}
      <section className="relative overflow-hidden eco-gradient rounded-3xl p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-white/80 font-medium"
            >
              Selamat Siang,
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-extrabold"
            >
              Sahabat Lingkungan {user.name}! 🌿
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/80 max-w-md"
            >
              Sampahmu adalah hartamu. Terus jaga bumi dan kumpulkan tabungan emasmu di EcoGold.
            </motion.p>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="glass-card-dark bg-white/10 backdrop-blur-md rounded-2xl p-4 min-w-[140px] border-white/20">
              <p className="text-white/60 text-xs mb-1">Total Sampah</p>
              <p className="text-2xl font-bold">{formatWeight(user.totalWasteKg)}</p>
            </div>
            <div className="glass-card-dark bg-white/10 backdrop-blur-md rounded-2xl p-4 min-w-[140px] border-white/20">
              <p className="text-white/60 text-xs mb-1">Saldo Emas</p>
              <p className="text-2xl font-bold">{formatGold(user.goldGrams)}</p>
            </div>
            <div className="glass-card-dark bg-white/10 backdrop-blur-md rounded-2xl p-4 min-w-[170px] border-white/20">
              <p className="text-white/60 text-xs mb-1">Harga Emas Hari Ini</p>
              <p className="text-xl font-bold">{formatIDR(currentGoldPrice)}/gr</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'CO2 Berkurang', value: user.impact.co2Saved.toFixed(1) + ' kg', icon: Leaf, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Pohon Setara', value: user.impact.treesSaved, icon: Award, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Air Terhemat', value: user.impact.waterSaved + ' L', icon: Droplets, color: 'text-indigo-500', bg: 'bg-indigo-50' },
          { label: 'Listrik Hemat', value: user.impact.energySaved + ' kWh', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
        ].map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-2xl p-6 flex items-center gap-4 border border-slate-100"
          >
            <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-xl flex items-center justify-center`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
              <p className="text-xl font-bold text-slate-800">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Chart */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp size={18} className="text-eco-green" />
              Statistik Setoranmu (kg)
            </h3>
            <select className="text-xs bg-slate-100 border-none rounded-lg focus:ring-0">
              <option>6 Bulan Terakhir</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={32}>
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={index === chartData.length - 1 ? '#2ecc71' : '#cbd5e1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Composition Chart */}
        <div className="glass-card rounded-3xl p-6 border border-slate-100">
          <h3 className="font-bold text-slate-900 mb-6">Komposisi Sampah</h3>
          <div className="h-48 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={compositionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {compositionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-2xl font-black text-slate-800">{user.totalWasteKg}</p>
                <p className="text-[10px] text-slate-400 font-medium">TOTAL KG</p>
              </div>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            {compositionData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}} />
                  <span className="text-xs text-slate-600">{item.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-800">25%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8">
        {/* Pending Pickups (New Section) */}
        {transactions.filter(t => t.type === 'pickup' && t.status === 'pending').length > 0 && (
          <div className="lg:col-span-2 glass-card rounded-3xl p-6 bg-blue-50 border-blue-100">
            <h3 className="font-bold text-blue-900 mb-4 flex items-center gap-2">
              <Truck size={20} /> Jadwal Penjemputan Terdekat
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {transactions.filter(t => t.type === 'pickup' && t.status === 'pending').map(p => (
                <div key={p.id} className="bg-white/80 backdrop-blur shadow-sm rounded-2xl p-4 border border-blue-100">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-slate-800 text-sm">{p.scheduledDate}</p>
                    <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">Pending</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-1">{p.scheduledTime}</p>
                  <p className="text-[10px] text-slate-400 truncate">{p.address}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 px-1">⚡ Aksi Cepat</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={() => onNavigate('setor')}
              className="group p-6 rounded-3xl eco-gradient text-white shadow-lg text-left transition-all hover:-translate-y-1 hover:shadow-eco-green/30"
            >
              <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <Trash2 size={24} />
              </div>
              <p className="font-bold">Setor Sampah</p>
              <p className="text-xs text-white/80">Lestarikan bumi sekarang</p>
            </button>

            <button 
              onClick={() => onNavigate('tukar')}
              className="group p-6 rounded-3xl bg-slate-900 text-white shadow-lg text-left transition-all hover:-translate-y-1 hover:shadow-slate-900/30"
            >
              <div className="bg-white/10 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <Coins size={24} className="text-gold-coin" />
              </div>
              <p className="font-bold">Tukar Emas</p>
              <p className="text-xs text-white/60">Investasi masa depanmu</p>
            </button>
            <a 
              href="tel:0853392177296"
              className="group p-6 rounded-3xl bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-lg text-left transition-all hover:-translate-y-1 hover:shadow-rose-500/30"
            >
              <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <Phone size={24} />
              </div>
              <p className="font-bold">Hotline EcoGold</p>
              <p className="text-xs text-white/80">0853392177296</p>
            </a>
            <button 
              onClick={() => onNavigate('pickup')}
              className="group p-6 rounded-3xl bg-blue-600 text-white shadow-lg text-left transition-all hover:-translate-y-1 hover:shadow-blue-600/30"
            >
              <div className="bg-white/10 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <Truck size={24} />
              </div>
              <p className="font-bold text-sm">Jadwal Pickup</p>
              <p className="text-[10px] text-white/60">Kami jemput kodenya</p>
            </button>

            <button 
              onClick={() => onNavigate('edukasi')}
              className="group p-6 rounded-3xl bg-indigo-600 text-white shadow-lg text-left transition-all hover:-translate-y-1 hover:shadow-indigo-600/30"
            >
              <div className="bg-white/10 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <Sparkles size={24} />
              </div>
              <p className="font-bold text-sm">Edukasi Hijau</p>
              <p className="text-[10px] text-white/60">Tips pilah sampah</p>
            </button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="glass-card rounded-3xl p-6 border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900">🕐 Aktivitas Terkini</h3>
            <button 
              onClick={() => onNavigate('history')}
              className="text-xs text-eco-green font-bold flex items-center gap-1 group"
            >
              Lihat Semua
              <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
          <div className="space-y-4">
            {transactions.slice(0, 3).length > 0 ? (
              transactions.slice(0, 3).map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      tx.type === 'setor' ? "bg-emerald-100 text-emerald-600" : 
                      tx.type === 'tukar' ? "bg-amber-100 text-amber-600" : "bg-blue-100 text-blue-600"
                    )}>
                      {tx.type === 'setor' ? <Trash2 size={18} /> : 
                       tx.type === 'tukar' ? <Coins size={18} /> : <Truck size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        {tx.type === 'setor' ? 'Setoran Sampah' : 
                         tx.type === 'tukar' ? 'Konversi Emas' : 'Jadwal Pickup'}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {tx.createdAt?.toDate?.()?.toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'}) || 'Baru saja'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "text-sm font-bold",
                      tx.type === 'setor' ? "text-emerald-600" : 
                      tx.type === 'pickup' ? "text-blue-600" : "text-slate-800"
                    )}>
                      {tx.type === 'setor' ? `+${formatIDR(tx.idrAmount)}` : 
                       tx.type === 'pickup' ? 'Terjadwal' : `-${formatIDR(tx.idrAmount)}`}
                    </p>
                    <p className="text-[10px] text-slate-400 capitalize">{tx.status}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <History className="mx-auto text-slate-300 mb-2" size={32} />
                <p className="text-xs text-slate-400">Belum ada aktivitas</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
