<template>
  <canvas ref="canvas" class="route-particles" aria-hidden="true"></canvas>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvas = ref(null)
let ctx, raf, ro
let nodes = []
let routes = []
let pulses = []

function setup(width, height) {
  const nodeCount = Math.max(8, Math.round((width * height) / 60000))
  nodes = Array.from({ length: nodeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
  }))

  routes = []
  nodes.forEach((node, i) => {
    let nearest = null
    let nearestDist = Infinity
    nodes.forEach((other, j) => {
      if (i === j) return
      const d = Math.hypot(node.x - other.x, node.y - other.y)
      if (d < nearestDist) { nearestDist = d; nearest = j }
    })
    if (nearest !== null) routes.push([i, nearest])
  })

  pulses = routes.map((route, i) => ({
    route,
    progress: (i / routes.length),
    speed: 0.0025 + Math.random() * 0.003,
  }))
}

function draw(width, height) {
  ctx.clearRect(0, 0, width, height)

  ctx.strokeStyle = 'rgba(14, 162, 113, 0.18)'
  ctx.lineWidth = 1
  routes.forEach(([a, b]) => {
    ctx.beginPath()
    ctx.moveTo(nodes[a].x, nodes[a].y)
    ctx.lineTo(nodes[b].x, nodes[b].y)
    ctx.stroke()
  })

  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)'
  nodes.forEach((n) => {
    ctx.beginPath()
    ctx.arc(n.x, n.y, 2, 0, Math.PI * 2)
    ctx.fill()
  })

  ctx.fillStyle = 'rgba(14, 162, 113, 0.9)'
  pulses.forEach((p) => {
    p.progress += p.speed
    if (p.progress > 1) p.progress = 0
    const [a, b] = p.route
    const x = nodes[a].x + (nodes[b].x - nodes[a].x) * p.progress
    const y = nodes[a].y + (nodes[b].y - nodes[a].y) * p.progress
    ctx.beginPath()
    ctx.arc(x, y, 2.5, 0, Math.PI * 2)
    ctx.fill()
  })
}

function loop() {
  const { width, height } = canvas.value
  draw(width, height)
  raf = requestAnimationFrame(loop)
}

function resize() {
  const el = canvas.value
  const parent = el.parentElement
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const width = parent.clientWidth
  const height = parent.clientHeight
  el.width = width * dpr
  el.height = height * dpr
  el.style.width = width + 'px'
  el.style.height = height + 'px'
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  setup(width, height)
}

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  resize()
  loop()
  ro = new ResizeObserver(resize)
  ro.observe(canvas.value.parentElement)
})

onUnmounted(() => {
  if (raf) cancelAnimationFrame(raf)
  if (ro) ro.disconnect()
})
</script>

<style scoped>
.route-particles {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
</style>
