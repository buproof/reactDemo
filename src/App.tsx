import { useEffect } from 'react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { WorkspaceLayout } from '@/components/workspace-layout'
import { useSessionStore } from '@/stores/session.store'
import { useFileStore } from '@/stores/file.store'
import { useTheme } from '@/hooks/use-theme'
import { initialSessions, initialFileTree, initialFileContents } from '@/lib/mock-data'

function AppInitializer() {
  const { theme } = useTheme()

  useEffect(() => {
    // Seed initial sessions if none exist
    const sessionState = useSessionStore.getState()
    if (sessionState.sessions.length === 0) {
      for (const session of initialSessions) {
        sessionState.addSession(session.name)
      }
      // Activate the first session
      const first = useSessionStore.getState().sessions[0]
      if (first) {
        useSessionStore.getState().setActiveSession(first.id)
      }
    }

    // Seed initial file tree if empty
    const fileState = useFileStore.getState()
    if (fileState.tree.length === 0) {
      fileState.setTree(initialFileTree)
      for (const [id, content] of Object.entries(initialFileContents)) {
        fileState.updateFileContent(id, content)
      }
    }
  }, [])

  return (
    <TooltipProvider>
      <div className="h-full w-full" data-theme={theme}>
        <WorkspaceLayout />
      </div>
    </TooltipProvider>
  )
}

function App() {
  return <AppInitializer />
}

export default App
