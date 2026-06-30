<template>
  <div class="bug-scanner">
    <!-- Idle state -->
    <div v-if="!scanning && !bugResult" class="bug-scanner__idle">
      <div class="bug-scanner__prompt">
        <div class="prompt-icon">🐛</div>
        <p class="prompt-title">等待代码检查</p>
        <p class="prompt-desc">在代码编辑器中粘贴代码，然后点击「请Code酱检查代码!」按钮</p>
        <p class="prompt-desc">或者选择预设的Bug代码来体验Code酱的吐槽功力！</p>
      </div>
    </div>

    <!-- Scanning state -->
    <div v-if="scanning" class="bug-scanner__scanning">
      <!-- Scan animation -->
      <div class="scan-display">
        <div class="scan-window">
          <div class="scan-line"></div>
          <div class="scan-grid"></div>
          <pre class="scan-code">{{ scanningCode }}</pre>
        </div>
      </div>

      <!-- Code酱 thinking -->
      <div class="scan-status">
        <div class="scan-status__avatar">
          <CodeChanAvatar mood="scanning" />
        </div>
        <div class="scan-status__bubble">
          <p>{{ currentScanMessage }}</p>
          <div class="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    </div>

    <!-- Result state -->
    <div v-if="!scanning && bugResult" class="bug-scanner__result">
      <!-- Roast bubble -->
      <div class="result-section result-section--roast">
        <div class="result-section__header">
          <span class="section-icon">💢</span>
          <span>Code酱の吐槽</span>
        </div>
        <div class="roast-bubble">
          <div class="roast-bubble__avatar">
            <CodeChanAvatar mood="tsundere" />
          </div>
          <div class="roast-bubble__content">
            <div class="roast-bubble__tail"></div>
            <p>{{ bugResult.roastText }}</p>
          </div>
        </div>
      </div>

      <!-- Fix section -->
      <div class="result-section result-section--fix">
        <div class="result-section__header">
          <span class="section-icon">🔧</span>
          <span>修复方案</span>
        </div>
        <div class="fix-content">
          <p>{{ bugResult.fixText }}</p>
        </div>
      </div>

      <!-- Fixed code -->
      <div class="result-section result-section--code">
        <div class="result-section__header">
          <span class="section-icon">✅</span>
          <span>修复后的代码</span>
        </div>
        <div class="fixed-code-block">
          <pre><code>{{ bugResult.fixedCode }}</code></pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'
import CodeChanAvatar from './CodeChanAvatar.vue'

const props = defineProps({
  scanning: {
    type: Boolean,
    default: false
  },
  bugResult: {
    type: Object,
    default: null
  },
  scanningCode: {
    type: String,
    default: ''
  }
})

const scanMessages = [
  '让Code酱看看... ん？这写的什么鬼？',
  '走査中！代码风格检测中... 唔，有点糟糕...',
  'AI引擎启动！语法分析、逻辑检查、安全扫描...',
  'ここが変だよ！Code酱发现可疑之处了！',
  'ふん〜这个bug也太明显了吧！',
  '解析完成！准备吐槽模式——'
]

const currentScanMessage = ref(scanMessages[0])
let messageTimer = null
let messageIndex = 0

watch(() => props.scanning, (isScanning) => {
  if (isScanning) {
    messageIndex = 0
    currentScanMessage.value = scanMessages[0]
    messageTimer = setInterval(() => {
      messageIndex++
      if (messageIndex < scanMessages.length) {
        currentScanMessage.value = scanMessages[messageIndex]
      }
    }, 800)
  } else {
    if (messageTimer) {
      clearInterval(messageTimer)
      messageTimer = null
    }
  }
})

onBeforeUnmount(() => {
  if (messageTimer) clearInterval(messageTimer)
})
</script>

<style scoped>
.bug-scanner {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

/* ===== Idle State ===== */
.bug-scanner__idle {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bug-scanner__prompt {
  text-align: center;
  padding: 40px;
}

.prompt-icon {
  font-size: 64px;
  margin-bottom: 16px;
  animation: hudPulse 2s ease-in-out infinite;
}

.prompt-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.prompt-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.8;
}

/* ===== Scanning State ===== */
.bug-scanner__scanning {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.scan-display {
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(255, 59, 92, 0.2);
}

.scan-window {
  position: relative;
  height: 180px;
  background: var(--bg-code);
  overflow: hidden;
}

.scan-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 59, 92, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 59, 92, 0.03) 1px, transparent 1px);
  background-size: 20px 20px;
}

