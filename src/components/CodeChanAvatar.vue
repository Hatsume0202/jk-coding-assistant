<template>
  <div class="codechan-avatar" :class="`codechan-avatar--${mood}`">
    <!-- HUD ring -->
    <div class="avatar-hud-ring"></div>
    <div class="avatar-hud-ring avatar-hud-ring--outer"></div>

    <svg viewBox="0 0 200 280" class="avatar-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- ===== HAIR BACK ===== -->
      <!-- Left ponytail -->
      <g class="ponytail ponytail--left">
        <path d="M68 85 Q40 60 30 120 Q25 155 40 175 Q42 160 38 145 Q35 125 65 100"
              fill="url(#hairRedL)" stroke="#cc0022" stroke-width="1"/>
        <path d="M30 120 Q26 135 32 160" fill="none" stroke="#ff6b8a" stroke-width="2" opacity="0.5"/>
        <!-- Hair tie -->
        <rect x="28" y="115" width="14" height="8" rx="3" fill="#ff3b5c" transform="rotate(-10 35 119)"/>
      </g>

      <!-- Right ponytail -->
      <g class="ponytail ponytail--right">
        <path d="M132 85 Q160 60 170 120 Q175 155 160 175 Q158 160 162 145 Q165 125 135 100"
              fill="url(#hairRedR)" stroke="#cc0022" stroke-width="1"/>
        <path d="M170 120 Q174 135 168 160" fill="none" stroke="#ff6b8a" stroke-width="2" opacity="0.5"/>
        <!-- Hair tie -->
        <rect x="158" y="115" width="14" height="8" rx="3" fill="#ff3b5c" transform="rotate(10 165 119)"/>
      </g>

      <!-- ===== BODY / SAILOR UNIFORM ===== -->
      <g class="body-group">
        <!-- Neck -->
        <rect x="88" y="155" width="24" height="20" rx="4" fill="#ffe4c4"/>

        <!-- Sailor collar back -->
        <path d="M58 170 L100 155 L142 170 L130 220 L70 220 Z"
              fill="var(--jk-black)" stroke="#2a2a4e" stroke-width="1.5"/>

        <!-- White collar stripes -->
        <line x1="60" y1="180" x2="140" y2="180" stroke="#f0f0f5" stroke-width="2"/>
        <line x1="62" y1="188" x2="138" y2="188" stroke="#f0f0f5" stroke-width="2"/>
        <line x1="64" y1="196" x2="136" y2="196" stroke="#f0f0f5" stroke-width="2"/>

        <!-- Sailor collar front (V-neck) -->
        <path d="M55 170 L100 150 L145 170 L135 200 L100 195 L65 200 Z"
              fill="none" stroke="#f0f0f5" stroke-width="2"/>

        <!-- Red bow ribbon -->
        <g class="bow-ribbon">
          <path d="M88 166 Q100 155 112 166 Q100 172 88 166" fill="#ff3b5c"/>
          <path d="M84 168 Q74 160 72 172 Q80 170 88 168" fill="#ff3b5c"/>
          <path d="M116 168 Q126 160 128 172 Q120 170 112 168" fill="#ff3b5c"/>
          <circle cx="100" cy="168" r="5" fill="#ff6b8a"/>
        </g>
      </g>

      <!-- ===== FACE ===== -->
      <g class="face-group">
        <!-- Face shape -->
        <ellipse cx="100" cy="110" rx="45" ry="50" fill="#ffe4c4"/>

        <!-- ===== HAIR FRONT ===== -->
        <!-- Main hair -->
        <ellipse cx="100" cy="72" rx="50" ry="40" fill="var(--jk-black)"/>

        <!-- Hair bangs left -->
        <path d="M52 75 Q50 45 65 35 Q58 55 56 78" fill="var(--jk-black)"/>
        <path d="M60 70 Q58 40 70 30 Q63 50 64 73" fill="var(--jk-black)"/>

        <!-- Hair bangs center -->
        <path d="M70 30 Q85 22 100 25 Q90 35 82 42" fill="var(--jk-black)"/>
        <path d="M95 26 Q100 24 105 26" fill="var(--jk-black)"/>

        <!-- Hair bangs right -->
        <path d="M148 75 Q150 45 135 35 Q142 55 144 78" fill="var(--jk-black)"/>
        <path d="M140 70 Q142 40 130 30 Q137 50 136 73" fill="var(--jk-black)"/>

        <!-- Hair side strands -->
        <path d="M52 72 Q48 100 50 130 Q52 120 54 100 Q55 85 54 73" fill="var(--jk-black)"/>
        <path d="M148 72 Q152 100 150 130 Q148 120 146 100 Q145 85 146 73" fill="var(--jk-black)"/>

        <!-- ===== EYES ===== -->
        <g class="eyes-group">
          <!-- Left eye white -->
          <ellipse cx="80" cy="105" rx="10" ry="11" fill="white" stroke="#ddd" stroke-width="0.5"/>
          <!-- Left iris/pupil -->
          <ellipse cx="81" cy="106" :rx="leftPupilRx" :ry="leftPupilRy" fill="#2a1a3e"/>
          <!-- Left highlight -->
          <circle cx="77" cy="102" r="2.5" fill="white"/>
          <circle cx="83" cy="108" r="1" fill="white" opacity="0.6"/>

          <!-- Right eye white -->
          <ellipse cx="120" cy="105" rx="10" ry="11" fill="white" stroke="#ddd" stroke-width="0.5"/>
          <!-- Right iris/pupil -->
          <ellipse cx="121" cy="106" :rx="rightPupilRx" :ry="rightPupilRy" fill="#2a1a3e"/>
          <!-- Right highlight -->
          <circle cx="117" cy="102" r="2.5" fill="white"/>
          <circle cx="123" cy="108" r="1" fill="white" opacity="0.6"/>
        </g>

        <!-- ===== EYEBROWS ===== -->
        <g class="eyebrows-group">
          <path :d="leftEyebrow" fill="none" stroke="#1a1a2e" stroke-width="2.5" stroke-linecap="round"/>
          <path :d="rightEyebrow" fill="none" stroke="#1a1a2e" stroke-width="2.5" stroke-linecap="round"/>
        </g>

        <!-- ===== BLUSH ===== -->
        <ellipse cx="68" cy="118" rx="7" ry="4" fill="#ffb3b3" opacity="0.45"/>
        <ellipse cx="132" cy="118" rx="7" ry="4" fill="#ffb3b3" opacity="0.45"/>

        <!-- ===== MOUTH ===== -->
        <g class="mouth-group">
          <!-- Idle: small line -->
          <path v-if="mood === 'idle'"
                d="M93 127 Q100 131 107 127"
                fill="none" stroke="#cc5566" stroke-width="1.8" stroke-linecap="round"/>

          <!-- Scanning: slightly open (o-shape) -->
          <ellipse v-else-if="mood === 'scanning'"
                   cx="100" cy="129" rx="5" ry="4"
                   fill="#cc3344" opacity="0.8"/>

          <!-- Tsundere: wavy smirk -->
          <path v-else-if="mood === 'tsundere'"
                d="M90 126 Q95 122 100 127 Q105 132 110 125"
                fill="none" stroke="#cc5566" stroke-width="1.8" stroke-linecap="round"/>

          <!-- Happy: wide smile -->
          <path v-else-if="mood === 'happy'"
                d="M88 125 Q100 138 112 125"
                fill="#ff6688" stroke="#cc3344" stroke-width="1" opacity="0.8"/>
          <path v-else-if="mood === 'happy'"
                d="M90 125 Q100 136 110 125"
                fill="none" stroke="#cc3344" stroke-width="1.2" stroke-linecap="round"/>

          <!-- Angry: gritted teeth -->
          <path v-else-if="mood === 'angry'"
                d="M88 128 L112 128 L112 132 L88 132 Z"
                fill="#cc3344" stroke="#991122" stroke-width="1"/>
          <line v-if="mood === 'angry'" x1="90" y1="130" x2="110" y2="130"
                stroke="white" stroke-width="1.5"/>
        </g>

        <!-- ===== ANGER MARK (visible when angry) ===== -->
        <g v-if="mood === 'angry'" class="anger-mark">
          <path d="M142 90 L152 78 M152 90 L142 78"
                stroke="#ff3b5c" stroke-width="2.5" stroke-linecap="round"/>
        </g>

        <!-- ===== SWEAT DROP (visible when tsundere) ===== -->
        <g v-if="mood === 'tsundere'" class="sweat-drop">
          <path d="M55 80 Q52 88 55 94 Q58 88 55 80"
                fill="#66ccff" opacity="0.6"/>
        </g>
      </g>
    </svg>

    <!-- Scanning overlay effect -->
    <div v-if="mood === 'scanning'" class="scan-overlay"></div>

    <!-- Particle effects for happy -->
    <div v-if="mood === 'happy'" class="happy-particles">
      <span v-for="i in 6" :key="i" class="particle"
            :style="{ left: `${60 + Math.random() * 80}px`, animationDelay: `${i * 0.2}s` }">
        ✨
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  mood: {
    type: String,
    default: 'idle',
    validator: (v) => ['idle', 'scanning', 'tsundere', 'happy', 'angry'].includes(v)
  }
})

