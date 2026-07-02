import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface RecentlyViewedState {
  productIds: string[];
  add: (productId: string) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      productIds: [],
      add: (productId) => {
        const filtered = get().productIds.filter((id) => id !== productId);
        set({ productIds: [productId, ...filtered].slice(0, 8) });
      },
    }),
    { name: 'nada-recently-viewed' }
  )
);
