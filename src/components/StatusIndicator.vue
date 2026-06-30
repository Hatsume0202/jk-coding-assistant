<template>
  <div class="status-indicator" :class="`status-indicator--${status}`">
    <!-- Status icon -->
    <div class="status-indicator__icon">
      <!-- Idle: waiting circle -->
      <svg v-if="status === 'idle'" viewBox="0 0 40 40" class="status-icon status-icon--idle">
        <circle cx="20" cy="20" r="16" fill="none" stroke="var(--neon-blue)" stroke-width="2" opacity="0.3"/>
        <circle cx="20" cy="20" r="16" fill="none" stroke="var(--neon-blue)" stroke-width="2"
                stroke-dasharray="100" stroke-dashoffset="25" opacity="0.8">
          <animateTransform attributeName="transform" type="rotate" from="0 20 20" to="360 20 20"
                            dur="3s" repeatCount="indefinite"/>
        </circle>
        <circle cx="20" cy="20" r="3" fill="var(--neon-blue)"/>
      </svg>

      <!-- Scanning: radar sweep -->
      <svg v-else-if="status === 'scanning'" viewBox="0 0 40 40" class="status-icon status-icon--scanning">
        <circle cx="20" cy="20" r="16" fill="none" stroke="var(--accent)" stroke-width="1.5" opacity="0.3"/>
        <circle cx="20" cy="20" r="10" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.2"/>
        <circle cx="20" cy="20" r="4" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.15"/>
        <line x1="20" y1="20" x2="20" y2="4" stroke="var(--accent)" stroke-width="2" opacity="0.8">
          <animateTransform attributeName="transform" type="rotate" from="0 20 20" to="360 20 20"
                            dur="2s" repeatCount="indefinite"/>
        </line>
        <circle cx="20" cy="20" r="3" fill="var(--accent)">
          <animate attributeName="r" values="2;4;2" dur="1.5s" repeatCount="indefinite"/>
        </circle>
      </svg>

      <!-- Analyzing: brain/gear -->
      <svg v-else-if="status === 'analyzing'" viewBox="0 0 40 40" class="status-icon status-icon--analyzing">
        <circle cx="20" cy="20" r="14" fill="none" stroke="var(--neon-purple)" stroke-width="2" opacity="0.3"/>
        <path d="M12 20 Q20 8 28 20 Q20 32 12 20" fill="none" stroke="var(--neon-purple)" stroke-width="2" opacity="0.7">
          <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2s" repeatCount="indefinite"/>
        </path>
        <circle cx="20" cy="14" r="2" fill="var(--neon-purple)" opacity="0.8">
          <animate attributeName="cy" values="14;28;14" dur="3s" repeatCount="indefinite"/>
        </circle>
      </svg>

      <!-- Satisfied: heart/check -->
      <svg v-else-if="status === 'satisfied'" viewBox="0 0 40 40" class="status-icon status-icon--satisfied">
        <circle cx="20" cy="20" r="16" fill="none" stroke="var(--accent-glow)" stroke-width="2" opacity="0.4"/>
        <path d="M12 22 L17 27 L28 14" fill="none" stroke="var(--accent-glow)" stroke-width="3"
              stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="stroke-dasharray" values="0 40;40 0" dur="0.5s" fill="freeze"/>
        </path>
        <circle cx="20" cy="20" r="12" fill="none" stroke="var(--accent-glow)" stroke-width="1" opacity="0.2">
          <animate attributeName="r" values="12;16;12" dur="2s" repeatCount="indefinite"/>
        </circle>
      </svg>
    </div>

    <!-- Status text -->
    <div class="status-indicator__text">
      <span class="status-label">{{ statusLabel }}</span>
      <span class="status-detail">{{ statusDetail }}</span>
    </div>

    <!-- Animated dots -->
    <div v-if="status === 'scanning' || status === 'analyzing'" class="status-indicator__dots">
      <span class="dot" v-for="i in 3" :key="i" :style="{ animationDelay: `${(i - 1) * 0.2}s` }"></span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    default: 'idle',
    validator: (v) => ['idle', 'scanning', 'analyzing', 'satisfied'].includes(v)
  }
})

const statusLabel = computed(() => {
  const labels = {
    idle: '待機中',
    scanning: '走査中',
    analyzing: '解析中',
    satisfied: '合格!'
  }
  return labels[props.status] || '待機中'
})

const statusDetail = computed(() => {
  const details = {
    idle: 'Code酱在等你丢代码过来呢...',
    scanning: '正在扫描代码漏洞，别眨眼~',
    analyzing: 'AI脑细胞全开，分析错误原因中...',
    satisfied: '代码通过检查，算你还有点水平嘛！'
  }
  return details[props.status] || ''
})
</script>

<style scoped>
.status-indicator {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-radius: 20px;
  background: var(--bg-secondary);
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition: all var(--transition-normal);
  min-width: 240px;
}

.status-indicator__icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
}

.status-icon {
  width: 100%;
  height: 100%;
}

.status-indicator__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.status-label {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.status-detail {
  font-size: 11px;
  color: var(--text-secondary);
  line-height: 1.3;
}

/* Status-specific label colors */
.status-indicator--idle .status-label {
  color: var(--neon-blue);
}

.status-indicator--scanning .status-label {
  color: var(--accent);
  animation: hudPulse 1.5s ease-in-out infinite;
}

.status-indicator--analyzing .status-label {
  color: var(--neon-purple);
  animation: hudPulse 1s ease-in-out infinite;
}

.status-indicator--satisfied .status-label {
  color: var(--accent-glow);
}

/* Border glow per status */
.status-indicator--scanning {
  border-color: rgba(255, 59, 92, 0.2);
  box-shadow: 0 0 12px rgba(255, 59, 92, 0.1);
}

.status-indicator--analyzing {
  border-color: rgba(179, 71, 234, 0.2);
  box-shadow: 0 0 12px rgba(179, 71, 234, 0.1);
}

.status-indicator--satisfied {
  border-color: rgba(255, 107, 138, 0.2);
  box-shadow: 0 0 12px rgba(255, 107, 138, 0.1);
}

/* Animated dots */
.status-indicator__dots {
  display: flex;
  gap: 4px;
  margin-left: auto;
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  animation: typingDot 1.4s ease-in-out infinite;
}

.status-indicator--analyzing .dot {
  background: var(--neon-purple);
}
</style>
