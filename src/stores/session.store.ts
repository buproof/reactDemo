import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Session {
  id: string
  name: string
  createdAt: number
}

interface SessionState {
  sessions: Session[]
  activeSessionId: string | null
  addSession: (name?: string) => string
  removeSession: (id: string) => void
  setActiveSession: (id: string) => void
  renameSession: (id: string, name: string) => void
}

let sessionCounter = 1

export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      sessions: [],
      activeSessionId: null,
      addSession: (name) => {
        const id = `session-${Date.now()}-${sessionCounter++}`
        const newSession: Session = {
          id,
          name: name || `Session ${get().sessions.length + 1}`,
          createdAt: Date.now(),
        }
        set((state) => ({
          sessions: [...state.sessions, newSession],
          activeSessionId: id,
        }))
        return id
      },
      removeSession: (id) => {
        set((state) => {
          const filtered = state.sessions.filter((s) => s.id !== id)
          let nextActive = state.activeSessionId
          if (state.activeSessionId === id) {
            const index = state.sessions.findIndex((s) => s.id === id)
            const next = filtered[index] ?? filtered[index - 1] ?? filtered[0] ?? null
            nextActive = next ? next.id : null
          }
          return { sessions: filtered, activeSessionId: nextActive }
        })
      },
      setActiveSession: (id) => set({ activeSessionId: id }),
      renameSession: (id, name) =>
        set((state) => ({
          sessions: state.sessions.map((s) => (s.id === id ? { ...s, name } : s)),
        })),
    }),
    { name: 'terminal-sessions' }
  )
)
