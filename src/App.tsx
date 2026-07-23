import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { onSnapshot, doc } from 'firebase/firestore';
import { auth, db } from './lib/firebase';
import { handleFirestoreError, OperationType } from './lib/firestoreUtils';
import { dataService } from './services/dataService';
import { UserProfile, Transaction, GlobalConfig } from './types';

// Components
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import WasteDeposit from './components/WasteDeposit';
import GoldConversion from './components/GoldConversion';
import History from './components/History';
import Pickup from './components/Pickup';
import Education from './components/Education';
import AdminDashboard from './components/AdminDashboard';
import Auth from './components/Auth';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activePath, setActivePath] = useState('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [config, setConfig] = useState<GlobalConfig | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!user) return;

    // Listen to profile
    const unsubscribeProfile = onSnapshot(doc(db, 'users', user.uid), (snapshot) => {
      if (snapshot.exists()) {
        setProfile(snapshot.data() as UserProfile);
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
      setLoading(false);
    });

    // Listen to transactions
    const unsubscribeTxs = dataService.subscribeToTransactions(user.uid, (txs) => {
      setTransactions(txs);
    });

    // Fetch config
    dataService.getGlobalConfig().then(setConfig);

    return () => {
      unsubscribeProfile();
      unsubscribeTxs();
    };
  }, [user]);

  useEffect(() => {
    if (user && profile) {
      if (user.email === 'rahesesamudrazidan@gmail.com' && profile.role !== 'admin') {
        dataService.updateProfile(user.uid, { role: 'admin' }).catch(console.error);
      } else if (user.email !== 'rahesesamudrazidan@gmail.com' && profile.role === 'admin') {
        dataService.updateProfile(user.uid, { role: 'nasabah' }).catch(console.error);
      }
    }
  }, [user, profile]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
          <p className="text-emerald-500 font-black tracking-widest text-[10px] uppercase">Memuat EcoGold...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    return <Auth />;
  }

  const renderContent = () => {
    if (!config) return null;
    
    switch (activePath) {
      case 'dashboard':
        return <Dashboard user={profile} transactions={transactions} config={config} onNavigate={setActivePath} />;
      case 'setor':
        return <WasteDeposit user={profile} config={config} onSuccess={() => setActivePath('dashboard')} onNavigate={setActivePath} />;
      case 'tukar':
        return <GoldConversion user={profile} config={config} onSuccess={() => setActivePath('dashboard')} onNavigate={setActivePath} />;
      case 'history':
        return <History user={profile} transactions={transactions} />;
      case 'pickup':
        return <Pickup />;
      case 'edukasi':
        return <Education />;
      case 'admin':
        return user.email === 'rahesesamudrazidan@gmail.com' ? <AdminDashboard /> : <Dashboard user={profile} transactions={transactions} config={config} onNavigate={setActivePath} />;
      default:
        return <Dashboard user={profile} transactions={transactions} config={config} onNavigate={setActivePath} />;
    }
  };

  return (
    <AppShell 
      user={profile} 
      activePath={activePath} 
      onNavigate={setActivePath}
    >
      {renderContent()}
    </AppShell>
  );
}
