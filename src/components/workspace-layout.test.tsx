import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { WorkspaceLayout } from './workspace-layout'
import { useWorkspaceStore } from '@/stores/workspace.store'

describe('WorkspaceLayout', () => {
  beforeEach(() => {
    useWorkspaceStore.setState({ leftCollapsed: false, rightCollapsed: false })
  })

  it('renders navigation and resource manager modules with control strips', () => {
    render(<WorkspaceLayout />)

    expect(screen.getByTestId('navigation-module')).toBeInTheDocument()
    expect(screen.getByTestId('resource-manager-module')).toBeInTheDocument()
    expect(screen.getByTestId('left-panel-toggle')).toBeInTheDocument()
    expect(screen.getByTestId('right-panel-toggle')).toBeInTheDocument()
  })

  it('hides navigation module content when left toggle is clicked while keeping the toggle visible', async () => {
    const user = userEvent.setup()
    render(<WorkspaceLayout />)

    const leftToggle = screen.getByTestId('left-panel-toggle')
    await user.click(leftToggle)

    expect(useWorkspaceStore.getState().leftCollapsed).toBe(true)
    expect(screen.getByTestId('navigation-module')).not.toBeVisible()
    expect(leftToggle).toBeVisible()
  })

  it('hides resource manager module content when right toggle is clicked while keeping the toggle visible', async () => {
    const user = userEvent.setup()
    render(<WorkspaceLayout />)

    const rightToggle = screen.getByTestId('right-panel-toggle')
    await user.click(rightToggle)

    expect(useWorkspaceStore.getState().rightCollapsed).toBe(true)
    expect(screen.getByTestId('resource-manager-module')).not.toBeVisible()
    expect(rightToggle).toBeVisible()
  })

  it('restores navigation module content when left toggle is clicked again', async () => {
    const user = userEvent.setup()
    render(<WorkspaceLayout />)

    const leftToggle = screen.getByTestId('left-panel-toggle')
    await user.click(leftToggle)
    await user.click(leftToggle)

    expect(useWorkspaceStore.getState().leftCollapsed).toBe(false)
    expect(screen.getByTestId('navigation-module')).toBeVisible()
  })

  it('restores resource manager module content when right toggle is clicked again', async () => {
    const user = userEvent.setup()
    render(<WorkspaceLayout />)

    const rightToggle = screen.getByTestId('right-panel-toggle')
    await user.click(rightToggle)
    await user.click(rightToggle)

    expect(useWorkspaceStore.getState().rightCollapsed).toBe(false)
    expect(screen.getByTestId('resource-manager-module')).toBeVisible()
  })
})
