import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  query, 
  where, 
  orderBy, 
  getDocs, 
  onSnapshot, 
  serverTimestamp, 
  addDoc,
  runTransaction
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { UserProfile, Transaction, GlobalConfig, ImpactStats, TransactionStatus } from '../types';
import { handleFirestoreError, OperationType } from '../lib/firestoreUtils';

export const DEFAULT_WASTE_PRICES = {
  plastik_pet: 3500,
  plastik_hdpe: 4000,
  plastik_campur: 2000,
  kertas_hvs: 2500,
  kertas_karton: 1500,
  kertas_dupleks: 1000,
  logam_besi: 4500,
  logam_aluminium: 12000,
  logam_tembaga: 70000,
  elektronik_hp: 15000,
  elektronik_laptop: 50000,
  minyak_jelantah: 5000
};

export const DEFAULT_GOLD_PRICE = 1150000;

const GOLD_API_URLS = [
  'https://api.metals.live/v1/spot?currency=usd',
  'https://api.coincap.io/v2/rates/xau'
];

async function fetchLiveGoldPrice(): Promise<number | null> {
  try {
    const [goldResponse, fxResponse] = await Promise.all([
      fetch(GOLD_API_URLS[0]),
      fetch('https://api.frankfurter.app/latest?from=USD&to=IDR')
    ]);

    let goldUsdPerOunce = 0;
    let idrPerUsd = 16000;

    if (goldResponse.ok) {
      const goldData = await goldResponse.json();
      goldUsdPerOunce = Number(
        goldData?.metal?.price_usd ??
        goldData?.metal?.priceUsd ??
        goldData?.priceUsd ??
        goldData?.data?.priceUsd ??
        goldData?.data?.price_usd ??
        0
      );
    }

    if (fxResponse.ok) {
      const fxData = await fxResponse.json();
      idrPerUsd = Number(fxData?.rates?.IDR || 16000);
    }

    if (goldUsdPerOunce > 0) {
      const goldUsdPerGram = goldUsdPerOunce / 31.1035;
      return Math.round(goldUsdPerGram * idrPerUsd);
    }
  } catch {
    // fallback to static config if external API fails
  }

  return null;
}

