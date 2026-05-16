const TREE_EMOJI = '🌳'

export function drawCircular(ctx, width, height, visibleCount, params) {
  const { treeCount } = params
  ctx.clearRect(0, 0, width, height)

  const cx = width / 2
  const cy = height / 2
  const radius = Math.min(width, height) / 2 - 36

  ctx.strokeStyle = '#8d6e63'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.stroke()

  const actualVisible = Math.min(visibleCount, treeCount)

  ctx.font = '22px serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (let i = 0; i < actualVisible; i++) {
    const angle = (i / treeCount) * Math.PI * 2 - Math.PI / 2
    const tx = cx + radius * Math.cos(angle)
    const ty = cy + radius * Math.sin(angle)
    ctx.fillText(TREE_EMOJI, tx, ty)
  }

  if (visibleCount >= treeCount) {
    ctx.font = 'bold 13px sans-serif'
    ctx.fillStyle = '#2e7d32'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(`共 ${treeCount} 個間隔，共 ${treeCount} 棵樹`, cx, cy)
  }
}
