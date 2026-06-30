<template>
  <div class="app-root">
    <!-- ===== TOP HEADER ===== -->
    <header class="app-header">
      <div class="header-left">
        <div class="header-logo">
          <span class="logo-icon">🎀</span>
          <span class="logo-text">JK Coding Assistant</span>
        </div>
        <div class="header-hud-line"></div>
      </div>
      <div class="header-center">
        <div class="hud-decorator">
          <span class="hud-diamond"></span>
          <span class="hud-label">HUD · ACTIVE</span>
          <span class="hud-diamond"></span>
        </div>
      </div>
      <div class="header-right">
        <div class="header-status-dot"></div>
        <span class="header-status-text">SYSTEM ONLINE</span>
      </div>
    </header>

    <!-- ===== MAIN CONTENT ===== -->
    <main class="app-main">
      <!-- LEFT: Code酱 Character Zone -->
      <section class="app-left">
        <NeonFrame border-color="var(--accent)" :breathing="true" :glow-intensity="0.8">
          <div class="character-zone">
            <!-- Code酱 Avatar -->
            <div class="character-avatar-wrap">
              <CodeChanAvatar :mood="codeChan.state.mood" />
            </div>

            <!-- Status -->
            <div class="character-status">
              <StatusIndicator :status="codeChan.state.status" />
            </div>

            <!-- Catchphrase / thought bubble -->
            <div class="character-bubble">
              <div class="bubble-tail"></div>
              <p>{{ codeChan.catchphrase.value }}</p>
            </div>

            <!-- Stats -->
            <div class="character-stats">
              <div class="stat-item">
                <span class="stat-label">扫描次数</span>
                <span class="stat-value">{{ codeChan.state.scanCount }}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">傲娇指数</span>
                <div class="stat-bar">
                  <div class="stat-bar-fill" :style="{ width: `${codeChan.state.tsundereLevel * 10}%` }"></div>
                </div>
              </div>
            </div>
          </div>
        </NeonFrame>
      </section>

      <!-- RIGHT: Panel Zone -->
      <section class="app-right">
        <!-- Tab navigation -->
        <nav class="panel-tabs">
          <button
            v-for="tab in tabs" :key="tab.id"
            class="panel-tab"
            :class="{ 'panel-tab--active': activeTab === tab.id }"
            @click="activeTab = tab.id"
          >
            <span class="tab-icon">{{ tab.icon }}</span>
            <span class="tab-label">{{ tab.label }}</span>
            <span v-if="activeTab === tab.id" class="tab-indicator"></span>
          </button>
        </nav>

        <!-- Tab panels -->
        <div class="panel-content">
          <NeonFrame v-show="activeTab === 'editor'" border-color="var(--neon-blue)">
            <CodeEditor
              :is-scanning="isScanning"
              @check-code="handleCheckCode"
            />
          </NeonFrame>

          <NeonFrame v-show="activeTab === 'scanner'" border-color="var(--accent)">
            <BugScanner
              :scanning="isScanning"
              :bug-result="bugResult"
              :scanning-code="scanningCode"
            />
          </NeonFrame>

          <NeonFrame v-show="activeTab === 'chat'" border-color="var(--neon-purple)">
            <ChatPanel />
          </NeonFrame>

          <NeonFrame v-show="activeTab === 'about'" border-color="var(--neon-blue)">
            <div class="about-panel">
              <div class="about-section">
                <h3>👩‍💻 关于 Code酱</h3>
                <p>Code酱是一个搭载在L4自动驾驶汽车上的AI编程助手。</p>
                <p>穿着黑色JK水手服，扎着红色双马尾，傲娇毒舌但编程能力一流！</p>
                <p>她会在你写代码时毫不留情地吐槽，但同时也会给出最专业的修复方案。</p>
              </div>
              <div class="about-section">
                <h3>🔧 功能特性</h3>
                <ul>
                  <li>代码Bug智能扫描与诊断</li>
                  <li>多语言代码语法高亮</li>
                  <li>傲娇风格对话交互</li>
                  <li>车载HUD科技感界面</li>
                  <li>预设Bug代码演示</li>
                </ul>
              </div>
              <div class="about-section">
                <h3>🛠 技术栈</h3>
                <div class="tech-tags">
                  <span class="tech-tag">Vue 3</span>
                  <span class="tech-tag">Vite</span>
                  <span class="tech-tag">Composition API</span>
                  <span class="tech-tag">纯CSS</span>
                  <span class="tech-tag">SVG</span>
                </div>
              </div>
              <div class="about-footer">
                <span>v1.0.0</span>
                <span class="neon-text-red">Made with ❤️ by Code酱</span>
              </div>
            </div>
          </NeonFrame>
        </div>
      </section>
    </main>

    <!-- ===== BOTTOM STATUS BAR ===== -->
    <footer class="app-footer">
      <div class="footer-left">
        <span class="footer-item">
          <span class="footer-dot footer-dot--green"></span>
          L4 自动驾驶 · ACTIVE
        </span>
      </div>
      <div class="footer-center">
        <div class="footer-hud">
          <span v-for="i in 20" :key="i" class="hud-tick" :style="{ animationDelay: `${i * 0.2}s` }"></span>
        </div>
      </div>
      <div class="footer-right">
        <span class="footer-item">{{ currentTime }}</span>
        <span class="footer-item">{{ currentDate }}</span>
        <span class="footer-item">
          <span class="footer-dot footer-dot--blue"></span>
          SYS OK
        </span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import NeonFrame from './components/NeonFrame.vue'
