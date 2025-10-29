import { create } from 'zustand'

export const useUserStore = create((set)=> ({
    selectedUser: null,

    setSelectedUser: (newUser) => set((state)=> ({selectedUser: newUser}))
}))