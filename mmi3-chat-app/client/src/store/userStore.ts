import { create } from "zustand"
import { type User } from "../../../types/events"

type UserState = {
    users: User[],
    user: User | undefined
}

type UserActions = {
    setUser: (user: User) => void,
    setUsers: (users: User[]) => void,
    getUserById: (id: string) => User | undefined
}

export const useUserStore = create<UserState & UserActions>((set, get) => ({
    users: [],
    user: undefined,
    setUser: (user: User) => set(() => ({
        user: user
    })),
    setUsers: (newUsers) => set(() => ({
        users: newUsers
    })),
    getUserById: (id: string) => get().users.find(user => user.id === id)
}))