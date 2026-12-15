import { create } from "zustand"
import { type User } from "../../../types/events"

type UserState = {
    users: User[]
}

type UserActions = {
    setUsers: (users: User[]) => void,
    getUserById: (id: string) => User | undefined
}

export const useUserStore = create<UserState & UserActions>((set, get) => ({
    users: [],
    setUsers: (newUsers) => set(() => ({
        users: newUsers
    })),
    getUserById: (id: string) => get().users.find(user => user.id === id)
}))