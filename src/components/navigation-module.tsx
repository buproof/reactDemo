import { useState } from 'react'
import {
  Terminal,
  Plus,
  MessageCircleQuestion,
  Moon,
  Sun,
  FileText,
  Search,
  Home,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { useSessionStore } from '@/stores/session.store'
import { useTheme } from '@/hooks/use-theme'
import { cn } from '@/lib/utils'

const FUNCTIONS = [
  { id: 'home', name: 'Home', icon: Home },
  { id: 'files', name: 'Files', icon: FileText },
  { id: 'search', name: 'Search', icon: Search },
  { id: 'terminal', name: 'Terminal', icon: Terminal },
]

interface NavigationModuleProps {
  collapsed?: boolean
}

export function NavigationModule({ collapsed }: NavigationModuleProps) {
  const sessions = useSessionStore((s) => s.sessions)
  const activeSessionId = useSessionStore((s) => s.activeSessionId)
  const addSession = useSessionStore((s) => s.addSession)
  const setActiveSession = useSessionStore((s) => s.setActiveSession)
  const { theme, toggleTheme } = useTheme()
  const [helpOpen, setHelpOpen] = useState(false)

  return (
    <div
      className="flex h-full flex-col bg-card border-r border-border"
      hidden={collapsed}
      data-testid="navigation-module"
      aria-hidden={collapsed}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3 border-b border-border">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Terminal className="h-5 w-5" />
          </div>
          <span className="truncate font-semibold text-sm">WebTerm</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto py-2">
        <div className="px-3 pb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Functions
        </div>
        <nav className="space-y-0.5 px-2">
          {FUNCTIONS.map((fn) => {
            const Icon = fn.icon
            return (
              <button
                key={fn.id}
                className={cn(
                  'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground text-left'
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{fn.name}</span>
              </button>
            )
          })}
        </nav>

        <div className="mt-4 px-3 pb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center justify-between">
          <span>Sessions</span>
          <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => addSession()}>
            <Plus className="h-3.5 w-3.5" />
          </Button>
        </div>
        <div className="px-2 space-y-0.5">
          <button
            onClick={() => addSession()}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground text-left text-muted-foreground"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>New Session</span>
          </button>
          {sessions.map((session) => (
            <button
              key={session.id}
              onClick={() => setActiveSession(session.id)}
              className={cn(
                'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors text-left',
                session.id === activeSessionId
                  ? 'bg-accent text-accent-foreground'
                  : 'hover:bg-accent/50 hover:text-accent-foreground text-muted-foreground'
              )}
            >
              <Terminal className="h-4 w-4 shrink-0" />
              <span className="truncate">{session.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-2 space-y-1">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 h-8 text-sm"
          onClick={toggleTheme}
        >
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          Theme Settings
        </Button>

        <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
          <DialogTrigger>
            <div className="flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground h-8">
              <MessageCircleQuestion className="h-4 w-4" />
              Help Center
            </div>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Help Center</DialogTitle>
              <DialogDescription>
                Keyboard shortcuts and tips for using the Web Terminal Workspace.
              </DialogDescription>
            </DialogHeader>
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
              <li>Drag the vertical separators to resize modules.</li>
              <li>Collapse/expand the left and right modules using the header buttons.</li>
              <li>Create new terminal sessions from the left sidebar.</li>
              <li>Open files from the resource manager to preview them.</li>
              <li>Toggle light/dark theme in Theme Settings.</li>
            </ul>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
