import { X, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSessionStore } from '@/stores/session.store'
import { cn } from '@/lib/utils'

export function SessionTabs() {
  const sessions = useSessionStore((s) => s.sessions)
  const activeSessionId = useSessionStore((s) => s.activeSessionId)
  const setActiveSession = useSessionStore((s) => s.setActiveSession)
  const removeSession = useSessionStore((s) => s.removeSession)
  const addSession = useSessionStore((s) => s.addSession)

  return (
    <div className="flex items-center gap-1 border-b border-border bg-card px-2 py-1 overflow-x-auto">
      {sessions.map((session) => (
        <div
          key={session.id}
          onClick={() => setActiveSession(session.id)}
          className={cn(
            'group flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs cursor-pointer select-none transition-colors border',
            session.id === activeSessionId
              ? 'bg-background text-foreground border-border'
              : 'bg-transparent text-muted-foreground border-transparent hover:bg-accent hover:text-accent-foreground'
          )}
        >
          <span className="truncate max-w-[120px]">{session.name}</span>
          <button
            onClick={(e) => {
              e.stopPropagation()
              removeSession(session.id)
            }}
            className="rounded-sm opacity-60 hover:opacity-100 hover:bg-muted p-0.5"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ))}
      <Button variant="ghost" size="icon" className="h-6 w-6 ml-1" onClick={() => addSession()}>
        <Plus className="h-3.5 w-3.5" />
      </Button>
    </div>
  )
}
