/// <reference types="vitest/globals" />
import { act, renderHook } from '@testing-library/react'
import { useWorkspaceStore } from './workspace.store'

describe('workspace store', () => {
  beforeEach(() => {
    act(() => {
      useWorkspaceStore.setState({ leftCollapsed: false, rightCollapsed: false })
    })
  })

  it('should toggle left collapsed state', () => {
    const { result } = renderHook(() => useWorkspaceStore())

    expect(result.current.leftCollapsed).toBe(false)

    act(() => {
      result.current.toggleLeft()
    })

    expect(result.current.leftCollapsed).toBe(true)

    act(() => {
      result.current.toggleLeft()
    })

    expect(result.current.leftCollapsed).toBe(false)
  })

  it('should toggle right collapsed state', () => {
    const { result } = renderHook(() => useWorkspaceStore())

    expect(result.current.rightCollapsed).toBe(false)

    act(() => {
      result.current.toggleRight()
    })

    expect(result.current.rightCollapsed).toBe(true)

    act(() => {
      result.current.toggleRight()
    })

    expect(result.current.rightCollapsed).toBe(false)
  })

  it('should set collapsed state explicitly', () => {
    const { result } = renderHook(() => useWorkspaceStore())

    act(() => {
      result.current.setLeftCollapsed(true)
      result.current.setRightCollapsed(true)
    })

    expect(result.current.leftCollapsed).toBe(true)
    expect(result.current.rightCollapsed).toBe(true)
  })
})
