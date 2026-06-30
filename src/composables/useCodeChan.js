import { reactive, computed } from 'vue'

/**
 * Code酱状态管理 composable
 * 管理Code酱的status（工作状态）和mood（表情/情绪）
 */
export function useCodeChan() {
  const state = reactive({
    status: 'idle',       // idle | scanning | analyzing | satisfied
    mood: 'idle',         // idle | scanning | tsundere | happy | angry
    lastResult: null,     // 最近一次检查结果
    scanCount: 0,         // 累计扫描次数
    tsundereLevel: 0      // 傲娇指数 0-10
  })

  // Mood与Status的映射关系
  const moodMap = {
    idle: 'idle',
    scanning: 'scanning',
    analyzing: 'tsundere',
    satisfied: 'happy'
  }

  // 计算当前傲娇台词
  const catchphrase = computed(() => {
    const phrases = {
      idle: [
        '哼，代码都不给我看，是不是写得太烂了？',
        '待機中... 你最好准备点有挑战性的代码！',
        'まだ？等你半天了，效率真低...',
        'Code酱在线等，急，在线等！'
      ],
      scanning: [
        '让我看看... ん？这里有问题！',
        '走査中！别催，我在认真看呢！',
        '眼睛扫描中——哎呀，这什么糟糕的写法？',
        'ふん〜这个代码风格... 是实习生写的吗？'
      ],
      analyzing: [
        '脳細胞フル回転！让我分析一下这个bug...',
        '嗯... 这里的逻辑简直一团糟！',
        '解析中，请不要对Code酱指手画脚！',
        '看到问题了！你这代码写得也太业余了吧〜'
      ],
      satisfied: [
        'まあまあ〜算你通过了！下次继续努力哦！',
        '合格！虽然还有很多改进空间就是了...',
        'ふふん〜有Code酱在，bug都无处遁形！',
        '完美！...才怪，只是刚好没有明显bug而已！'
      ]
    }
    const pool = phrases[state.status] || phrases.idle
    return pool[Math.floor(Math.random() * pool.length)]
  })

  // 开始扫描
  function startScan() {
    state.status = 'scanning'
    state.mood = 'scanning'
  }

  // 完成扫描，传入结果
  function finishScan(result) {
    state.status = 'satisfied'
    state.mood = 'happy'
    state.lastResult = result
    state.scanCount++
    state.tsundereLevel = Math.min(state.tsundereLevel + 1, 10)

    // 3秒后回归idle
    setTimeout(() => {
      if (state.status === 'satisfied') {
        resetStatus()
      }
    }, 5000)
  }

  // 开始分析（带傲娇态度）
  function startAnalyze() {
    state.status = 'analyzing'
    state.mood = 'tsundere'
  }

  // 如果bug很严重，生气模式
  function getAngry() {
    state.mood = 'angry'
    state.tsundereLevel = Math.min(state.tsundereLevel + 2, 10)

    setTimeout(() => {
      if (state.status === 'analyzing') {
        state.mood = 'tsundere'
      }
    }, 2000)
  }

  // 重置状态
  function resetStatus() {
    state.status = 'idle'
    state.mood = 'idle'
    state.lastResult = null
  }

  return {
    state,
    catchphrase,
    startScan,
    finishScan,
    startAnalyze,
    getAngry,
    resetStatus
  }
}
