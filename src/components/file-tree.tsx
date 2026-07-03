import { ChevronRight, Folder, FolderOpen } from 'lucide-react'
import type { FileNode } from '@/stores/file.store'
import { cn } from '@/lib/utils'
import { getFileIcon } from '@/lib/file-icons'

interface FileTreeProps {
  nodes: FileNode[]
  selectedNodeId: string | null
  onToggle: (id: string) => void
  onSelectFile: (id: string) => void
}

function FileTreeNode({
  node,
  selectedNodeId,
  onToggle,
  onSelectFile,
}: {
  node: FileNode
  selectedNodeId: string | null
  onToggle: (id: string) => void
  onSelectFile: (id: string) => void
}) {
  const isSelected = node.id === selectedNodeId

  if (node.type === 'folder') {
    return (
      <div>
        <button
          onClick={() => onToggle(node.id)}
          className={cn(
            'flex w-full items-center gap-1 rounded-md px-2 py-1 text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
            isSelected && 'bg-accent text-accent-foreground'
          )}
        >
          <ChevronRight
            className={cn(
              'h-3.5 w-3.5 shrink-0 transition-transform',
              node.expanded && 'rotate-90'
            )}
          />
          {node.expanded ? (
            <FolderOpen className="h-4 w-4 shrink-0 text-primary" />
          ) : (
            <Folder className="h-4 w-4 shrink-0 text-primary" />
          )}
          <span className="truncate">{node.name}</span>
        </button>
        {node.expanded && node.children && (
          <div className="ml-4 border-l border-border pl-1">
            {node.children.map((child) => (
              <FileTreeNode
                key={child.id}
                node={child}
                selectedNodeId={selectedNodeId}
                onToggle={onToggle}
                onSelectFile={onSelectFile}
              />
            ))}
          </div>
        )}
      </div>
    )
  }

  const { Icon, color } = getFileIcon(node.name)

  return (
    <button
      onClick={() => onSelectFile(node.id)}
      className={cn(
        'flex w-full items-center gap-1 rounded-md px-2 py-1 text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
        isSelected && 'bg-accent text-accent-foreground'
      )}
    >
      <span className="w-3.5 shrink-0" />
      <Icon className={cn('h-4 w-4 shrink-0', color)} />
      <span className="truncate">{node.name}</span>
    </button>
  )
}

export function FileTree({ nodes, selectedNodeId, onToggle, onSelectFile }: FileTreeProps) {
  return (
    <div className="space-y-0.5">
      {nodes.map((node) => (
        <FileTreeNode
          key={node.id}
          node={node}
          selectedNodeId={selectedNodeId}
          onToggle={onToggle}
          onSelectFile={onSelectFile}
        />
      ))}
    </div>
  )
}
