import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileDown, 
  Trash2, 
  Coins, 
  Filter, 
  Search,
  ChevronDown,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowUpRight,
  Truck
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Transaction, UserProfile } from '../types';
import { formatIDR, formatGold, cn } from '../lib/utils';

interface HistoryProps {
  user: UserProfile;
  transactions: Transaction[];
}

export default function History({ user, transactions }: HistoryProps) {
  const [filterType, setFilterType] = useState<'all' | 'setor' | 'tukar' | 'pickup'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = transactions.filter(tx => {
    const matchesType = filterType === 'all' || tx.type === filterType;
    const matchesSearch = 
      tx.notes?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      tx.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.address?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  const exportPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(22);
    doc.setTextColor(46, 204, 113); // Eco Green
    doc.text('EcoGold - Laporan Transaksi', 14, 22);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Nasabah: ${user.name}`, 14, 32);
    doc.text(`Email: ${user.email}`, 14, 37);
    doc.text(`Tanggal Cetak: ${new Date().toLocaleString('id-ID')}`, 14, 42);
    
    // Stats Summary
    doc.setDrawColor(240);
    doc.line(14, 48, 196, 48);
    
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text('Ringkasan Portofolio:', 14, 58);
    doc.setFontSize(10);
    doc.text(`Total Sampah: ${user.totalWasteKg}kg`, 14, 65);
    doc.text(`Saldo Emas: ${formatGold(user.goldGrams)}`, 80, 65);
    doc.text(`Saldo IDR: ${formatIDR(user.balanceIdr)}`, 140, 65);

    // Table
    const tableData = filteredTransactions.map(tx => [
      tx.createdAt?.toDate?.()?.toLocaleDateString('id-ID') || '-',
      tx.type === 'setor' ? 'Setoran Sampah' : tx.type === 'tukar' ? 'Konversi Emas' : 'Penjemputan',
      tx.type === 'pickup' ? '-' : (tx.type === 'setor' ? `+${formatIDR(tx.idrAmount)}` : `-${formatIDR(tx.idrAmount)}`),
      tx.goldGrams ? formatGold(tx.goldGrams) : '-',
      tx.status.toUpperCase()
    ]);

    autoTable(doc, {
      startY: 75,
      head: [['Tanggal', 'Tipe', 'Jumlah (IDR)', 'Emas (gr)', 'Status']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [46, 204, 113], textColor: [255, 255, 255] },
      margin: { top: 10 },
      styles: { fontSize: 9 }
    });

    doc.save(`EcoGold-Report-${user.name}-${new Date().getTime()}.pdf`);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Riwayat Transaksi</h2>
          <p className="text-sm text-slate-500">Kelola dan pantau semua aktivitas keuangan hijau Anda</p>
        </div>
        
        <button 
          onClick={exportPDF}
          className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-slate-700 font-bold hover:bg-slate-50 transition-all shadow-sm"
        >
          <FileDown size={18} />
          Ekspor PDF
        </button>
      </div>

      {/* Filters Bar */}
      <div className="glass-card rounded-3xl p-4 border border-slate-100 flex flex-col sm:flex-row gap-4 items-center">
        <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-xl w-full sm:w-auto">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'setor', label: 'Setoran' },
            { id: 'tukar', label: 'Konversi' },
            { id: 'pickup', label: 'Pickup' }
          ].map(opt => (
            <button
              key={opt.id}
              onClick={() => setFilterType(opt.id as any)}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                filterType === opt.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="relative flex-1 w-full">
          <input 
            type="text" 
            placeholder="Cari transaksi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 focus:ring-2 focus:ring-emerald-500/20 transition-all"
          />
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300">
            <Search size={16} />
          </div>
        </div>

        <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:text-slate-600 transition-colors">
          <Calendar size={20} />
        </button>
      </div>

      {/* Transactions List */}
      <div className="space-y-4">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((tx, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={tx.id}
              className="glass-card rounded-3xl p-6 border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-lg hover:shadow-slate-200/50 transition-all group"
            >
              <div className="flex items-center gap-5">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                  tx.type === 'setor' ? "bg-emerald-50 text-emerald-500" : 
                  tx.type === 'tukar' ? "bg-amber-50 text-amber-500" : "bg-blue-50 text-blue-500"
                )}>
                  {tx.type === 'setor' ? <Trash2 size={24} /> : 
                   tx.type === 'tukar' ? <Coins size={24} /> : <Truck size={24} />}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-black text-slate-900">
                      {tx.type === 'setor' ? 'Setoran Sampah' : 
                       tx.type === 'tukar' ? 'Konversi Emas' : 'Jadwal Penjemputan'}
                    </p>
                    <span className={cn(
                      "text-[10px] px-2 py-0.5 rounded-full font-bold",
                      tx.status === 'completed' ? "bg-emerald-100 text-emerald-700" : 
                      tx.status === 'pending' ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                    )}>
                      {tx.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 flex items-center gap-4">
                    <span className="flex items-center gap-1"><Clock size={12} /> {tx.createdAt?.toDate?.()?.toLocaleString('id-ID', {day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'}) || 'Baru saja'}</span>
                    {tx.type === 'setor' && <span className="flex items-center gap-1 font-medium text-emerald-600"><CheckCircle2 size={12} /> Terverifikasi</span>}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between md:text-right gap-8 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
                <div className="hidden lg:block text-slate-600">
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Detail</p>
                  {tx.type === 'pickup' ? (
                    <div className="text-xs space-y-0.5">
                       <p className="font-bold flex items-center gap-1"><Calendar size={12}/> {tx.scheduledDate}</p>
                       <p className="flex items-center gap-1"><Clock size={12}/> {tx.scheduledTime}</p>
                    </div>
                  ) : (
                    <p className="text-xs max-w-[200px] truncate">{tx.notes || (tx.type === 'setor' ? `${tx.wasteItems?.length} kategori sampah` : 'Konversi tabungan emas')}</p>
                  )}
                </div>
                
                <div>
                  {tx.type !== 'pickup' && (
                    <p className={cn(
                      "text-lg font-black",
                      tx.type === 'setor' ? "text-emerald-600" : "text-slate-900"
                    )}>
                      {tx.type === 'setor' ? "+" : "-"}{formatIDR(tx.idrAmount)}
                    </p>
                  )}
                  {tx.goldGrams && (
                    <p className="text-xs font-bold text-amber-600">
                      +{formatGold(tx.goldGrams)}
                    </p>
                  )}
                  {tx.type === 'pickup' && (
                    <p className="text-sm font-bold text-blue-600">Terjadwal</p>
                  )}
                </div>

                <div className="opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                   <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                     <ArrowUpRight size={16} />
                   </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-24 glass-card rounded-3xl border border-slate-100">
             <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mb-6 font-black text-4xl">?</div>
             <h3 className="text-lg font-bold text-slate-800">Tidak ada riwayat ditemukan</h3>
             <p className="text-sm text-slate-400">Mulailah menyetor sampah untuk mengisi riwayat transaksi Anda.</p>
          </div>
        )}
      </div>
    </div>
  );
}