import CodeChanAvatar from './components/CodeChanAvatar.vue'
import StatusIndicator from './components/StatusIndicator.vue'
import CodeEditor from './components/CodeEditor.vue'
import BugScanner from './components/BugScanner.vue'
import ChatPanel from './components/ChatPanel.vue'
import { useCodeChan } from './composables/useCodeChan.js'
import { useCodeSamples } from './composables/useCodeSamples.js'

// Code酱 state
const codeChan = useCodeChan()

// Code samples
const { getSampleById } = useCodeSamples()

// UI state
const activeTab = ref('editor')
const isScanning = ref(false)
const bugResult = ref(null)
const scanningCode = ref('')
const currentTime = ref('')
const currentDate = ref('')

// Tabs
const tabs = [
  { id: 'editor', label: '代码编辑', icon: '📝' },
  { id: 'scanner', label: 'Bug扫描', icon: '🔍' },
  { id: 'chat', label: '对话', icon: '💬' },
  { id: 'about', label: '关于', icon: 'ℹ️' }
]

// Clock
function updateClock() {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('zh-CN', { hour12: false })
  currentDate.value = now.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short'
  })
}

let clockTimer = null

onMounted(() => {
  updateClock()
  clockTimer = setInterval(updateClock, 1000)
})

onBeforeUnmount(() => {
  if (clockTimer) clearInterval(clockTimer)
})

// Handle code check
function handleCheckCode(codeString, bugType) {
  // Start scanning
  isScanning.value = true
  bugResult.value = null
  scanningCode.value = codeString

  codeChan.startScan()

  // Simulate scanning delay (2-3 seconds)
  const scanDuration = 2000 + Math.random() * 1000

  setTimeout(() => {
    // Get result from sample or generate generic
    const sampleId = typeof bugType === 'number' ? bugType : 1
    let result

    if (typeof bugType === 'number') {
      // Known sample
      const sample = getSampleById(sampleId)
      result = {
        bugType: sample.title,
        roastText: sample.roastText,
        fixText: sample.fixText,
        fixedCode: sample.fixedCode
      }
    } else {
      // Custom code - generic response
      result = {
        bugType: '自定义代码',
        roastText: 'ふ〜ん... 这个代码看起来还行，但你确定没有问题吗？Code酱建议你再多检查一下边界条件和错误处理！完璧だと思っても、バグは潜んでいるものよ！',
        fixText: '对于自定义代码，Code酱建议：1) 检查所有输入是否做了类型验证，2) 确保异常处理覆盖了所有分支，3) 使用工具检查潜在的性能问题和内存泄漏。',
        fixedCode: codeString
      }
    }

    // Finish
    bugResult.value = result
    isScanning.value = false

    codeChan.finishScan(result)

    // Auto switch to scanner tab
    activeTab.value = 'scanner'
  }, scanDuration)
}
</script>

<style scoped>
/* ===== LAYOUT ===== */
.app-root {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg-primary);
  overflow: hidden;
}

/* ===== HEADER ===== */
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header-height);
  padding: 0 24px;
  background: var(--bg-secondary);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  flex-shrink: 0;
  position: relative;
  z-index: 10;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  font-size: 22px;
  animation: ponytailSway 3s ease-in-out infinite;
}

.logo-text {
  font-size: 17px;
  font-weight: 900;
  letter-spacing: 0.02em;
  background: linear-gradient(135deg, var(--accent), var(--neon-blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-hud-line {
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, var(--accent), transparent);
  border-radius: 1px;
  opacity: 0.6;
}

.header-center {
  display: flex;
  align-items: center;
}

.hud-decorator {
  display: flex;
  align-items: center;
  gap: 10px;
  opacity: 0.5;
}

.hud-diamond {
  width: 6px;
  height: 6px;
  background: var(--accent);
  transform: rotate(45deg);
  animation: hudPulse 2s ease-in-out infinite;
}

.hud-diamond:last-child {
  animation-delay: 1s;
}

.hud-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: var(--text-muted);
  font-family: 'Fira Code', monospace;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22dd66;
  box-shadow: 0 0 8px rgba(34, 221, 102, 0.5);
  animation: hudPulse 2s ease-in-out infinite;
}

.header-status-text {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--text-muted);
  font-family: 'Fira Code', monospace;
}

