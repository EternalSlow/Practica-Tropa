<script setup>
import { computed, useId } from 'vue'
import TopoPattern from './TopoPattern.vue'

const props = defineProps({
  values: { type: Array, default: () => [20, 36, 30, 52, 46, 68, 60, 82, 76, 96] },
  tone: { type: String, default: 'dark' },
  label: { type: String, default: 'Профиль высоты маршрута' },
})

const width = 600
const height = 220
const paddingX = 18
const paddingY = 22
const gradientId = useId()

const geometry = computed(() => {
  const source = props.values.length ? props.values : [0]
  const min = Math.min(...source)
  const max = Math.max(...source)
  const span = max - min || 1
  const step = source.length > 1 ? (width - paddingX * 2) / (source.length - 1) : 0

  const points = source.map((value, index) => {
    const x = paddingX + step * index
    const y = height - paddingY - ((value - min) / span) * (height - paddingY * 2)
    return { x, y }
  })

  const line = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ')
  const area = `${line} L ${width - paddingX} ${height} L ${paddingX} ${height} Z`

  return { points, line, area }
})
</script>

<template>
  <div class="chart" :class="`chart--${tone}`">
    <TopoPattern v-if="tone === 'dark'" :opacity="0.11" :density="9" />
    <svg
      class="chart__svg"
      :viewBox="`0 0 ${width} ${height}`"
      preserveAspectRatio="none"
      role="img"
      :aria-label="label"
    >
      <defs>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1f4a3b" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#1f4a3b" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path v-if="tone === 'light'" :d="geometry.area" :fill="`url(#${gradientId})`" />
      <path class="chart__line" :d="geometry.line" />
      <circle
        v-for="(point, index) in geometry.points"
        :key="index"
        class="chart__dot"
        :cx="point.x"
        :cy="point.y"
        r="3.4"
        vector-effect="non-scaling-stroke"
      />
    </svg>
  </div>
</template>

<style scoped>
.chart {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 120px;
  overflow: hidden;
  border-radius: 10px;
}

.chart--dark {
  background: radial-gradient(120% 150% at 100% 0%, #1c4c3e 0%, #123a30 55%, #0f332b 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
}

.chart--light {
  background: var(--surface-muted);
  box-shadow: inset 0 0 0 1px var(--line);
}

.chart__svg {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
}

.chart__line {
  fill: none;
  stroke: var(--lime);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.chart--light .chart__line {
  stroke: var(--ink);
}

.chart__dot {
  fill: var(--lime);
  stroke: var(--ink);
  stroke-width: 1.5;
}

.chart--light .chart__dot {
  fill: var(--ink);
  stroke: var(--surface);
}
</style>
