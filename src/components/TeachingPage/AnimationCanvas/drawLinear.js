const TREE_EMOJI = '🌳'
const ROAD_COLOR = '#8d6e63'
const NUMBER_COLOR = '#555'

export function drawLinear(ctx, width, height, visibleCount, params) {
  const { treeCount, mode } = params
  ctx.clearRect(0, 0, width, height)

  if (mode === 'linear-both' && treeCount < 2) return

  let positions = []
  if (mode === 'linear-both') {
    for (let i = 0; i < treeCount; i++) {
      positions.push(i / (treeCount - 1))
    }
  } else if (mode === 'linear-one') {
    for (let i = 0; i < treeCount; i++) {
      positions.push(i / treeCount)
    }
  } else if (mode === 'linear-none') {
    for (let i = 0; i < treeCount; i++) {
      positions.push((i + 1) / (treeCount + 1))
    }
  }

  const padding = 40
  const roadY = height / 2 + 10
  const roadStart = padding
  const roadEnd = width - padding

  ctx.strokeStyle = ROAD_COLOR
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(roadStart, roadY)
  ctx.lineTo(roadEnd, roadY)
  ctx.stroke()

  ctx.font = '11px sans-serif'
  ctx.fillStyle = NUMBER_COLOR
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  const actualVisible = Math.min(visibleCount, positions.length)

  // Draw gap labels between consecutive visible trees
  for (let i = 0; i < actualVisible - 1; i++) {
    const x1 = roadStart + positions[i] * (roadEnd - roadStart)
    const x2 = roadStart + positions[i + 1] * (roadEnd - roadStart)
    ctx.fillText('間距', (x1 + x2) / 2, roadY + 12)
  }

  // linear-one: extra gap between last tree and right endpoint
  if (mode === 'linear-one' && actualVisible > 0) {
    const lastX = roadStart + positions[actualVisible - 1] * (roadEnd - roadStart)
    ctx.fillText('間距', (lastX + roadEnd) / 2, roadY + 12)
  }

  // linear-none: extra gap on left (endpoint → first tree) and right (last tree → endpoint)
  if (mode === 'linear-none' && actualVisible > 0) {
    const firstX = roadStart + positions[0] * (roadEnd - roadStart)
    ctx.fillText('間距', (roadStart + firstX) / 2, roadY + 12)
    const lastX = roadStart + positions[actualVisible - 1] * (roadEnd - roadStart)
    ctx.fillText('間距', (lastX + roadEnd) / 2, roadY + 12)
  }

  ctx.font = '24px serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'bottom'
  for (let i = 0; i < actualVisible; i++) {
    const x = roadStart + positions[i] * (roadEnd - roadStart)
    ctx.fillText(TREE_EMOJI, x, roadY - 2)
    ctx.font = '11px sans-serif'
    ctx.fillStyle = '#388e3c'
    ctx.textBaseline = 'top'
    ctx.fillText(`${i + 1}`, x, roadY + 28)
    ctx.font = '24px serif'
    ctx.fillStyle = NUMBER_COLOR
    ctx.textBaseline = 'bottom'
  }

  if (visibleCount >= treeCount) {
    const gapCount = mode === 'linear-both' ? treeCount - 1 : mode === 'linear-none' ? treeCount + 1 : treeCount
    ctx.font = 'bold 13px sans-serif'
    ctx.fillStyle = '#2e7d32'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    ctx.fillText(`共 ${gapCount} 個間隔，共 ${treeCount} 棵樹`, width / 2, 8)
  }
}
