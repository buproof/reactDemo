import { useState } from 'react'
import { FilePlus, FolderPlus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FileTree } from './file-tree'
import { useFileStore, type FileNode } from '@/stores/file.store'

function findFolderParent(tree: FileNode[], targetId: string): string | null {
  for (const node of tree) {
    if (node.type === 'folder' && node.children?.some((c) => c.id === targetId)) {
      return node.id
    }
    if (node.children) {
      const found = findFolderParent(node.children, targetId)
      if (found) return found
    }
  }
  return null
}

function isFolder(tree: FileNode[], id: string): boolean {
  const node = tree.find((n) => n.id === id)
  if (node?.type === 'folder') return true
  for (const n of tree) {
    if (n.children) {
      const found = isFolder(n.children, id)
      if (found) return true
    }
  }
  return false
}

interface ResourceManagerModuleProps {
  collapsed?: boolean
}

export function ResourceManagerModule({ collapsed }: ResourceManagerModuleProps) {
  const tree = useFileStore((s) => s.tree)
  const selectedNodeId = useFileStore((s) => s.selectedNodeId)
  const toggleExpand = useFileStore((s) => s.toggleExpand)
  const selectFile = useFileStore((s) => s.selectFile)
  const createNode = useFileStore((s) => s.createNode)

  const [creating, setCreating] = useState<'file' | 'folder' | null>(null)
  const [newName, setNewName] = useState('')

  const startCreate = (type: 'file' | 'folder') => {
    setCreating(type)
    setNewName('')
  }

  const cancelCreate = () => {
    setCreating(null)
    setNewName('')
  }

  const confirmCreate = () => {
    if (!newName.trim()) return
    let parentId: string | null = null
    if (selectedNodeId) {
      parentId = isFolder(tree, selectedNodeId) ? selectedNodeId : findFolderParent(tree, selectedNodeId)
    }
    createNode(parentId, newName.trim(), creating!)
    cancelCreate()
  }

  return (
    <div
      className="flex h-full flex-col bg-card border-l border-border"
      hidden={collapsed}
      data-testid="resource-manager-module"
      aria-hidden={collapsed}
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-border">
        <span className="text-sm font-semibold">Explorer</span>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => startCreate('file')}>
            <FilePlus className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => startCreate('folder')}>
            <FolderPlus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {creating && (
        <div className="px-3 py-2 border-b border-border">
          <div className="flex items-center gap-2">
            <Input
              autoFocus
              placeholder={`New ${creating} name...`}
              value={newName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewName(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === 'Enter') confirmCreate()
                if (e.key === 'Escape') cancelCreate()
              }}
              className="h-7 text-xs"
            />
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={cancelCreate}>
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-2">
        <FileTree
          nodes={tree}
          selectedNodeId={selectedNodeId}
          onToggle={toggleExpand}
          onSelectFile={selectFile}
        />
      </div>
    </div>
  )
}
