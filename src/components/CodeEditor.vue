<template>
  <div class="code-editor">
    <!-- Header -->
    <div class="code-editor__header">
      <span class="code-editor__title">
        <span class="icon">📝</span> 代码编辑器
      </span>
      <select v-model="selectedSampleId" class="code-editor__select">
        <option :value="null" disabled>-- 选择预设代码 --</option>
        <option v-for="sample in samples" :key="sample.id" :value="sample.id">
          [{{ sample.language.toUpperCase() }}] {{ sample.title }}
        </option>
      </select>
    </div>

    <!-- Code area -->
    <div class="code-editor__area">
      <!-- Line numbers -->
      <div class="code-editor__gutter" ref="gutterRef">
        <div v-for="n in lineCount" :key="n" class="code-editor__line-num">
          {{ n }}
        </div>
      </div>

      <!-- Editor textarea + syntax highlight overlay -->
      <div class="code-editor__editor-wrap">
        <pre class="code-editor__highlight" aria-hidden="true"><code v-html="highlightedCode"></code></pre>
        <textarea
          ref="textareaRef"
          v-model="codeText"
          class="code-editor__textarea code-area"
          :placeholder="placeholder"
          spellcheck="false"
          @scroll="syncScroll"
          @keydown.tab.prevent="insertTab"
        ></textarea>
      </div>
    </div>

    <!-- Footer with check button -->
    <div class="code-editor__footer">
      <div class="code-editor__info">
        <span>{{ languageLabel }}</span>
        <span>{{ codeText.length }} chars</span>
        <span>{{ lineCount }} lines</span>
      </div>
      <button
        class="code-editor__check-btn"
        :disabled="!codeText.trim() || isScanning"
        @click="handleCheck"
      >
        <span class="btn-icon">🔍</span>
        <span>{{ isScanning ? '扫描中...' : '请Code酱检查代码!' }}</span>
        <span class="btn-glow"></span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useCodeSamples } from '../composables/useCodeSamples.js'

const emit = defineEmits(['check-code'])

const props = defineProps({
  isScanning: {
    type: Boolean,
    default: false
  }
})

const { samples } = useCodeSamples()

// State
const selectedSampleId = ref(null)
const codeText = ref('')
const textareaRef = ref(null)
const gutterRef = ref(null)
const placeholder = '// 在这里粘贴你的代码，或者从上方选择预设代码示例...'

// Current sample
const currentSample = computed(() =>
  samples.find(s => s.id === selectedSampleId.value) || null
)

const languageLabel = computed(() =>
  currentSample.value ? currentSample.value.language.toUpperCase() : 'PLAIN TEXT'
)

const lineCount = computed(() => {
  if (!codeText.value) return 1
  return codeText.value.split('\n').length
})

// Watch sample selection
watch(selectedSampleId, (newId) => {
  const sample = samples.find(s => s.id === newId)
  if (sample) {
    codeText.value = sample.buggyCode
  }
})

