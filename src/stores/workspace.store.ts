import { create } from 'zustand'

export interface WorkspaceState {
  leftCollapsed: boolean
  rightCollapsed: boolean
  toggleLeft: () => void
  toggleRight: () => void
  setLeftCollapsed: (value: boolean) => void
  setRightCollapsed: (value: boolean) => void
}

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  leftCollapsed: false,
  rightCollapsed: false,
  toggleLeft: () => set((state) => ({ leftCollapsed: !state.leftCollapsed })),
  toggleRight: () => set((state) => ({ rightCollapsed: !state.rightCollapsed })),
  setLeftCollapsed: (value) => set({ leftCollapsed: value }),
  setRightCollapsed: (value) => set({ rightCollapsed: value }),
}))
