import { create } from 'zustand';

interface User {
    phone: string;
    name?: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (phone: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    login: (phone) => set({
        user: { phone, name: "Ahmet Yılmaz" },
        isAuthenticated: true
    }),
    logout: () => set({ user: null, isAuthenticated: false }),
}));
