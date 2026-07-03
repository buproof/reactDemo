import { useEffect, useRef } from 'react'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import '@xterm/xterm/css/xterm.css'

export interface UseTerminalOptions {
  theme?: 'light' | 'dark'
  onData?: (data: string) => void
}

export function useTerminal({ theme = 'light', onData }: UseTerminalOptions) {
  const containerRef = useRef<HTMLDivElement>(null)
  const terminalRef = useRef<Terminal | null>(null)
  const fitAddonRef = useRef<FitAddon | null>(null)
  const onDataRef = useRef(onData)
  const themeRef = useRef(theme)

  onDataRef.current = onData
  themeRef.current = theme

  const getThemeColors = (t: 'light' | 'dark') =>
    t === 'dark'
      ? { background: '#0c0c0c', foreground: '#cccccc', cursor: '#cccccc' }
      : { background: '#ffffff', foreground: '#1f1f1f', cursor: '#1f1f1f' }

  useEffect(() => {
    if (!containerRef.current) return

    const terminal = new Terminal({
      cursorBlink: true,
      fontSize: 14,
      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      theme: getThemeColors(themeRef.current),
      scrollback: 5000,
    })

    const fitAddon = new FitAddon()
    terminal.loadAddon(fitAddon)
    terminal.open(containerRef.current)
    fitAddon.fit()

    terminal.write(`$ Welcome to Web Terminal\r\n`)

    const disposable = terminal.onData((data) => {
      if (data === '\r') {
        terminal.write('\r\n$ ')
      } else if (data === '\u007F') {
        terminal.write('\b \b')
      } else {
        terminal.write(data)
      }
      onDataRef.current?.(data)
    })

    terminalRef.current = terminal
    fitAddonRef.current = fitAddon

    return () => {
      disposable.dispose()
      terminal.dispose()
      terminalRef.current = null
      fitAddonRef.current = null
    }
  }, [])

  useEffect(() => {
    const terminal = terminalRef.current
    if (!terminal) return
    const themeColors = getThemeColors(theme)
    terminal.options.theme = themeColors
    // Force the DOM renderer to repaint the background and existing rows
    const scrollable = containerRef.current?.querySelector('.xterm-scrollable-element') as HTMLElement | null
    if (scrollable) {
      scrollable.style.backgroundColor = themeColors.background
    }
    terminal.refresh(0, terminal.rows - 1)
  }, [theme])

  const fit = () => {
    fitAddonRef.current?.fit()
  }

  return { containerRef, terminalRef, fit }
}