// Eye shapes based on mood
const leftPupilRx = computed(() => {
  if (props.mood === 'scanning') return 2.5
  if (props.mood === 'happy') return 4
  return 4
})

const leftPupilRy = computed(() => {
  if (props.mood === 'scanning') return 8  // narrowed (scanning)
  if (props.mood === 'happy') return 4     // round
  if (props.mood === 'angry') return 5
  return 5.5
})

const rightPupilRx = computed(() => leftPupilRx.value)
const rightPupilRy = computed(() => leftPupilRy.value)

// Eyebrow shapes
const leftEyebrow = computed(() => {
  switch (props.mood) {
    case 'idle': return 'M70 90 Q80 86 90 90'
    case 'scanning': return 'M70 88 Q78 86 88 88'
    case 'tsundere': return 'M68 92 Q80 86 90 88'
    case 'happy': return 'M70 88 Q80 84 90 88'
    case 'angry': return 'M68 88 L92 94'
    default: return 'M70 90 Q80 86 90 90'
  }
})

const rightEyebrow = computed(() => {
  switch (props.mood) {
    case 'idle': return 'M110 90 Q120 86 130 90'
    case 'scanning': return 'M112 88 Q120 86 128 88'
    case 'tsundere': return 'M110 88 Q120 86 132 92'
    case 'happy': return 'M110 88 Q120 84 130 88'
    case 'angry': return 'M108 94 L132 88'
    default: return 'M110 90 Q120 86 130 90'
  }
})
</script>

