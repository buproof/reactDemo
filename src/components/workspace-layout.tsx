import { Panel, Group, Separator, usePanelRef, useDefaultLayout } from 'react-resizable-panels'
import { useEffect, useState } from 'react'
import { NavigationModule } from './navigation-module'
import { TerminalSessionModule } from './terminal-session-module'
import { ResourceManagerModule } from './resource-manager-module'
import { FileViewerModule } from './file-viewer-module'
import { useWorkspaceStore } from '@/stores/workspace.store'
import { useFileStore } from '@/stores/file.store'
import { cn } from '@/lib/utils'

export function WorkspaceLayout() {
  const leftCollapsed = useWorkspaceStore((s) => s.leftCollapsed)
  const rightCollapsed = useWorkspaceStore((s) => s.rightCollapsed)
  const leftPanelRef = usePanelRef()
  const rightPanelRef = usePanelRef()
  const openedFileId = useFileStore((s) => s.openedFileId)
  const [isDragging, setIsDragging] = useState(false)

  const { defaultLayout, onLayoutChanged } = useDefaultLayout({
    id: 'workspace-layout',
    panelIds: ['left', 'terminal', 'fileViewer', 'right'],
    storage: localStorage,
  })

  const handleLayoutChanged: typeof onLayoutChanged = (layout, meta) => {
    onLayoutChanged(layout, meta)
    if (meta.isUserInteraction) {
      setIsDragging(false)
    }
  }

  useEffect(() => {
    if (leftCollapsed) {
      leftPanelRef.current?.collapse()
    } else {
      leftPanelRef.current?.expand()
    }
  }, [leftCollapsed, leftPanelRef])

  useEffect(() => {
    if (rightCollapsed) {
      rightPanelRef.current?.collapse()
    } else {
      rightPanelRef.current?.expand()
    }
  }, [rightCollapsed, rightPanelRef])

  const panelTransitionClass = cn(
    'transition-[flex-basis,width] duration-300 ease-in-out',
    isDragging && 'transition-none'
  )

  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <Group
        orientation="horizontal"
        id="workspace-layout"
        defaultLayout={defaultLayout}
        onLayoutChanged={handleLayoutChanged}
        onLayoutChange={() => setIsDragging(true)}
        className="h-full w-full"
      >
        <Panel
          id="left"
          panelRef={leftPanelRef}
          defaultSize="18%"
          minSize="12%"
          maxSize="30%"
          collapsible
          collapsedSize={0}
          className={cn('flex flex-col overflow-hidden', panelTransitionClass)}
        >
          <NavigationModule collapsed={leftCollapsed} />
        </Panel>

        <Separator disabled={leftCollapsed} className="w-px bg-border" />

        <Panel id="terminal" minSize="30%" className="flex flex-col">
          <TerminalSessionModule />
        </Panel>

        {openedFileId && (
          <>
            <Separator className="w-px bg-border" />
            <Panel id="fileViewer" defaultSize="25%" minSize="15%" className="flex flex-col">
              <FileViewerModule />
            </Panel>
          </>
        )}

        <Separator disabled={rightCollapsed} className="w-px bg-border" />

        <Panel
          id="right"
          panelRef={rightPanelRef}
          defaultSize="20%"
          minSize="12%"
          maxSize="35%"
          collapsible
          collapsedSize={0}
          className={cn('flex flex-col overflow-hidden', panelTransitionClass)}
        >
          <ResourceManagerModule collapsed={rightCollapsed} />
        </Panel>
      </Group>
    </div>
  )
}
