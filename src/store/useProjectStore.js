import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Safe UUID Generator
const generateId = () => (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `proj_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

export const useProjectStore = create(
  persist(
    (set, get) => ({
      // 1. Metadata
      meta: { id: generateId(), name: 'Untitled Project', lastSaved: new Date().toISOString() },
      setMeta: (newMeta) => set((state) => ({ meta: { ...state.meta, ...newMeta, lastSaved: new Date().toISOString() } })),

      // 2. Geometry Module
      geometry: { length: '40', width: '30', roadWidth: '30', facing: 'East', location: 'ap_local' },
      setGeometry: (key, value) => set((state) => ({ geometry: { ...state.geometry, [key]: value } })),

      // 3. Cost Module
      cost: { quality: 'premium', customRate: '' },
      setCost: (key, value) => set((state) => ({ cost: { ...state.cost, [key]: value } })),

      // 4. Finance Module
      finance: { loanAmount: '3500000', tenureYears: '15', interestRate: '8.5', monthlyRentIncome: '15000' },
      setFinance: (key, value) => set((state) => ({ finance: { ...state.finance, [key]: value } })),

      // Reset
      resetProject: () => set({
        meta: { id: generateId(), name: 'New Project', lastSaved: new Date().toISOString() },
        geometry: { length: '', width: '', roadWidth: '', facing: 'East', location: 'ap_local' },
        cost: { quality: 'premium', customRate: '' },
        finance: { loanAmount: '', tenureYears: '15', interestRate: '8.5', monthlyRentIncome: '' }
      })
    }),
    {
      name: 'plotmitra-project-storage',
      version: 1
    }
  )
);