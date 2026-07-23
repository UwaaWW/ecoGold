import React, { useState, useEffect } from 'react';
import { 
  Recycle, 
  Coins, 
  History, 
  LayoutDashboard, 
  User, 
  LogOut, 
  Menu, 
  X,
  Bell,
  Award,
  BookOpen,
  Truck,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth } from '../lib/firebase';
import { UserProfile } from '../types';
import { cn, formatIDR } from '../lib/utils';

interface ShellProps {
  children: React.ReactNode;
  user: UserProfile | null;
  activePath: string;
  onNavigate: (path: string) => void;
}

export default function AppShell({ children, user, activePath, onNavigate }: ShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: 'dashboard' },
    { icon: Recycle, label: 'Setor Sampah', path: 'setor' },
    { icon: Coins, label: 'Tukar ke Emas', path: 'tukar' },
    { icon: History, label: 'Riwayat', path: 'history' },
    { icon: Truck, label: 'Jadwal Pickup', path: 'pickup' },
    { icon: BookOpen, label: 'Edukasi Hijau', path: 'edukasi' },
  ];

  if (user?.role === 'admin' && auth.currentUser?.email === 'rahesesamudrazidan@gmail.com') {
    menuItems.push({ icon: ShieldAlert, label: 'Admin Portal', path: 'admin' });
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 w-64 glass-card-dark border-r border-slate-800 text-slate-300 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:block",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 eco-gradient rounded-xl flex items-center justify-center text-white shadow-lg">
              <Recycle size={24} />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">EcoGold</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400">
            <X />
          </button>
        </div>

        <div className="px-4 mb-8">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-eco-green font-bold text-lg">
                {user?.name?.[0] || 'U'}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-white truncate">{user?.name || 'Guest'}</p>
                <p className="text-xs text-slate-400 capitalize">{user?.role || 'Nasabah'}</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-700/50 pt-2">
              <span>Saldo IDR</span>
              <span className="text-gold-coin font-medium">{formatIDR(user?.balanceIdr || 0)}</span>
            </div>
          </div>
        </div>

        <nav className="px-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                onNavigate(item.path);
                setIsSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group relative",
                activePath === item.path 
                  ? "bg-eco-green text-white shadow-lg shadow-eco-green/20" 
                  : "hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon size={20} className={activePath === item.path ? "text-white" : "text-slate-400 group-hover:text-eco-green"} />
              {item.label}
              {activePath === item.path && (
                <motion.div 
                  layoutId="active-nav"
                  className="absolute right-2 w-1.5 h-1.5 rounded-full bg-white"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-8 left-4 right-4">
          <button 
            onClick={() => auth.signOut()}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
          >
            <LogOut size={20} />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto overflow-x-hidden">
        {/* Header */}
        <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-30 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
            >
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-xl font-bold text-slate-900 capitalize">{activePath}</h1>
              <p className="text-xs text-slate-500">EcoGold &rsaquo; {activePath}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full text-xs font-medium text-slate-600">
              <div className="w-2 h-2 rounded-full bg-eco-green animate-pulse" />
              Emas: <span className="text-slate-900">Rp 1.150.000/gr</span>
            </div>
            
            <button className="p-2 text-slate-400 hover:text-slate-600 relative">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>

            <div className="w-8 h-8 rounded-full bg-slate-200" />
          </div>
        </header>

        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
