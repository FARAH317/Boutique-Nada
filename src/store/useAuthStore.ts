import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Address, Order, User } from '../lib/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  addresses: Address[];
  orders: Order[];
  login: (email: string, _password: string) => Promise<{ success: boolean; message: string }>;
  register: (data: User & { password: string }) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
}

const mockOrders: Order[] = [
  {
    id: 'NADA-20260514-001',
    date: '2026-05-14',
    status: 'Livrée',
    total: 24500,
    items: [{ productId: 'caftan-1', name: 'Caftan Ivoire Impérial', quantity: 1, price: 24500 }],
  },
  {
    id: 'NADA-20260610-002',
    date: '2026-06-10',
    status: 'Expédiée',
    total: 21500,
    items: [{ productId: 'caftan-8', name: 'Caftan Rosée Bordeaux', quantity: 1, price: 21500 }],
  },
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      addresses: [],
      orders: [],
      login: async (email) => {
        await new Promise((r) => setTimeout(r, 600));
        set({
          user: { firstName: 'Nada', lastName: 'B.', email, phone: '0550 00 00 00' },
          isAuthenticated: true,
          orders: mockOrders,
        });
        return { success: true, message: 'Connexion réussie. Bon retour parmi nous.' };
      },
      register: async (data) => {
        await new Promise((r) => setTimeout(r, 600));
        set({
          user: { firstName: data.firstName, lastName: data.lastName, email: data.email, phone: data.phone },
          isAuthenticated: true,
          orders: [],
        });
        return { success: true, message: 'Compte créé avec succès.' };
      },
      logout: () => set({ user: null, isAuthenticated: false, orders: [] }),
      addAddress: (address) => {
        set({ addresses: [...get().addresses, { ...address, id: `addr-${Date.now()}` }] });
      },
      removeAddress: (id) => {
        set({ addresses: get().addresses.filter((a) => a.id !== id) });
      },
    }),
    { name: 'nada-auth' }
  )
);
