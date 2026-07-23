import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Trash2, 
  TrendingUp, 
  Settings, 
  Search, 
  Save,
  RefreshCw,
  Scale,
  Coins,
  MapPin,
  Truck,
  Clock as ClockIcon,
  Calendar as CalendarIcon
} from 'lucide-react';
import { UserProfile, GlobalConfig, Transaction } from '../types';
import { dataService } from '../services/dataService';
import { formatIDR, formatGold } from '../lib/utils';

export default function AdminDashboard() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [config, setConfig] = useState<GlobalConfig | null>(null);
  const [pickups, setPickups] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'pickups' | 'settings'>('overview');
  const [editPrices, setEditPrices] = useState<any>({});

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [u, c, p] = await Promise.all([
          dataService.getAllUsers(),
          dataService.getGlobalConfig(),
          dataService.getAllPickups()
        ]);
        setUsers(u);
        setConfig(c);
        setEditPrices(c.wastePrices);
        setPickups(p);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalWaste = users.reduce((sum, u) => sum + (u.totalWasteKg || 0), 0);
  const totalBalance = users.reduce((sum, u) => sum + (u.balanceIdr || 0), 0);
  const totalGold = users.reduce((sum, u) => sum + (u.goldGrams || 0), 0);

  const handleUpdatePrices = async () => {
    if (!config) return;
    try {
      await dataService.updateGlobalConfig({ wastePrices: editPrices });
      alert("Harga berhasil diperbarui!");
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin" />
        <p className="text-slate-500 font-bold animate-pulse">Memuat Data Admin...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Admin Portal</h2>
          <p className="text-slate-500">Kelola operasional Bank Sampah EcoGold</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-2xl overflow-x-auto no-scrollbar">
          {[
            { id: 'overview', icon: TrendingUp, label: 'Overview' },
            { id: 'users', icon: Users, label: 'Nasabah' },
            { id: 'pickups', icon: Truck, label: 'Pickups' },
            { id: 'settings', icon: Settings, label: 'Pengaturan' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id 
                  ? "bg-white text-slate-900 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Total Nasabah', value: users.length, icon: Users, color: 'blue' },
              { label: 'Total Sampah', value: `${totalWaste.toFixed(1)} kg`, icon: Trash2, color: 'emerald' },
              { label: 'Total Tabungan Nasabah', value: formatIDR(totalBalance), icon: Save, color: 'amber' },
              { label: 'Total Emas Beredar', value: formatGold(totalGold), icon: Coins, color: 'orange' }
            ].map((stat, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={stat.label}
                className="glass-card rounded-[2rem] p-6 border border-slate-100 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                </div>
                <div className={`p-4 rounded-3xl bg-${stat.color}-50 text-${stat.color}-500 shadow-sm shadow-${stat.color}-500/10`}>
                  <stat.icon size={24} />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 glass-card rounded-[2.5rem] p-8 border border-slate-100 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Nasabah Terbaru</h3>
                <button onClick={() => setActiveTab('users')} className="text-blue-500 text-sm font-bold hover:underline">Lihat Semua</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-50">
                      <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Nasabah</th>
                      <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Status Role</th>
                      <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Saldo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.slice(0, 5).map((u) => (
                      <tr key={u.uid} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center font-bold text-slate-500">
                              {u.name[0]}
                            </div>
                            <div>
                              <p className="font-bold text-slate-800 text-sm">{u.name}</p>
                              <p className="text-[10px] text-slate-400">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                            u.role === 'admin' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <p className="font-bold text-emerald-600 text-sm">{formatIDR(u.balanceIdr)}</p>
                          <p className="text-[10px] text-amber-500">{formatGold(u.goldGrams)} gr Emas</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl" />
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/10 rounded-2xl">
                    <Trash2 size={24} className="text-emerald-400" />
                  </div>
                  <h3 className="font-bold">Info Bank Sampah</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <p className="text-xs text-slate-400">Total Berat Terkumpul</p>
                    <p className="font-bold text-xl">{totalWaste.toFixed(1)} <span className="text-xs text-slate-500">kg</span></p>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full" style={{ width: '65%' }} />
                  </div>
                  <p className="text-[10px] text-slate-500">Target bulan ini: 1000 kg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="glass-card rounded-[2.5rem] p-8 border border-slate-100 space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h3 className="text-xl font-bold">Daftar Nasabah</h3>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Cari nasabah..."
                className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-slate-200"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest pb-6">Profil Nasabah</th>
                  <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center pb-6">Role</th>
                  <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right pb-6">Total Setoran</th>
                  <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right pb-6">Saldo User</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.uid} className="border-b border-slate-50 hover:bg-slate-50/50 transition-all">
                    <td className="py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-[1rem] bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-500 shadow-sm">
                          {u.name[0]}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{u.name}</p>
                          <p className="text-xs text-slate-500">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 text-center">
                      <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tight ${
                        u.role === 'admin' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-5 text-right font-bold text-slate-700">
                      {u.totalWasteKg?.toFixed(1) || 0} kg
                    </td>
                    <td className="py-5 text-right">
                      <p className="font-bold text-emerald-600">{formatIDR(u.balanceIdr)}</p>
                      <p className="text-[10px] text-amber-500 font-medium">{formatGold(u.goldGrams)} gr Emas</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'pickups' && (
        <div className="glass-card rounded-[2.5rem] p-8 border border-slate-100 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">Permintaan Penjemputan</h3>
            <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-xl text-xs font-bold">
              <Truck size={16} /> {pickups.filter(p => p.status === 'pending').length} Menunggu
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pickups.length === 0 ? (
              <div className="col-span-full py-20 text-center text-slate-400 font-medium">
                Belum ada permintaan penjemputan.
              </div>
            ) : (
              pickups.map((p) => (
                <div key={p.id} className="bg-slate-50 rounded-3xl p-6 border border-slate-100 space-y-4 hover:border-blue-200 transition-all group">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                        <Truck size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{p.userName || 'Nasabah'}</p>
                        <p className="text-[10px] text-slate-500">{p.userId.substring(0, 8)}...</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                      p.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                      p.status === 'rejected' ? 'bg-rose-100 text-rose-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {p.status}
                    </span>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-200/50">
                    <div className="flex items-start gap-3 text-slate-600">
                      <MapPin size={16} className="mt-1 shrink-0 text-slate-400" />
                      <p className="text-xs leading-relaxed">{p.address}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2 text-slate-600">
                        <CalendarIcon size={14} className="text-slate-400" />
                        <p className="text-[11px] font-bold">{p.scheduledDate}</p>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <ClockIcon size={14} className="text-slate-400" />
                        <p className="text-[11px] font-bold">{p.scheduledTime}</p>
                      </div>
                    </div>
                  </div>

                  {p.status === 'pending' && (
                    <div className="flex gap-2 pt-2">
                       <button 
                        onClick={async () => {
                          if (p.id) {
                            await dataService.updatePickupStatus(p.id, p.userId, 'completed');
                            setPickups(prev => prev.map(item => item.id === p.id ? {...item, status: 'completed'} : item));
                          }
                        }}
                        className="flex-1 py-3 bg-emerald-500 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 transition-all"
                      >
                        Selesai
                      </button>
                      <button 
                        onClick={async () => {
                          if (p.id) {
                            await dataService.updatePickupStatus(p.id, p.userId, 'rejected');
                            setPickups(prev => prev.map(item => item.id === p.id ? {...item, status: 'rejected'} : item));
                          }
                        }}
                        className="flex-1 py-3 bg-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-300 transition-all"
                      >
                        Tolak
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="glass-card rounded-[2.5rem] p-8 border border-slate-100 space-y-8">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3 text-emerald-600">
                <Scale size={24} />
                <h3 className="font-bold text-xl text-slate-900">Harga Sampah (/kg)</h3>
              </div>
              <button 
                onClick={handleUpdatePrices}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white font-bold rounded-xl text-sm hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
              >
                <Save size={16} /> Simpan
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.keys(editPrices).map((key) => (
                <div key={key} className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">{key.replace('_', ' ')}</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">Rp</span>
                    <input 
                      type="number"
                      value={editPrices[key]}
                      onChange={(e) => setEditPrices({ ...editPrices, [key]: parseInt(e.target.value) || 0})}
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-emerald-200"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="space-y-8">
            <section className="glass-card rounded-[2.5rem] p-8 border border-slate-100 space-y-6">
              <div className="flex items-center gap-3 text-amber-500">
                <RefreshCw size={24} />
                <h3 className="font-bold text-xl text-slate-900">Emas & Global</h3>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Harga Buyback Emas (/gram)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">Rp</span>
                    <input 
                      type="number"
                      defaultValue={config?.goldPricePerGram}
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold"
                    />
                  </div>
                </div>
                <button className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-black transition-all">Update Harga Emas</button>
              </div>
            </section>

            <div className="bg-emerald-50 rounded-[2.5rem] p-8 border border-emerald-100 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-800">Status Sistem</h4>
                <p className="text-xs text-emerald-600 mt-1 font-medium italic">Semua sistem sinkron & online</p>
              </div>
              <div className="w-4 h-4 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
