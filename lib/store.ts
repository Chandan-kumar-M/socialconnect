'use client';
import { create } from 'zustand';
import type { Notification } from './types';

type NotifState = {
  notifications: Notification[];
  unread: number;
  set: (n: Notification[]) => void;
  add: (n: Notification) => void;
  markReadLocal: (id: string) => void;
  markAllReadLocal: () => void;
};
export const useNotifStore = create<NotifState>((set, get) => ({
  notifications: [],
  unread: 0,
  set: (n) => set({ notifications: n, unread: n.filter(x=>!x.is_read).length }),
  add: (n) => set({ notifications: [n, ...get().notifications], unread: get().unread + 1 }),
  markReadLocal: (id) => set(s => ({ notifications: s.notifications.map(n=> n.id===id ? {...n, is_read: true}: n), unread: Math.max(0, s.unread-1) })),
  markAllReadLocal: () => set(s => ({ notifications: s.notifications.map(n=> ({...n, is_read:true})), unread:0 })),
}));