<style scoped>
.codechan-avatar {
  position: relative;
  width: 200px;
  height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-svg {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3));
}

/* HUD rings */
.avatar-hud-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 180px;
  height: 180px;
  border-radius: 50%;
  border: 1px solid var(--accent);
  opacity: 0.15;
  pointer-events: none;
}

.avatar-hud-ring--outer {
  width: 210px;
  height: 210px;
  border-color: var(--neon-blue);
  opacity: 0.08;
  border-style: dashed;
  animation: spin 20s linear infinite;
}

/* Ponytail animation */
.ponytail--left {
  transform-origin: 68px 85px;
  animation: ponytailSway 4s ease-in-out infinite;
}

.ponytail--right {
  transform-origin: 132px 85px;
  animation: ponytailSway 4s ease-in-out infinite 0.3s;
}

/* Scan overlay */
.scan-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg,
    transparent 0%,
    rgba(0, 212, 255, 0.6) 20%,
    rgba(0, 212, 255, 0.9) 50%,
    rgba(0, 212, 255, 0.6) 80%,
    transparent 100%
  );
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.4);
  animation: scanLine 2s ease-in-out infinite;
  pointer-events: none;
}

/* Happy particles */
.happy-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
}

.particle {
  position: absolute;
  bottom: 50%;
  font-size: 12px;
  animation: particleFloat 2s ease-out infinite;
  opacity: 0;
}

/* Status-specific modifications */
.codechan-avatar--scanning .avatar-hud-ring {
  border-color: var(--accent);
  opacity: 0.25;
  animation: hudPulse 1.5s ease-in-out infinite;
}

.codechan-avatar--angry .avatar-hud-ring {
  border-color: var(--accent);
  opacity: 0.3;
}

.codechan-avatar--happy .avatar-hud-ring {
  border-color: var(--accent-glow);
  opacity: 0.2;
}

/* Anger mark animation */
.anger-mark {
  animation: hudPulse 0.6s ease-in-out infinite;
}

/* Sweat drop animation */
.sweat-drop {
  animation: slideInUp 2s ease-out infinite;
}
</style>
