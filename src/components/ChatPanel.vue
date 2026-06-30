<template>
  <div class="chat-panel">
    <!-- Message list -->
    <div class="chat-panel__messages" ref="messagesRef">
      <!-- Welcome message -->
      <div v-if="messages.length === 0" class="chat-panel__welcome">
        <div class="welcome-avatar">
          <CodeChanAvatar mood="idle" />
        </div>
        <p class="welcome-text">こんにちは！Code酱です〜</p>
        <p class="welcome-sub">有什么编程问题尽管问！...虽然不保证态度好就是了（哼）</p>
        <div class="welcome-hints">
          <span class="hint-label">试试问我：</span>
          <button v-for="hint in quickHints" :key="hint"
                  class="hint-btn" @click="sendHint(hint)">
            {{ hint }}
          </button>
        </div>
      </div>

      <!-- Messages -->
      <div v-for="(msg, idx) in messages" :key="idx"
           class="chat-message"
           :class="`chat-message--${msg.role}`">
        <!-- Code酱 avatar in reply -->
        <div v-if="msg.role === 'codechan'" class="chat-message__avatar">
          <CodeChanAvatar :mood="getReplyMood(msg.text)" />
        </div>

        <!-- Message bubble -->
        <div class="chat-message__bubble"
             :class="`chat-message__bubble--${msg.role}`">
          <div class="chat-message__sender">
            {{ msg.role === 'user' ? '你' : 'Code酱' }}
          </div>
          <div class="chat-message__text">{{ msg.text }}</div>
          <div class="chat-message__time">{{ msg.time }}</div>
        </div>

        <!-- User avatar placeholder -->
        <div v-if="msg.role === 'user'" class="chat-message__avatar chat-message__avatar--user">
          <div class="user-avatar-placeholder">👤</div>
        </div>
      </div>

      <!-- Typing indicator -->
      <div v-if="isTyping" class="chat-message chat-message--codechan">
        <div class="chat-message__avatar">
          <CodeChanAvatar mood="tsundere" />
        </div>
        <div class="chat-message__bubble chat-message__bubble--codechan">
          <div class="typing-dots">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    </div>

    <!-- Input area -->
    <div class="chat-panel__input">
      <input
        v-model="inputText"
        class="chat-input"
        placeholder="和Code酱聊天..."
        @keydown.enter="sendMessage"
        :disabled="isTyping"
      />
      <button
        class="chat-send-btn"
        @click="sendMessage"
        :disabled="!inputText.trim() || isTyping"
      >
        <span>发送</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, watch } from 'vue'
import { matchReply } from '../data/dialogues.js'
import CodeChanAvatar from './CodeChanAvatar.vue'

const messages = ref([])
const inputText = ref('')
const isTyping = ref(false)
const messagesRef = ref(null)

const quickHints = [
  '你好Code酱！',
  '帮我检查代码',
  'Vue3怎么学？',
  'Python缩进好烦',
  'CSS怎么居中啊'
]

function getReplyMood(text) {
  if (text.includes('！') || text.includes('バカ') || text.includes('笨蛋')) return 'tsundere'
  if (text.includes('合格') || text.includes('通过') || text.includes('ありがとう')) return 'happy'
  if (text.includes('エラー') || text.includes('ダメ')) return 'angry'
  return 'idle'
}

function scrollToBottom() {
  nextTick(() => {
    if (messagesRef.value) {
      messagesRef.value.scrollTop = messagesRef.value.scrollHeight
    }
  })
}

function getTimeString() {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
}

function sendHint(hint) {
  inputText.value = hint
  sendMessage()
}

function sendMessage() {
  const text = inputText.value.trim()
  if (!text || isTyping.value) return

  // Add user message
  messages.value.push({
    role: 'user',
    text,
    time: getTimeString()
  })
  inputText.value = ''
  scrollToBottom()

  // Simulate typing
  isTyping.value = true

  const delay = 600 + Math.random() * 1200
  setTimeout(() => {
    isTyping.value = false
    const reply = matchReply(text)
    messages.value.push({
      role: 'codechan',
      text: reply,
      time: getTimeString()
    })
    scrollToBottom()
  }, delay)
}
</script>