/* ===== MAIN CONTENT ===== */
.app-main {
  flex: 1;
  display: flex;
  gap: 0;
  min-height: 0;
  overflow: hidden;
}

/* ===== LEFT PANEL - CHARACTER ZONE ===== */
.app-left {
  width: 320px;
  flex-shrink: 0;
  padding: 16px;
  border-right: 1px solid rgba(255, 255, 255, 0.06);
  background: var(--bg-secondary);
}

.character-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  height: 100%;
}

.character-avatar-wrap {
  flex-shrink: 0;
  margin-top: 8px;
}

.character-status {
  width: 100%;
  display: flex;
  justify-content: center;
}

/* Character thought bubble */
.character-bubble {
  position: relative;
  width: 100%;
  background: var(--bg-panel);
  border: 1px solid rgba(255, 59, 92, 0.15);
  border-radius: 12px;
  padding: 12px 14px;
  animation: slideInUp 0.5s ease-out;
}

.bubble-tail {
  position: absolute;
  top: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-bottom: 8px solid var(--bg-panel);
}

.character-bubble p {
  font-size: 12px;
  line-height: 1.6;
  color: var(--text-secondary);
  margin: 0;
  text-align: center;
}

/* Stats */
.character-stats {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
}

.stat-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.stat-label {
  font-size: 11px;
  color: var(--text-muted);
  white-space: nowrap;
}

.stat-value {
  font-size: 14px;
  font-weight: 700;
  color: var(--accent);
  font-family: 'Fira Code', monospace;
}

.stat-bar {
  flex: 1;
  max-width: 140px;
  height: 4px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.stat-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--accent-glow));
  border-radius: 2px;
  transition: width 0.5s ease;
  box-shadow: 0 0 6px rgba(255, 59, 92, 0.4);
}

/* ===== RIGHT PANEL - TABS + CONTENT ===== */
.app-right {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
}

/* Tab navigation */
.panel-tabs {
  display: flex;
  gap: 2px;
  padding: 10px 16px 0;
  background: var(--bg-secondary);
  flex-shrink: 0;
}

.panel-tab {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
  border-radius: 8px 8px 0 0;
  transition: all var(--transition-normal);
}

.panel-tab:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.03);
}

.panel-tab--active {
  color: var(--text-bright);
  background: var(--bg-panel);
}

.tab-icon {
  font-size: 15px;
}

.tab-label {
  font-weight: 600;
}

.tab-indicator {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 2px;
  background: var(--accent);
  border-radius: 1px 1px 0 0;
  box-shadow: 0 0 8px rgba(255, 59, 92, 0.6);
  animation: slideInUp 0.3s ease-out;
}

/* Panel content */
.panel-content {
  flex: 1;
  padding: 16px;
  overflow: hidden;
  min-height: 0;
}

.panel-content > * {
  height: 100%;
}

/* ===== ABOUT PANEL ===== */
.about-panel {
  padding: 8px;
  overflow-y: auto;
  max-height: 100%;
}

.about-section {
  margin-bottom: 20px;
}

.about-section h3 {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.about-section p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 4px;
}

.about-section ul {
  list-style: none;
  padding: 0;
}

.about-section li {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.8;
  padding-left: 16px;
  position: relative;
}

.about-section li::before {
  content: '▸';
  position: absolute;
  left: 0;
  color: var(--accent);
  font-size: 10px;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tech-tag {
  padding: 4px 12px;
  border-radius: 12px;
  background: rgba(255, 59, 92, 0.1);
  border: 1px solid rgba(255, 59, 92, 0.2);
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
}

.about-footer {
  display: flex;
  justify-content: space-between;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 12px;
  color: var(--text-muted);
}

/* ===== FOOTER / STATUS BAR ===== */
.app-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--footer-height);
  padding: 0 24px;
  background: var(--bg-secondary);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  flex-shrink: 0;
  font-size: 11px;
  font-family: 'Fira Code', monospace;
}

.footer-left,
.footer-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.footer-center {
  display: flex;
  align-items: center;
}

.footer-hud {
  display: flex;
  gap: 3px;
}

.hud-tick {
  width: 2px;
  height: 8px;
  background: var(--text-muted);
  opacity: 0.2;
  animation: hudPulse 3s ease-in-out infinite;
}

.footer-item {
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 6px;
}

.footer-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.footer-dot--green {
  background: #22dd66;
  box-shadow: 0 0 6px rgba(34, 221, 102, 0.5);
}

.footer-dot--blue {
  background: var(--neon-blue);
  box-shadow: 0 0 6px rgba(0, 212, 255, 0.5);
}
</style>
