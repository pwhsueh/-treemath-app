import { useRef, useEffect, useState } from 'react'
import { drawLinear } from './drawLinear'
import { drawCircular } from './drawCircular'
import styles from './AnimationCanvas.module.css'

const FRAME_INTERVAL_MS = 400

export default function AnimationCanvas({ animationParams }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [visibleCount, setVisibleCount] = useState(0)

  const { treeCount, mode } = animationParams

  useEffect(() => {
    cancelAnimationFrame(rafRef.current)
    setPlaying(false)
    setVisibleCount(0)
  }, [mode, treeCount])

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (mode === 'circular') {
      drawCircular(ctx, canvas.width, canvas.height, visibleCount, animationParams)
    } else {
      drawLinear(ctx, canvas.width, canvas.height, visibleCount, animationParams)
    }
  }, [visibleCount, mode, animationParams])

  function handlePlay() {
    if (playing) return
    setPlaying(true)
    setVisibleCount(0)
    let count = 0
    let lastTime = null

    function step(timestamp) {
      if (!lastTime) lastTime = timestamp
      if (timestamp - lastTime >= FRAME_INTERVAL_MS) {
        count += 1
        setVisibleCount(count)
        lastTime = timestamp
        if (count >= treeCount) {
          setPlaying(false)
          return
        }
      }
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
  }

  return (
    <div className={styles.wrapper}>
      <canvas
        ref={canvasRef}
        width={480}
        height={180}
        className={styles.canvas}
      />
      <div className={styles.controls}>
        <button className={styles.playBtn} onClick={handlePlay} disabled={playing}>
          {playing ? '播放中...' : '▶ 播放動畫'}
        </button>
      </div>
    </div>
  )
}
