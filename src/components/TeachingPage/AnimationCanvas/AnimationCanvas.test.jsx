import { render, screen } from '@testing-library/react'
import AnimationCanvas from './AnimationCanvas'

// Canvas is not supported in jsdom - mock getContext
beforeEach(() => {
  HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    fillText: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    stroke: vi.fn(),
    fill: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    scale: vi.fn(),
    measureText: vi.fn(() => ({ width: 20 })),
    set font(_) {},
    set fillStyle(_) {},
    set strokeStyle(_) {},
    set lineWidth(_) {},
    set textAlign(_) {},
    set textBaseline(_) {},
  }))
})

describe('AnimationCanvas', () => {
  const linearParams = { mode: 'linear-both', treeCount: 5 }
  const circularParams = { mode: 'circular', treeCount: 6 }

  test('renders a canvas element', () => {
    render(<AnimationCanvas animationParams={linearParams} />)
    expect(document.querySelector('canvas')).toBeInTheDocument()
  })

  test('renders a Play button initially', () => {
    render(<AnimationCanvas animationParams={linearParams} />)
    expect(screen.getByRole('button', { name: /播放動畫/ })).toBeInTheDocument()
  })

  test('renders for circular mode without error', () => {
    render(<AnimationCanvas animationParams={circularParams} />)
    expect(document.querySelector('canvas')).toBeInTheDocument()
  })

  test('resets animation when animationParams changes', () => {
    const { rerender } = render(<AnimationCanvas animationParams={linearParams} />)
    rerender(<AnimationCanvas animationParams={circularParams} />)
    expect(screen.getByRole('button', { name: /播放動畫/ })).toBeInTheDocument()
  })
})
