/**
 * 预设代码示例数据
 * 4个包含bug的代码示例，用于演示Code酱的代码检查能力
 */
export function useCodeSamples() {
  const samples = [
    {
      id: 1,
      language: 'javascript',
      title: 'JS reduce 缺少初始值',
      description: '数组求和时 reduce 没有提供初始值，空数组时炸裂💥',
      buggyCode: `// ❌ 有Bug的代码 - 请Code酱检查！
const numbers = []

// 计算总价
const total = numbers.reduce((sum, n) => {
  return sum + n.price
})

console.log('总价:', total)`,
      fixedCode: `// ✅ 修复后的代码
const numbers = []

// 计算总价 - 添加初始值0
const total = numbers.reduce((sum, n) => {
  return sum + n.price
}, 0)  // ← 加上初始值！

console.log('总价:', total)`,
      roastText: 'バカ！reduce不加初始值，空数组直接给你来个TypeError！你是想让程序在用户面前崩掉吗？加上", 0"啊笨蛋！',
      fixText: '在 reduce 的第二个参数位置添加初始值 0。这样即使数组为空，也能正确返回 0 而不会抛出 TypeError。'
    },
    {
      id: 2,
      language: 'python',
      title: 'Python 缩进错误',
      description: 'if语句块缩进不一致，Python解释器直接懵了😵',
      buggyCode: `# ❌ 有Bug的代码 - 请Code酱检查！
def calculate_score(answers):
    score = 0
    for ans in answers:
      if ans.is_correct:
      score += ans.points  # 缩进错了！
        print(f"加分: {ans.points}")
    return score`,
      fixedCode: `# ✅ 修复后的代码
def calculate_score(answers):
    score = 0
    for ans in answers:
        if ans.is_correct:
            score += ans.points  # ← 正确缩进4个空格
            print(f"加分: {ans.points}")
    return score`,
      roastText: 'ちょっと待って！Python的缩进是语法的一部分啊！score += 那行和if对齐了，你是想让Python怎么理解？！インデントをちゃんとしなさい！',
      fixText: 'Python 使用缩进定义代码块。if 语句的代码块需要比 if 本身多一级缩进（通常是4个空格）。将 score += ans.points 和 print 都缩进到 if 内部。'
    },
    {
      id: 3,
      language: 'css',
      title: 'CSS 属性名拼写错误',
      description: '把 justify-content 拼成了 justyfy-content，flex布局直接罢工🫠',
      buggyCode: `/* ❌ 有Bug的代码 - 请Code酱检查！ */
.card-container {
  display: flex;
  justyfy-content: space-between;
  align-items: center;
  gap: 20px;
}

.card {
  flex: 1;
  background: var(--bg-panel);
  border-radious: 8px;
  box-shaddow: 0 2px 8px rgba(0,0,0,0.3);
}`,
      fixedCode: `/* ✅ 修复后的代码 */
.card-container {
  display: flex;
  justify-content: space-between;  /* ← 正确拼写 */
  align-items: center;
  gap: 20px;
}

.card {
  flex: 1;
  background: var(--bg-panel);
  border-radius: 8px;       /* ← 正确拼写 */
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);  /* ← 正确拼写 */
}`,
      roastText: 'はぁ？！justyfy？border-radious？box-shaddow？你是用脚打字的吗？CSS属性名都拼不对，浏览器怎么可能认识！一行里面三个拼写错误，才能の無駄遣い！',
      fixText: 'CSS 属性名必须精确匹配标准。justyfy-content → justify-content，border-radious → border-radius，box-shaddow → box-shadow。建议使用编辑器自动补全功能来避免此类拼写错误。'
    },
    {
      id: 4,
      language: 'jsx',
      title: 'React useEffect 缺少依赖',
      description: 'useEffect使用了外部变量但没有加入依赖数组，导致闭包陷阱🪤',
      buggyCode: `// ❌ 有Bug的代码 - 请Code酱检查！
function UserProfile({ userId }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetchUser(userId).then(data => {
      setUser(data)
      setLoading(false)
    })
  }, []) // ← 缺少 userId 依赖！

  // 当 userId 变化时不会重新请求
  return loading ? <Spinner /> : <Profile data={user} />
}`,
      fixedCode: `// ✅ 修复后的代码
function UserProfile({ userId }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchUser(userId).then(data => {
      if (!cancelled) {
        setUser(data)
        setLoading(false)
      }
    })
    return () => { cancelled = true }
  }, [userId]) // ← 正确添加依赖

  // userId 变化时自动重新请求，且有清理函数
  return loading ? <Spinner /> : <Profile data={user} />
}`,
      roastText: 'あのね... useEffect依赖数组写成[]，userId变化时数据不更新，你这是在写静态页面吗？React的闭包陷阱踩得死死的！ちゃんと依存関係を書け！',
      fixText: 'useEffect 中使用的所有外部变量（props、state）都应加入依赖数组。添加 userId 到依赖数组，并添加清理函数（cleanup function）防止在组件卸载后设置状态导致内存泄漏。'
    }
  ]

  function getSampleById(id) {
    return samples.find(s => s.id === id) || samples[0]
  }

  return {
    samples,
    getSampleById
  }
}