.scan-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg,
    transparent,
    rgba(255, 59, 92, 0.8) 20%,
    rgba(255, 107, 138, 0.9) 50%,
    rgba(255, 59, 92, 0.8) 80%,
    transparent
  );
  box-shadow: 0 0 15px rgba(255, 59, 92, 0.5), 0 0 30px rgba(255, 59, 92, 0.2);
  animation: scanLine 1.8s ease-in-out infinite;
  z-index: 2;
}

.scan-code {
  position: relative;
  z-index: 1;
  padding: 12px 16px;
  margin: 0;
  font-size: 11px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.5);
  white-space: pre-wrap;
  font-family: 'Fira Code', monospace;
  filter: blur(0.5px);
}

/* Scan status */
.scan-status {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.scan-status__avatar {
  flex-shrink: 0;
  width: 72px;
  height: 100px;
  overflow: hidden;
  border-radius: 50%;
}

.scan-status__avatar :deep(.codechan-avatar) {
  width: 72px;
  height: 100px;
  transform: scale(1.5);
  transform-origin: center 20px;
}

.scan-status__bubble {
  flex: 1;
  position: relative;
  background: var(--bg-secondary);
  border: 1px solid rgba(255, 59, 92, 0.15);
  border-radius: 12px;
  border-top-left-radius: 4px;
  padding: 12px 16px;
}

.scan-status__bubble p {
  font-size: 13px;
  color: var(--text-primary);
  margin: 0;
}

.typing-indicator {
  display: flex;
  gap: 4px;
  margin-top: 8px;
}

.typing-indicator span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  animation: typingDot 1.4s ease-in-out infinite;
}

.typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
.typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

/* ===== Result State ===== */
.bug-scanner__result {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.result-section {
  border-radius: 8px;
  overflow: hidden;
}

.result-section__header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 13px;
  font-weight: 700;
  color: var(--text-primary);
}

.section-icon {
  font-size: 16px;
}

/* Roast bubble */
.result-section--roast {
  border: 1px solid rgba(255, 59, 92, 0.2);
  background: rgba(255, 59, 92, 0.03);
}

.roast-bubble {
  display: flex;
  gap: 12px;
  padding: 16px;
  align-items: flex-start;
}

.roast-bubble__avatar {
  flex-shrink: 0;
  width: 60px;
  height: 80px;
  overflow: hidden;
  border-radius: 50%;
}

.roast-bubble__avatar :deep(.codechan-avatar) {
  width: 60px;
  height: 80px;
  transform: scale(1.6);
  transform-origin: center 15px;
}

.roast-bubble__content {
  flex: 1;
  position: relative;
  background: var(--bg-panel);
  border: 1px solid rgba(255, 59, 92, 0.2);
  border-radius: 12px;
  border-top-left-radius: 4px;
  padding: 14px 16px;
}

.roast-bubble__tail {
  position: absolute;
  top: 0;
  left: -8px;
  width: 16px;
  height: 16px;
  background: var(--bg-panel);
  border-left: 1px solid rgba(255, 59, 92, 0.2);
  border-bottom: 1px solid rgba(255, 59, 92, 0.2);
  clip-path: polygon(0 100%, 100% 0, 100% 100%);
}

.roast-bubble__content p {
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-primary);
  margin: 0;
}

/* Fix section */
.result-section--fix {
  border: 1px solid rgba(0, 212, 255, 0.15);
  background: rgba(0, 212, 255, 0.02);
}

.fix-content {
  padding: 14px 16px;
}

.fix-content p {
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-secondary);
  margin: 0;
}

/* Fixed code */
.result-section--code {
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.fixed-code-block {
  padding: 12px 16px;
  background: var(--bg-code);
  overflow-x: auto;
}

.fixed-code-block pre {
  margin: 0;
}

.fixed-code-block code {
  font-family: 'Fira Code', 'JetBrains Mono', monospace;
  font-size: 12px;
  line-height: 1.6;
  color: var(--text-primary);
  white-space: pre-wrap;
}
</style>
