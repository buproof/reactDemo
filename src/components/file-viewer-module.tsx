import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { X, Pencil, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useFileStore } from '@/stores/file.store'
import { useTheme } from '@/hooks/use-theme'
import { getLanguageByFileName } from '@/lib/mock-data'

export function FileViewerModule() {
  const openedFileId = useFileStore((s) => s.openedFileId)
  const tree = useFileStore((s) => s.tree)
  const contents = useFileStore((s) => s.contents)
  const updateFileContent = useFileStore((s) => s.updateFileContent)
  const closeFile = useFileStore((s) => s.closeFile)
  const { theme } = useTheme()
  const [editMode, setEditMode] = useState(false)

  if (!openedFileId) return null

  const findFile = (nodes: typeof tree): { id: string; name: string } | null => {
    for (const node of nodes) {
      if (node.id === openedFileId) return { id: node.id, name: node.name }
      if (node.children) {
        const found = findFile(node.children)
        if (found) return found
      }
    }
    return null
  }

  const file = findFile(tree)
  if (!file) return null

  const content = contents[openedFileId] ?? ''
  const language = getLanguageByFileName(file.name)
  const editorTheme = theme === 'dark' ? 'vs-dark' : 'vs-light'

  return (
    <div className="flex h-full flex-col bg-card border-l border-border">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border">
        <span className="text-sm font-medium truncate" title={file.name}>
          {file.name}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => setEditMode((v) => !v)}
            title={editMode ? 'View mode' : 'Edit mode'}
          >
            {editMode ? <Eye className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={closeFile}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <Editor
          height="100%"
          language={language}
          theme={editorTheme}
          value={content}
          options={{
            readOnly: !editMode,
            minimap: { enabled: false },
            fontSize: 13,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 8 },
          }}
          onChange={(value) => {
            if (editMode && value !== undefined) {
              updateFileContent(openedFileId, value)
            }
          }}
        />
      </div>
    </div>
  )
}