export const dataService = {
  async getUserProfile(uid: string): Promise<UserProfile | null> {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      return userDoc.exists() ? (userDoc.data() as UserProfile) : null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${uid}`);
      return null;
    }
  },

  async createUserProfile(uid: string, name: string, email: string): Promise<void> {
    const isAdmin = email === 'rahesesamudrazidan@gmail.com' || email.includes('admin');
    const newUser: UserProfile = {
      uid,
      name,
      email,
      role: isAdmin ? 'admin' : 'nasabah',
      balanceIdr: 0,
      goldGrams: 0,
      totalWasteKg: 0,
      impact: {
        co2Saved: 0,
        treesSaved: 0,
        waterSaved: 0,
        energySaved: 0
      },
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    try {
      await setDoc(doc(db, 'users', uid), newUser);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${uid}`);
    }
  },

  async getGlobalConfig(): Promise<GlobalConfig> {
    try {
      const configDoc = await getDoc(doc(db, 'config', 'prices'));
      const liveGoldPrice = await fetchLiveGoldPrice();
      const fallbackPrice = configDoc.exists()
        ? (configDoc.data() as GlobalConfig).goldPricePerGram || DEFAULT_GOLD_PRICE
        : DEFAULT_GOLD_PRICE;

      const nextConfig = {
        ...(configDoc.exists() ? (configDoc.data() as GlobalConfig) : {
          goldPricePerGram: DEFAULT_GOLD_PRICE,
          wastePrices: DEFAULT_WASTE_PRICES,
          updatedAt: new Date()
        }),
        goldPricePerGram: liveGoldPrice ?? fallbackPrice,
        updatedAt: new Date()
      };

      return nextConfig;
    } catch (error) {
      console.error("Error fetching config", error);
      return {
        goldPricePerGram: DEFAULT_GOLD_PRICE,
        wastePrices: DEFAULT_WASTE_PRICES,
        updatedAt: new Date()
      };
    }
  },

  async submitWasteDeposit(userId: string, items: any[], notes?: string): Promise<void> {
    try {
      await runTransaction(db, async (transaction) => {
        const userRef = doc(db, 'users', userId);
        const userDoc = await transaction.get(userRef);
        
        if (!userDoc.exists()) throw new Error("User not found");
        
        const userData = userDoc.data() as UserProfile;
        const totalIdr = items.reduce((sum, item) => sum + item.idrAmount, 0);
        const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
        
        // Calculate impact (Realistic estimates)
        const co2PerKg = 2.5; // kg
        const waterPerKg = items.reduce((sum, item) => {
          if (item.type === 'plastik') return sum + (item.weight * 2);
          if (item.type === 'kertas') return sum + (item.weight * 15);
          if (item.type === 'logam') return sum + (item.weight * 50);
          return sum + (item.weight * 5);
        }, 0);
        const energyPerKg = items.reduce((sum, item) => {
          if (item.type === 'plastik') return sum + (item.weight * 5);
          if (item.type === 'kertas') return sum + (item.weight * 4);
          if (item.type === 'logam') return sum + (item.weight * 14);
          return sum + (item.weight * 8);
        }, 0);

        const newCo2 = userData.impact.co2Saved + (totalWeight * co2PerKg);
        const newWater = userData.impact.waterSaved + waterPerKg;
        const newEnergy = userData.impact.energySaved + energyPerKg;
        const newTrees = Math.floor(newCo2 / 20); 
        
        const transactionData: Transaction = {
          userId,
          type: 'setor',
          status: 'completed', 
          wasteItems: items,
          idrAmount: totalIdr,
          createdAt: serverTimestamp(),
          notes: notes || ""
        };

        const txRef = doc(collection(db, `users/${userId}/transactions`));
        transaction.set(txRef, transactionData);
        
        transaction.update(userRef, {
          balanceIdr: userData.balanceIdr + totalIdr,
          totalWasteKg: userData.totalWasteKg + totalWeight,
          'impact.co2Saved': newCo2,
          'impact.treesSaved': newTrees,
          'impact.waterSaved': newWater,
          'impact.energySaved': newEnergy,
          updatedAt: serverTimestamp()
        });
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${userId}/transactions`);
    }
  },

  async convertToGold(userId: string, idrAmount: number, goldPrice: number): Promise<void> {
    try {
      await runTransaction(db, async (transaction) => {
        const userRef = doc(db, 'users', userId);
        const userDoc = await transaction.get(userRef);
        
        if (!userDoc.exists()) throw new Error("User not found");
        
        const userData = userDoc.data() as UserProfile;
        if (userData.balanceIdr < idrAmount) throw new Error("Saldo tidak cukup");
        
        const goldGrams = idrAmount / goldPrice;
        
        const transactionData: Transaction = {
          userId,
          type: 'tukar',
          status: 'completed',
          idrAmount: idrAmount,
          goldGrams: goldGrams,
          goldPriceAtTime: goldPrice,
          createdAt: serverTimestamp(),
          notes: `Konversi ke emas @ Rp ${goldPrice.toLocaleString()}/gr`
        };

        const txRef = doc(collection(db, `users/${userId}/transactions`));
        transaction.set(txRef, transactionData);
        
        transaction.update(userRef, {
          balanceIdr: userData.balanceIdr - idrAmount,
          goldGrams: userData.goldGrams + goldGrams,
          updatedAt: serverTimestamp()
        });
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${userId}/transactions`);
    }
  },

  subscribeToTransactions(userId: string, callback: (txs: Transaction[]) => void) {
    const q = query(
      collection(db, `users/${userId}/transactions`),
      orderBy('createdAt', 'desc')
    );
    return onSnapshot(q, (snapshot) => {
      const txs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction));
      callback(txs);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `users/${userId}/transactions`);
    });
  },

  async getAllUsers(): Promise<UserProfile[]> {
    try {
      const snapshot = await getDocs(query(collection(db, 'users'), orderBy('createdAt', 'desc')));
      return snapshot.docs.map(doc => doc.data() as UserProfile);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'users');
      return [];
    }
  },

  async updateProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
    try {
      await updateDoc(doc(db, 'users', uid), {
        ...data,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
    }
  },

   async requestPickup(userId: string, userName: string, address: string, date: string, time: string): Promise<void> {
    try {
      const pickupId = doc(collection(db, 'pickups')).id;
      const pickupData: Transaction = {
        userId,
        userName,
        type: 'pickup',
        status: 'pending',
        address,
        scheduledDate: date,
        scheduledTime: time,
        createdAt: serverTimestamp(),
        idrAmount: 0 
      };

      // Add to global pickups for admin and user's transactions using SAME ID
      await setDoc(doc(db, 'pickups', pickupId), pickupData);
      await setDoc(doc(db, `users/${userId}/transactions`, pickupId), pickupData);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'pickups');
    }
  },

  async getAllPickups(): Promise<Transaction[]> {
    try {
      const q = query(collection(db, 'pickups'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'pickups');
      return [];
    }
  },

  async updatePickupStatus(pickupId: string, userId: string, status: TransactionStatus): Promise<void> {
    try {
      const updateData = { status, updatedAt: serverTimestamp() };
      await Promise.all([
        updateDoc(doc(db, 'pickups', pickupId), updateData),
        updateDoc(doc(db, `users/${userId}/transactions`, pickupId), updateData)
      ]);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `pickups/${pickupId}`);
    }
  },

  async updateGlobalConfig(config: Partial<GlobalConfig>): Promise<void> {
    try {
      await setDoc(doc(db, 'config', 'prices'), {
        ...config,
        updatedAt: serverTimestamp()
      }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'config/prices');
    }
  }
};
