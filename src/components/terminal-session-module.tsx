import { useEffect } from 'react'
import { Plus, TerminalSquare, PanelLeft, PanelRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SessionTabs } from './session-tabs'
import { useSessionStore } from '@/stores/session.store'
import { useWorkspaceStore } from '@/stores/workspace.store'
import { useTheme } from '@/hooks/use-theme'
import { useTerminal } from '@/hooks/use-terminal'

function TerminalSession({ active }: { active: boolean }) {
  const { theme } = useTheme()
  const { containerRef, fit } = useTerminal({ theme })

  useEffect(() => {
    if (active) {
      const id = requestAnimationFrame(() => fit())
      const timeout = setTimeout(() => fit(), 50)
      return () => {
        cancelAnimationFrame(id)
        clearTimeout(timeout)
      }
    }
  }, [active, fit])

  return (
    <div className={active ? 'h-full w-full' : 'hidden'}>
      <div ref={containerRef} className="h-full w-full" />
    </div>
  )
}

export function TerminalSessionModule() {
  const sessions = useSessionStore((s) => s.sessions)
  const activeSessionId = useSessionStore((s) => s.activeSessionId)
  const addSession = useSessionStore((s) => s.addSession)
  const leftCollapsed = useWorkspaceStore((s) => s.leftCollapsed)
  const rightCollapsed = useWorkspaceStore((s) => s.rightCollapsed)
  const toggleLeft = useWorkspaceStore((s) => s.toggleLeft)
  const toggleRight = useWorkspaceStore((s) => s.toggleRight)

  return (
    <div className="flex h-full flex-col bg-background">
      <div className="flex items-center border-b border-border bg-card">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 shrink-0"
          onClick={toggleLeft}
          aria-label={leftCollapsed ? 'Expand navigation panel' : 'Collapse navigation panel'}
          aria-expanded={!leftCollapsed}
          data-testid="left-panel-toggle"
        >
          <PanelLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1 overflow-x-auto">
          <SessionTabs />
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 shrink-0"
          onClick={toggleRight}
          aria-label={rightCollapsed ? 'Expand resource manager panel' : 'Collapse resource manager panel'}
          aria-expanded={!rightCollapsed}
          data-testid="right-panel-toggle"
        >
          <PanelRight className="h-4 w-4" />
        </Button>
      </div>
      <div className="relative flex-1 overflow-hidden p-1">
        {sessions.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
            <TerminalSquare className="h-10 w-10 opacity-50" />
            <p className="text-sm">No active sessions</p>
            <Button variant="outline" size="sm" onClick={() => addSession()}>
              <Plus className="mr-1 h-4 w-4" />
              New Session
            </Button>
          </div>
        ) : (
          sessions.map((session) => (
            <TerminalSession key={session.id} active={session.id === activeSessionId} />
          ))
        )}
      </div>
    </div>
  )
}
