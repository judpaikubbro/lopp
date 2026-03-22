/* =============================================================
   NutriGuide — Nutrition Context
   Global state สำหรับแชร์ข้อมูลระหว่าง components
   ============================================================= */

import { createContext, useContext, ReactNode } from 'react';
import { useNutritionStore } from '@/hooks/useNutritionStore';

type NutritionContextType = ReturnType<typeof useNutritionStore>;

const NutritionContext = createContext<NutritionContextType | null>(null);

export function NutritionProvider({ children }: { children: ReactNode }) {
  const store = useNutritionStore();
  return (
    <NutritionContext.Provider value={store}>
      {children}
    </NutritionContext.Provider>
  );
}

export function useNutrition() {
  const ctx = useContext(NutritionContext);
  if (!ctx) throw new Error('useNutrition must be used within NutritionProvider');
  return ctx;
}
