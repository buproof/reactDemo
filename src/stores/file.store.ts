import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface FileNode {
  id: string
  name: string
  type: 'file' | 'folder'
  expanded?: boolean
  children?: FileNode[]
  parentId?: string
}

export interface FileContent {
  id: string
  content: string
  language?: string
}

interface FileState {
  tree: FileNode[]
  contents: Record<string, string>
  openedFileId: string | null
  selectedNodeId: string | null
  setTree: (tree: FileNode[]) => void
  toggleExpand: (id: string) => void
  selectFile: (id: string | null) => void
  closeFile: () => void
  createNode: (parentId: string | null, name: string, type: 'file' | 'folder') => void
  getFileContent: (id: string) => string
  updateFileContent: (id: string, content: string) => void
}

function insertNode(tree: FileNode[], parentId: string | null, node: FileNode): boolean {
  if (!parentId) {
    tree.push(node)
    return true
  }
  for (const n of tree) {
    if (n.id === parentId && n.type === 'folder') {
      n.children = n.children ?? []
      n.children.push(node)
      n.expanded = true
      return true
    }
    if (n.children && insertNode(n.children, parentId, node)) return true
  }
  return false
}

function toggleNode(tree: FileNode[], id: string): boolean {
  for (const node of tree) {
    if (node.id === id && node.type === 'folder') {
      node.expanded = !node.expanded
      return true
    }
    if (node.children && toggleNode(node.children, id)) return true
  }
  return false
}

export const useFileStore = create<FileState>()(
  persist(
    (set, get) => ({
      tree: [],
      contents: {},
      openedFileId: null,
      selectedNodeId: null,
      setTree: (tree) => set({ tree }),
      toggleExpand: (id) =>
        set((state) => {
          const next = structuredClone(state.tree)
          toggleNode(next, id)
          return { tree: next }
        }),
      selectFile: (id) => set({ openedFileId: id, selectedNodeId: id }),
      closeFile: () => set({ openedFileId: null, selectedNodeId: null }),
      createNode: (parentId, name, type) =>
        set((state) => {
          const next = structuredClone(state.tree)
          const newNode: FileNode = {
            id: `node-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name,
            type,
            expanded: type === 'folder' ? false : undefined,
            children: type === 'folder' ? [] : undefined,
            parentId: parentId ?? undefined,
          }
          insertNode(next, parentId, newNode)
          const nextContents = { ...state.contents }
          if (type === 'file') {
            nextContents[newNode.id] = ''
          }
          return { tree: next, contents: nextContents }
        }),
      getFileContent: (id) => get().contents[id] ?? '',
      updateFileContent: (id, content) =>
        set((state) => ({
          contents: { ...state.contents, [id]: content },
        })),
    }),
    {
      name: 'terminal-files',
      partialize: (state) => ({ tree: state.tree, contents: state.contents }),
    }
  )
)