// Simple syntax highlighting for JS/TS/Python/CSS
const highlightedCode = computed(() => {
  let code = escapeHtml(codeText.value)
  if (!code) return ''

  // Keywords
  const keywords = [
    'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
    'import', 'export', 'from', 'class', 'new', 'this', 'async', 'await',
    'try', 'catch', 'throw', 'def', 'print', 'useState', 'useEffect', 'useRef',
    'true', 'false', 'null', 'undefined', 'void', 'typeof', 'instanceof',
    'switch', 'case', 'break', 'continue', 'default', 'yield', 'extends',
    'static', 'get', 'set', 'of', 'in', 'do'
  ]

  // Highlight keywords
  keywords.forEach(kw => {
    const regex = new RegExp(`\\b(${kw})\\b`, 'g')
    code = code.replace(regex, '<span class="hl-keyword">$1</span>')
  })

  // Strings
  code = code.replace(/(['`"])(?:(?!\1|\\).|\\.)*\1/g,
    '<span class="hl-string">$&</span>')

  // Comments
  code = code.replace(/(\/\/.*$)/gm,
    '<span class="hl-comment">$1</span>')
  code = code.replace(/(\/\*[\s\S]*?\*\/)/g,
    '<span class="hl-comment">$1</span>')
  code = code.replace(/(#.*$)/gm,
    '<span class="hl-comment">$1</span>')

  // Numbers
  code = code.replace(/\b(\d+\.?\d*)\b/g,
    '<span class="hl-number">$1</span>')

  // React JSX tags
  code = code.replace(/(&lt;\/?\w+[\s\S]*?\/?&gt;)/g,
    '<span class="hl-tag">$1</span>')

  // CSS properties
  code = code.replace(/([a-z-]+)(\s*:)/g,
    '<span class="hl-property">$1</span>$2')

  return code
})

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function syncScroll() {
  if (gutterRef.value && textareaRef.value) {
    gutterRef.value.scrollTop = textareaRef.value.scrollTop
  }
}

function insertTab() {
  const ta = textareaRef.value
  if (!ta) return
  const start = ta.selectionStart
  const end = ta.selectionEnd
  codeText.value = codeText.value.substring(0, start) + '  ' + codeText.value.substring(end)
  nextTick(() => {
    ta.selectionStart = ta.selectionEnd = start + 2
  })
}

function handleCheck() {
  if (!codeText.value.trim() || props.isScanning) return

  let bugType = 'custom'
  if (currentSample.value) {
    bugType = currentSample.value.id
  }

  emit('check-code', codeText.value, bugType)
}
</script>

<style scoped>
.code-editor {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 12px;
}

/* Header */
.code-editor__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.code-editor__title {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.code-editor__title .icon {
  font-size: 18px;
}

.code-editor__select {
  flex: 1;
  max-width: 320px;
  padding: 6px 12px;
  border-radius: 6px;
  background: var(--bg-input);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
  outline: none;
  transition: border-color var(--transition-fast);
}

.code-editor__select:focus {
  border-color: var(--accent);
}

.code-editor__select option {
  background: var(--bg-panel);
  color: var(--text-primary);
}

/* Code area */
.code-editor__area {
  display: flex;
  flex: 1;
  min-height: 0;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: var(--bg-code);
}

/* Line number gutter */
.code-editor__gutter {
  flex-shrink: 0;
  width: 44px;
  overflow: hidden;
  background: rgba(0, 0, 0, 0.3);
  border-right: 1px solid rgba(255, 255, 255, 0.06);
  padding: 12px 0;
  user-select: none;
}

.code-editor__line-num {
  height: 20.8px;
  line-height: 20.8px;
  padding-right: 8px;
  text-align: right;
  font-family: 'Fira Code', 'JetBrains Mono', monospace;
  font-size: 11px;
  color: var(--text-muted);
}

/* Editor wrap */
.code-editor__editor-wrap {
  flex: 1;
  position: relative;
  overflow: hidden;
}

.code-editor__highlight {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 12px 14px;
  margin: 0;
  font-family: 'Fira Code', 'JetBrains Mono', monospace;
  font-size: 13px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-wrap: break-word;
  overflow-wrap: break-word;
  overflow: auto;
  color: var(--text-primary);
  pointer-events: none;
  background: transparent;
}

.code-editor__textarea {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  padding: 12px 14px;
  margin: 0;
  border: none;
  outline: none;
  resize: none;
  background: transparent;
  color: transparent;
  caret-color: var(--accent);
  font-family: 'Fira Code', 'JetBrains Mono', monospace;
  font-size: 13px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-wrap: break-word;
  overflow-wrap: break-word;
  overflow: auto;
  z-index: 2;
}

.code-editor__textarea::placeholder {
  color: var(--text-muted);
  opacity: 0.5;
}

/* Syntax highlight colors (visible through transparent textarea) */
.code-editor__highlight :deep(.hl-keyword) {
  color: var(--neon-purple);
}

.code-editor__highlight :deep(.hl-string) {
  color: #98c379;
}

.code-editor__highlight :deep(.hl-comment) {
  color: #5c6370;
  font-style: italic;
}

.code-editor__highlight :deep(.hl-number) {
  color: #d19a66;
}

.code-editor__highlight :deep(.hl-tag) {
  color: #e06c75;
}

.code-editor__highlight :deep(.hl-property) {
  color: #61afef;
}

/* Footer */
.code-editor__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.code-editor__info {
  display: flex;
  gap: 16px;
  font-size: 11px;
  color: var(--text-muted);
  font-family: 'Fira Code', monospace;
}

/* Check button - neon glowing */
.code-editor__check-btn {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 24px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, var(--accent), #e82e55);
  color: white;
  font-size: 14px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  overflow: hidden;
  transition: all var(--transition-normal);
  box-shadow: var(--shadow-neon-red);
}

.code-editor__check-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow:
    0 0 20px rgba(255, 59, 92, 0.5),
    0 0 60px rgba(255, 59, 92, 0.2),
    0 8px 20px rgba(0, 0, 0, 0.3);
}

.code-editor__check-btn:active:not(:disabled) {
  transform: translateY(0);
}

.code-editor__check-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  filter: grayscale(30%);
}

.code-editor__check-btn .btn-glow {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg,
    transparent,
    rgba(255, 255, 255, 0.15),
    transparent
  );
  animation: glowSlide 2.5s ease-in-out infinite;
}

@keyframes glowSlide {
  0% { left: -100%; }
  100% { left: 100%; }
}

.btn-icon {
  font-size: 16px;
}
</style>
