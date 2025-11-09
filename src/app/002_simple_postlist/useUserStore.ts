
import { create } from 'zustand'

export const useUserStore = create((set)=> ({
    curUser : {},
    setCurUser : (newUser) => set((state)=>({curUser: newUser}))
}))