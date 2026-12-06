<script setup>
import { computed } from 'vue'

const props = defineProps({
  density: { type: Number, default: 10 },
  color: { type: String, default: '#e2f28e' },
  opacity: { type: Number, default: 0.16 },
})

const paths = computed(() => {
  const result = []
  for (let index = 0; index < props.density; index += 1) {
    const offset = index * 21
    result.push(
      `M -40 ${58 + offset} C 80 ${18 + offset} 176 ${84 + offset} 296 ${50 + offset} S 486 ${8 + offset} 660 ${56 + offset}`,
    )
    result.push(
      `M -40 ${92 + offset} C 118 ${48 + offset} 218 ${118 + offset} 356 ${78 + offset} S 528 ${38 + offset} 660 ${90 + offset}`,
    )
    result.push(
      `M 120 ${20 + offset} C 210 ${-16 + offset} 312 ${44 + offset} 402 ${28 + offset} S 552 ${-8 + offset} 660 ${22 + offset}`,
    )
  }
  return result
})
</script>

<template>
  <svg
    class="topo"
    viewBox="0 0 620 340"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    focusable="false"
  >
    <g fill="none" :stroke="color" :stroke-opacity="opacity" stroke-width="1">
      <path v-for="(path, index) in paths" :key="index" :d="path" />
    </g>
  </svg>
</template>

<style scoped>
.topo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
