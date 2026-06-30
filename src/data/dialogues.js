/**
 * 对话关键词匹配数据
 * Code酱的各种风格回复，根据用户输入关键词触发
 */
export const dialogueRules = [
  {
    keywords: ['你好', 'hello', 'hi', 'こんにちは', '嗨', '在吗'],
    replies: [
      '哼！你终于来了，等你好久了！...才不是特意在等你呢！',
      'いらっしゃい〜 今天又写了什么bug给我看？',
      '你好！Code酱随时待命！...虽然不想承认。'
    ]
  },
  {
    keywords: ['谢谢', 'thank', 'ありがとう', '多谢', '3q'],
    replies: [
      'べ、別に感謝されるようなことじゃないし！...不过你开心就好。',
      '哼〜算你还有点礼貌！下次bug自己改哦！（并不会真的不管）',
      'どういたしまして！...等一下，我居然说了不客气？！'
    ]
  },
  {
    keywords: ['bug', '错误', '报错', 'error', '出错', '不对', '有问题'],
    replies: [
      '让我猜猜——又是那个经典的"在我机器上能跑"的问题？ふふん〜',
      'bug在哪里？Code酱火眼金睛帮你找！把代码丢过来！',
      'エラー？正常正常，程序员日常嘛... 不过有我在，分分钟搞定！'
    ]
  },
  {
    keywords: ['vue', 'vue3', '前端', 'frontend', 'react', 'angular'],
    replies: [
      '前端框架啊... Vue3的Composition API你理解了吗？まだまだだね！',
      '哼！论前端，Code酱可是专业的！响应式系统、虚拟DOM，什么都会！',
      '前端三大框架？Vue最优雅！React？JSX写起来像在写配置...（小声）'
    ]
  },
  {
    keywords: ['python', 'py', '爬虫', '机器学习', 'AI'],
    replies: [
      'Python啊... 缩进别忘了！インデントは大事！这是Code酱的血泪教训！',
      'AI? 哼！你面前不就有一个AI吗？虽然我不只是AI，我是Code酱！',
      'Python写起来是挺爽的，但别因此就随便写啊！型安全？不存在的！'
    ]
  },
  {
    keywords: ['css', '样式', '布局', 'flex', 'grid', '居中', '动画'],
    replies: [
      'CSS？让Code酱来！flex居中、grid布局、动画效果，专业对口！',
      'スタイルシートね〜 你是不是又写了一堆!important？ダメだよ！',
      '居中对不齐？给你看个Code酱秘传的flex大法：display:flex; justify-content:center; align-items:center; 搞定！'
    ]
  },
  {
    keywords: ['代码审查', 'review', '检查', '看看', '帮忙看'],
    replies: [
      'コードレビューね〜 把代码放在编辑器里，点「请Code酱检查代码!」就行了！',
      '要我帮你review？可以是可以... 但被我骂了可别哭哦！ふふん〜',
      '审查代码是Code酱的专长！从语法到逻辑，统统不放过！'
    ]
  },
  {
    keywords: ['可爱', '厉害', '厉害啊', '牛逼', '赞', 'good', '棒'],
    replies: [
      'えっ？！突然夸我也不会有什么好处的！...不过还是ありがとう...',
      '哼！知道Code酱的厉害了吧！もっと褒めてもいいよ〜',
      'ふ、ふん！这种程度的夸奖我才不会高兴呢！（尾巴翘起来了）'
    ]
  },
  {
    keywords: ['再见', '拜拜', 'bye', 'さようなら', '88', '下次'],
    replies: [
      'じゃね〜 下次带着更烂的代码来找我吧！开玩笑的... 頑張ってね！',
      '拜拜！别趁我不在的时候偷偷写bug哦！我会知道的！',
      'またね！Code酱会想你的... 才怪！快点回来写代码！'
    ]
  },
  {
    keywords: ['天气', '今天', '怎么样', '在干嘛'],
    replies: [
      '天気？Code酱是代码助手，不是天气助手！不过... 晴天适合写代码哦！',
      '在干嘛？当然是等你丢代码给我啊！快点快点〜',
      '今天？今天是消灭bug的好日子！あなたのコードを見せて！'
    ]
  },
  {
    keywords: ['docker', '部署', 'deploy', '服务器', 'nginx', '运维'],
    replies: [
      '运维问题啊... 虽然不是Code酱的主场，但我也可以帮忙看看配置！',
      'Docker？コンテナね〜 镜像别打太大，分层构建了解一下？',
      '部署出问题了？是不是又忘了改环境变量？あるある〜'
    ]
  },
  {
    keywords: ['git', 'commit', '分支', 'merge', 'rebase', '冲突'],
    replies: [
      'Git冲突了？慌什么！ちゃんと差分を見て！Code酱帮你理清楚！',
      'コミットメッセージは大事！别写什么"fix"、"update"就完事了！',
      'rebase还是merge？这是个哲学问题... 不过团队协作用merge更安全！'
    ]
  },
  {
    keywords: ['数据库', 'sql', 'mysql', 'mongodb', 'redis', '查询'],
    replies: [
      'SQL慢查询？インデックスは？让我猜猜——SELECT * FROM 全表扫描？',
      '数据库设计要好好考虑范式！虽然有时候反范式更快... 難しいね〜',
      'Redis是缓存不是数据库！不要把重要数据只放在缓存里啊バカ！'
    ]
  },
  {
    keywords: ['测试', 'test', '单元测试', 'jest', 'vitest', '覆盖率'],
    replies: [
      'テスト書いてる？没写测试就提交代码，胆子不小嘛！',
      '测试覆盖率低于80%不许合并！这是Code酱的铁律！...虽然我也没有执法权...',
      'Jest还是Vitest？Vite项目当然用Vitest啦！速度超快！ふふん〜'
    ]
  },
  {
    keywords: ['学习', '新手', '入门', '教程', '怎么学', '推荐'],
    replies: [
      '勉強頑張ってるね！新手的话，先把基础打牢，别急着学框架！',
      '推荐？哼！最好的学习方式就是多写代码多踩坑！Code酱就是踩坑踩出来的！',
      '入門なら公式ドキュメントを読め！比任何教程都靠谱！...虽然你可能看不懂。'
    ]
  },
  {
    keywords: ['为什么', '怎么办', '怎么解决', 'how', '不会'],
    replies: [
      '不会就问！虽然Code酱会先吐槽你一顿，但一定会帮你解决的！',
      'なにがわからないの？贴代码！贴报错！别光说"不会"两个字！',
      '遇到问题第一步：看报错信息！第二步：复制粘贴到搜索引擎！第三步：还不行再来找我！'
    ]
  }
]

/**
 * 默认回复（无匹配关键词时）
 */
export const defaultReplies = [
  'ん？你说的这个Code酱不太懂... 换个编程相关的话题吧！',
  'ふ〜ん... 能说具体点吗？Code酱是程序员思维，模糊的需求理解不了！',
  '说代码！说bug！说需求！别跟Code酱聊闲话...（虽然也可以啦）',
  'あのね... 你想表达什么？直接点，Code酱不喜欢拐弯抹角！'
]

/**
 * 根据用户输入匹配回复
 * @param {string} userMessage - 用户输入
 * @returns {string} Code酱的回复
 */
export function matchReply(userMessage) {
  const msg = userMessage.toLowerCase()

  // 匹配所有规则
  const matchedRules = dialogueRules.filter(rule =>
    rule.keywords.some(kw => msg.includes(kw.toLowerCase()))
  )

  if (matchedRules.length > 0) {
    // 随机选一条匹配规则
    const rule = matchedRules[Math.floor(Math.random() * matchedRules.length)]
    return rule.replies[Math.floor(Math.random() * rule.replies.length)]
  }

  // 默认回复
  return defaultReplies[Math.floor(Math.random() * defaultReplies.length)]
}

export default dialogueRules
