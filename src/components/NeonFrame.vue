<template>
  <div
    class="neon-frame"
    :class="{
      'neon-frame--active': active,
      'neon-frame--breathing': breathing
    }"
    :style="frameStyle"
  >
    <div class="neon-frame__border neon-frame__border--top" :style="borderStyle"></div>
    <div class="neon-frame__border neon-frame__border--right" :style="borderStyle"></div>
    <div class="neon-frame__border neon-frame__border--bottom" :style="borderStyle"></div>
    <div class="neon-frame__border neon-frame__border--left" :style="borderStyle"></div>

    <!-- Corner accents -->
    <div class="neon-frame__corner neon-frame__corner--tl" :style="cornerStyle"></div>
    <div class="neon-frame__corner neon-frame__corner--tr" :style="cornerStyle"></div>
    <div class="neon-frame__corner neon-frame__corner--bl" :style="cornerStyle"></div>
    <div class="neon-frame__corner neon-frame__corner--br" :style="cornerStyle"></div>

    <!-- Content -->
    <div class="neon-frame__content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  borderColor: {
    type: String,
    default: 'var(--accent)'
  },
  glowIntensity: {
    type: Number,
    default: 1
  },
  active: {
    type: Boolean,
    default: true
  },
  breathing: {
    type: Boolean,
    default: false
  },
  cornerSize: {
    type: Number,
    default: 12
  }
})

const borderStyle = computed(() => ({
  '--border-color': props.borderColor,
  '--glow-intensity': props.glowIntensity
}))

const cornerStyle = computed(() => ({
  '--corner-color': props.borderColor,
  '--corner-size': `${props.cornerSize}px`,
  '--glow-intensity': props.glowIntensity
}))

const frameStyle = computed(() => ({
  '--frame-glow-color': props.borderColor,
  '--glow-intensity': props.glowIntensity
}))
</script>

<style scoped>
.neon-frame {
  position: relative;
  border-radius: var(--panel-radius);
  background: var(--bg-panel);
  overflow: hidden;
}

.neon-frame__content {
  position: relative;
  z-index: 1;
  padding: var(--panel-padding);
  height: 100%;
}

.neon-frame__border {
  position: absolute;
  background: var(--border-color, var(--accent));
  opacity: calc(0.4 * var(--glow-intensity, 1));
  transition: opacity var(--transition-normal);
}

.neon-frame__border--top,
.neon-frame__border--bottom {
  left: 0;
  right: 0;
  height: 1px;
}

.neon-frame__border--left,
.neon-frame__border--right {
  top: 0;
  bottom: 0;
  width: 1px;
}

.neon-frame__border--top { top: 0; }
.neon-frame__border--bottom { bottom: 0; }
.neon-frame__border--left { left: 0; }
.neon-frame__border--right { right: 0; }

/* Corner accents */
.neon-frame__corner {
  position: absolute;
  width: var(--corner-size, 12px);
  height: var(--corner-size, 12px);
  border-color: var(--corner-color, var(--accent));
  border-style: solid;
  opacity: calc(0.7 * var(--glow-intensity, 1));
  transition: opacity var(--transition-normal);
  z-index: 2;
}

.neon-frame__corner--tl {
  top: 2px;
  left: 2px;
  border-width: 2px 0 0 2px;
  border-radius: 3px 0 0 0;
}

.neon-frame__corner--tr {
  top: 2px;
  right: 2px;
  border-width: 2px 2px 0 0;
  border-radius: 0 3px 0 0;
}

.neon-frame__corner--bl {
  bottom: 2px;
  left: 2px;
  border-width: 0 0 2px 2px;
  border-radius: 0 0 0 3px;
}

.neon-frame__corner--br {
  bottom: 2px;
  right: 2px;
  border-width: 0 2px 2px 0;
  border-radius: 0 0 3px 0;
}

/* Active state */
.neon-frame--active .neon-frame__border {
  box-shadow: 0 0 6px var(--frame-glow-color, var(--accent));
}

.neon-frame--active .neon-frame__corner {
  box-shadow: 0 0 4px var(--corner-color, var(--accent));
}

/* Breathing animation */
.neon-frame--breathing {
  animation: neonFrameBreath 3s ease-in-out infinite;
}

.neon-frame--breathing .neon-frame__border {
  animation: neonBorderBreath 3s ease-in-out infinite;
}

@keyframes neonFrameBreath {
  0%, 100% {
    box-shadow:
      inset 0 0 20px rgba(255, 59, 92, 0.05),
      0 0 10px rgba(255, 59, 92, 0.15);
  }
  50% {
    box-shadow:
      inset 0 0 40px rgba(255, 59, 92, 0.1),
      0 0 25px rgba(255, 59, 92, 0.3),
      0 0 50px rgba(255, 59, 92, 0.1);
  }
}

@keyframes neonBorderBreath {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.8; }
}
</style>