<style scoped>
.chat-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 0;
}

/* Messages area */
.chat-panel__messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 0;
}

/* Welcome screen */
.chat-panel__welcome {
  text-align: center;
  padding: 30px 16px;
}

.welcome-avatar {
  width: 120px;
  height: 160px;
  margin: 0 auto 16px;
  overflow: hidden;
  border-radius: 50%;
}

.welcome-avatar :deep(.codechan-avatar) {
  width: 120px;
  height: 160px;
  transform: scale(1.3);
  transform-origin: center 30px;
}

.welcome-text {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.welcome-sub {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 20px;
}

.welcome-hints {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  align-items: center;
}

.hint-label {
  font-size: 12px;
  color: var(--text-muted);
  width: 100%;
  margin-bottom: 4px;
}

.hint-btn {
  padding: 6px 14px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: var(--bg-secondary);
  color: var(--text-secondary);
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.hint-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: rgba(255, 59, 92, 0.08);
}

/* Message items */
.chat-message {
  display: flex;
  gap: 10px;
  animation: slideInUp 0.3s ease-out;
}

.chat-message--user {
  justify-content: flex-end;
}

.chat-message--codechan {
  justify-content: flex-start;
}

/* Avatar */
.chat-message__avatar {
  flex-shrink: 0;
  width: 40px;
  height: 56px;
  overflow: hidden;
  border-radius: 50%;
}

.chat-message__avatar :deep(.codechan-avatar) {
  width: 40px;
  height: 56px;
  transform: scale(1.8);
  transform-origin: center 12px;
}

.chat-message__avatar--user {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-secondary);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.user-avatar-placeholder {
  font-size: 18px;
}

/* Bubbles */
.chat-message__bubble {
  max-width: 70%;
  padding: 10px 14px;
  border-radius: 14px;
  position: relative;
}

.chat-message__bubble--user {
  background: linear-gradient(135deg, var(--neon-blue), #0088cc);
  color: white;
  border-bottom-right-radius: 4px;
}

.chat-message__bubble--codechan {
  background: var(--bg-panel);
  border: 1px solid rgba(255, 59, 92, 0.15);
  border-bottom-left-radius: 4px;
}

.chat-message__sender {
  font-size: 10px;
  font-weight: 600;
  opacity: 0.7;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.chat-message__text {
  font-size: 13px;
  line-height: 1.6;
}

.chat-message--codechan .chat-message__text {
  color: var(--text-primary);
}

.chat-message__time {
  font-size: 10px;
  opacity: 0.5;
  margin-top: 4px;
  text-align: right;
}

/* Typing indicator in chat */
.typing-dots {
  display: flex;
  gap: 4px;
  padding: 4px 0;
}

.typing-dots span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  animation: typingDot 1.4s ease-in-out infinite;
}

.typing-dots span:nth-child(2) { animation-delay: 0.2s; }
.typing-dots span:nth-child(3) { animation-delay: 0.4s; }

/* Input area */
.chat-panel__input {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: var(--bg-secondary);
}

.chat-input {
  flex: 1;
  padding: 10px 16px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: var(--bg-input);
  color: var(--text-primary);
  font-size: 13px;
  font-family: inherit;
  outline: none;
  transition: border-color var(--transition-fast);
}

.chat-input:focus {
  border-color: var(--accent);
}

.chat-input::placeholder {
  color: var(--text-muted);
}

.chat-send-btn {
  padding: 10px 20px;
  border-radius: 20px;
  border: none;
  background: var(--accent);
  color: white;
  font-size: 13px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.chat-send-btn:hover:not(:disabled) {
  background: var(--accent-glow);
  box-shadow: 0 0 12px rgba(255, 59, 92, 0.4);
}

.chat-send-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
