import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { clearPurchases, loadPurchases, savePurchases } from '../services/storage';

interface SubscriptionContextValue {
  purchasedMonths: string[];
  isMonthUnlocked: (monthId: string) => boolean;
  buyMonth: (monthId: string) => Promise<void>;
  resetData: () => Promise<void>;
  isLoading: boolean;
}

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [purchasedMonths, setPurchasedMonths] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPurchases().then((ids) => {
      setPurchasedMonths(ids);
      setIsLoading(false);
    });
  }, []);

  const isMonthUnlocked = useCallback(
    (monthId: string) => purchasedMonths.includes(monthId),
    [purchasedMonths]
  );

  const buyMonth = useCallback(
    async (monthId: string) => {
      if (purchasedMonths.includes(monthId)) return;
      const updated = [...purchasedMonths, monthId];
      setPurchasedMonths(updated);
      await savePurchases(updated);
    },
    [purchasedMonths]
  );

  const resetData = useCallback(async () => {
    setPurchasedMonths([]);
    await clearPurchases();
  }, []);

  return (
    <SubscriptionContext.Provider
      value={{ purchasedMonths, isMonthUnlocked, buyMonth, resetData, isLoading }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription(): SubscriptionContextValue {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) throw new Error('useSubscription must be used within SubscriptionProvider');
  return ctx;
}
