export type UserRole = 'nasabah' | 'petugas' | 'admin';

export interface ImpactStats {
  co2Saved: number;
  treesSaved: number;
  waterSaved: number;
  energySaved: number;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
  role: UserRole;
  balanceIdr: number;
  goldGrams: number;
  totalWasteKg: number;
  impact: ImpactStats;
  createdAt: any;
  updatedAt: any;
}

export interface WasteItem {
  type: string;
  weight: number;
  idrAmount: number;
}

export type TransactionType = 'setor' | 'tukar' | 'pickup';
export type TransactionStatus = 'pending' | 'completed' | 'rejected';

export interface Transaction {
  id?: string;
  userId: string;
  userName?: string;
  type: TransactionType;
  status: TransactionStatus;
  wasteItems?: WasteItem[];
  idrAmount: number;
  goldGrams?: number;
  goldPriceAtTime?: number;
  address?: string;
  scheduledDate?: string;
  scheduledTime?: string;
  notes?: string;
  createdAt: any;
}

export interface GlobalConfig {
  goldPricePerGram: number;
  wastePrices: {
    [key: string]: number;
  };
  updatedAt: any;
}
