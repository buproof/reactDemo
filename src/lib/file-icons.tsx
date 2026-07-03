import {
  FileText,
  FileCode,
  FileJson,
  FileType,
  Image,
  File,
  type LucideIcon,
} from 'lucide-react'

const extensionIconMap: Record<string, LucideIcon> = {
  // TypeScript / JavaScript
  ts: FileCode,
  tsx: FileCode,
  js: FileCode,
  jsx: FileCode,
  mjs: FileCode,
  cjs: FileCode,
  // Web
  html: FileCode,
  htm: FileCode,
  css: FileCode,
  scss: FileCode,
  less: FileCode,
  // Data / Config
  json: FileJson,
  jsonc: FileJson,
  yaml: FileJson,
  yml: FileJson,
  toml: FileJson,
  xml: FileJson,
  env: FileJson,
  // Docs
  md: FileText,
  mdx: FileText,
  txt: FileText,
  rst: FileText,
  // Images
  png: Image,
  jpg: Image,
  jpeg: Image,
  gif: Image,
  svg: Image,
  webp: Image,
  ico: Image,
  // Fonts
  woff: FileType,
  woff2: FileType,
  ttf: FileType,
  otf: FileType,
}

const extensionColorMap: Record<string, string> = {
  ts: 'text-blue-500',
  tsx: 'text-blue-500',
  js: 'text-yellow-500',
  jsx: 'text-yellow-500',
  mjs: 'text-yellow-500',
  json: 'text-yellow-600',
  jsonc: 'text-yellow-600',
  html: 'text-orange-500',
  htm: 'text-orange-500',
  css: 'text-purple-500',
  scss: 'text-pink-500',
  less: 'text-pink-500',
  md: 'text-sky-500',
  mdx: 'text-sky-500',
  yaml: 'text-red-400',
  yml: 'text-red-400',
  png: 'text-green-500',
  jpg: 'text-green-500',
  jpeg: 'text-green-500',
  gif: 'text-green-500',
  svg: 'text-green-500',
}

export function getFileIcon(fileName: string): { Icon: LucideIcon; color: string } {
  const ext = fileName.includes('.') ? fileName.split('.').pop()!.toLowerCase() : ''
  const Icon = extensionIconMap[ext] ?? File
  const color = extensionColorMap[ext] ?? 'text-muted-foreground'
  return { Icon, color }
}
