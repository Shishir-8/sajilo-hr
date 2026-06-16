import { create } from "zustand"

interface FilterState {
    search: string,

    //actions
    setSearch: (value: string) => void,
    clearSearch: () => void
}

export const useFilterStore = create<FilterState>((set) => ({
    search:  '',

    setSearch: (value) => set({search: value}),
    clearSearch: () => set({search: ''})
}))