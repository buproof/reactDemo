import type { FileNode } from '@/stores/file.store'
import type { Session } from '@/stores/session.store'

export const initialSessions: Session[] = [
  { id: 'session-1', name: 'Session 1', createdAt: Date.now() - 100000 },
]

export const initialFileTree: FileNode[] = [
  {
    id: 'folder-root',
    name: 'project',
    type: 'folder',
    expanded: true,
    children: [
      {
        id: 'folder-src',
        name: 'src',
        type: 'folder',
        expanded: true,
        children: [
          { id: 'file-main', name: 'main.ts', type: 'file' },
          { id: 'file-utils', name: 'utils.ts', type: 'file' },
        ],
      },
      {
        id: 'folder-docs',
        name: 'docs',
        type: 'folder',
        expanded: false,
        children: [{ id: 'file-readme', name: 'README.md', type: 'file' }],
      },
      { id: 'file-package', name: 'package.json', type: 'file' },
    ],
  },
]

export const initialFileContents: Record<string, string> = {
  'file-main': `export function greet(name: string): string {\n  return \`Hello, \${name}!\`;\n}\n\nconsole.log(greet('Web Terminal'));\n`,
  'file-utils': `export function add(a: number, b: number): number {\n  return a + b;\n}\n`,
  'file-readme': `# Web Terminal Workspace\n\nA web-based terminal workspace with resizable panels, file explorer, and theme support.\n`,
  'file-package': `{\n  "name": "web-terminal-workspace",\n  "version": "0.0.0"\n}\n`,
}

export function getLanguageByFileName(name: string): string {
  const ext = name.split('.').pop()?.toLowerCase()
  switch (ext) {
    case 'ts':
    case 'tsx':
      return 'typescript'
    case 'js':
    case 'jsx':
      return 'javascript'
    case 'json':
      return 'json'
    case 'md':
      return 'markdown'
    case 'css':
      return 'css'
    case 'html':
      return 'html'
    default:
      return 'plaintext'
  }
}
