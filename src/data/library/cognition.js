export const cognition = [
  {
    id: 'cog-first-principles',
    mode: 'cognition',
    lang: 'zh',
    discipline: '认知科学',
    term: '第一性原理',
    termEn: 'First Principles',
    learn: {
      definition: '第一性原理指把一个判断或设计拆到基本事实、机制、约束和量的层面，再从这些要素重新推导结论，而不是沿用类比、惯例或权威说法。它要求区分“已知条件”与“假设”，并检验每个假设是否由实验、数据或机制支持。结果是推导链可审计，修改一个前提时也能看到结论如何变化。',
      origin: '思想源头可追溯到亚里士多德对“第一因”或首要原理的哲学讨论，笛卡尔的方法论怀疑也构成另一支传统；现代工程与商业分析中常被用于成本结构和技术可行性的重估。',
      cases: [
        '团队估算电池成本时，不使用“同类产品大约多少钱”，而把价格拆成钴、锂、隔膜、制造良率和产能利用率，逐项寻找物理与市场约束，从而发现规模与材料替代带来的空间。',
        '评估“客户为什么不续费”时，先列出基本事实：使用频率、故障记录、替换成本、竞品价格和支持工单，再检查原先“价格太高”的判断是否被这些数据支持。'
      ],
      misconceptions: '第一性原理不等于无视专家或从零发明一切；成熟领域中的定律、经验常数和失败案例本身就是基础要素。它适合用于类比掩盖关键假设、成本结构需要重估、或复杂问题需要明确因果链的场合，而不是事事推倒重来。',
      questions: [
        '你现在依赖的类比是什么？它继承了哪些未检验假设？',
        '如果只保留可观察事实和机制，这个问题还剩哪些基本单元？',
        '哪个数字最能检验你的结论？它来自哪里？'
      ]
    },
    scaffold: [
      '我的基本事实、假设和机制分别是：',
      '从这些要素重推出的结论是：',
      '最需要验证的一个前提是：'
    ]
  },
  {
    id: 'cog-mental-models',
    mode: 'cognition',
    lang: 'zh',
    discipline: '认知科学',
    term: '心智模型',
    termEn: 'Mental Models',
    learn: {
      definition: '心智模型指人用来表征系统运行方式的内部或外显框架，包括因果、反馈、约束、角色和概率关系。好的模型压缩复杂世界的细节，让人能预测变化和解释异常；但它也是简化，必须知道适用范围和失效条件。跨领域储备多个模型，可以减少被单一视角锁定的风险。',
      origin: '概念可追溯到肯尼斯·克雷克（Kenneth Craik）1943 年关于心智构建“小规模模型”的论述；查理·芒格在投资实践中推动多元心智模型思想的传播。',
      cases: [
        '运营者用“正反馈回路”理解短视频推荐：越被完播越被分发，越被分发越触发创作者模仿；由此预测热点集中和内容同质化，而不只归因于用户口味。',
        '工程师在评审方案时引入“安全边际”模型，不给最乐观性能估计留满负荷，而是把网络抖动、缓存失效和依赖服务降级都纳入容量假设。'
      ],
      misconceptions: '心智模型不是名人语录收藏，也不是越抽象越高明。模型的价值来自明确变量关系、边界和可检验预测；若一个模型解释一切却无法失败，它更接近叙事而非分析工具。',
      questions: [
        '你解释当前问题时的默认模型是什么？它假定哪些变量不变？',
        '哪个来自其他领域的模型会给出不同预警？',
        '你可以设计什么观察来检验该模型的预测？'
      ]
    },
    scaffold: [
      '我使用的模型及其关键变量是：',
      '该模型的适用边界是：',
      '另一个可用模型带来的预测是：'
    ]
  },
  {
    id: 'cog-chunking',
    mode: 'cognition',
    lang: 'zh',
    discipline: '认知科学',
    term: '组块化',
    termEn: 'Chunking',
    learn: {
      definition: '组块化指依据意义和熟悉结构，把分散的信息单元绑定成可整体处理的一个组块。它不是把更多项目硬塞进记忆，而是用已有知识重新组织材料，例如把随机字母串转成词汇和短语，把棋子布局转成攻防结构。专家之所以显得“看得多”，往往是因为每个组块携带了丰富的关系和经验。',
      origin: '乔治·米勒（George Miller）1956 年的《神奇的数字 7±2》使组块成为短时记忆研究的核心概念；德格鲁特与国际象棋专家研究、蔡斯和西蒙 1973 年的实验进一步说明专长与组块的关系。',
      cases: [
        '新手记忆电话号码逐位复述，负荷迅速上升；熟练者则按运营商号段、稳定词汇或生日结构重组，同样的数字串占用的注意资源更少。',
        '国际象棋大师能短暂记住实战局面中的大量棋子，因为棋子被组织为开局、攻击线和弱点结构；当棋子随机摆放时，其优势显著缩小，说明优势依赖领域结构而非一般记忆力。'
      ],
      misconceptions: '组块化不是速记技巧或机械重复。没有可理解的关系，就无法形成稳定组块；对随机材料硬切分只改变表面形态。专家组块也可能造成误判，熟悉模式会让人把异常情况当作普通情况。',
      questions: [
        '你正在硬记的信息中，哪部分可以按因果或结构重新组织？',
        '你的专业里有哪些熟悉单元，会让新手完全看不懂？',
        '一个可靠组块背后隐藏了什么关系？'
      ]
    },
    scaffold: [
      '我要组织的原始信息是：',
      '它们之间的自然结构是：',
      '我可以命名的核心组块是：'
    ]
  },
  {
    id: 'cog-dual-process-theory',
    mode: 'cognition',
    lang: 'zh',
    discipline: '认知科学',
    term: '双过程理论',
    termEn: 'Dual-Process Theory',
    learn: {
      definition: '双过程理论把思维区分为两个相互作用的加工家族：一类快速、自动、依赖联想和情境线索；另一类较慢、需要工作记忆，能依规则推理、抑制冲动反应并构建假设。两者不是大脑中的两个器官，而是不同计算方式和控制方式的描述，日常判断常由二者接力完成。',
      origin: '思想源头可追溯至威廉·詹姆斯对联想与推理的区分；基思·斯坦诺维奇与韦斯特 2000 年提出 System 1 与 System 2 的表述，卡尼曼 2011 年在《思考，快与慢》中使其广泛传播。',
      cases: [
        '“球拍和球合计 1.10 元，球拍比球贵 1 元，球多少钱？”直觉给出 0.10 元；慢速检查方程才能发现答案是 0.05 元，这一冲突展示了自动反应需要被抑制。',
        '急诊分诊护士对症状迅速形成模式判断，但遇到不典型胸痛时启用规则清单和鉴别诊断，把直觉作为候选而非结论。'
      ],
      misconceptions: 'System 1 不等于错误，训练有素的直觉可以在稳定环境中高效识别模式；System 2 也不天然公正，深思熟虑同样可能用于精致化偏误。二者的价值取决于环境规律是否稳定以及反馈是否及时。',
      questions: [
        '你在哪个稳定领域愿意信任直觉？为什么那里的反馈足够及时？',
        '哪个决策需要先写下规则再执行？',
        '如何给自己的快速判断设计一个减速阀？'
      ]
    },
    scaffold: [
      '我的直觉答案是：',
      '它依赖的模式和边界条件是：',
      '慢速检查要运行的规则是：'
    ]
  },
  {
    id: 'cog-working-memory',
    mode: 'cognition',
    lang: 'zh',
    discipline: '认知科学',
    term: '工作记忆',
    termEn: 'Working Memory',
    learn: {
      definition: '工作记忆是同时存储和加工信息的临时工作台，例如在理解长句时保留开头、等待中间修饰并整合结尾。它与长期记忆不同：容量有限、易受干扰、依赖注意控制，但可以通过长期知识、外部记录和组块化来降低负荷。许多“理解不了”并不是智力不足，而是任务临时超过了工作记忆预算。',
      origin: '由艾伦·巴德利（Alan Baddeley）与格雷厄姆·希奇（Graham Hitch）1974 年提出多成分模型，后来增加情景缓冲器等组件；米勒 1956 年和科万 2001 年的容量研究构成重要背景。',
      cases: [
        '心算 38×17 时，如果同时保留进位、部分积和下一步乘法，错误率上升；写下部分积或拆成 40×17 减 2×17，可以释放加工空间。',
        '调试递归函数时，工程师用调用栈图替代脑内跟踪多层状态；外部表示让注意转向逻辑关系，而不是耗尽于记住每层参数。'
      ],
      misconceptions: '工作记忆有限不等于注意力差或学习能力差，也无需把外部记录视为依赖。真正的问题是设计认知任务时是否承认负荷、减少无关步骤，并把关键状态放到稳定介质上。',
      questions: [
        '你最近一次算错或读不懂，发生在什么认知负荷峰值？',
        '哪些中间状态应写下来而不是脑内保持？',
        '怎样把一个复杂任务拆成只需保留少量信息的一步？'
      ]
    },
    scaffold: [
      '当前任务必须保持的信息是：',
      '我移到外部介质的中间状态是：',
      '简化后的单步操作是：'
    ]
  },
  {
    id: 'cog-schema',
    mode: 'cognition',
    lang: 'zh',
    discipline: '认知科学',
    term: '图式',
    termEn: 'Schema',
    learn: {
      definition: '图式是组织知识的关系结构，它包含对象类别、典型角色、事件顺序和因果关系，使人在信息不完整时能推断缺失部分。图式既帮助理解，也会造成扭曲：符合预期的信息更易被记住，不符合的信息可能被改写、忽略或需要付出更多注意才会被觉察。',
      origin: '弗雷德里克·巴特利特（Frederic Bartlett）1932 年在记忆研究中使用“schema”解释重构性回忆；皮亚杰在儿童认知发展中用同化与顺应描述图式变化，现代认知心理学进一步将其形式化。',
      cases: [
        '读到“医生递给护士器械”时，读者常推断出手术室、层级和器械类型；这些推断来自事件图式，而非文本明说，因此也容易把偏见带进理解。',
        '第一次进入陌生国家的火车站时，旅客会套用熟悉车站图式寻找售票机、站台和检票口；若入口规则不同，必须根据异常标识更新原有结构。'
      ],
      misconceptions: '图式不只是刻板印象，它是理解和学习的必要压缩机制。问题不在使用图式，而在没有意识到图式的默认假设。有效学习需要刻意寻找反例和边界案例，而不是把新材料全部塞入旧类别。',
      questions: [
        '你刚刚用哪些未写出的默认假设补全了信息？',
        '哪个边界案例会让你修改当前图式？',
        '你如何把新概念与已有结构连接而不混淆？'
      ]
    },
    scaffold: [
      '我调用的事件或类别图式是：',
      '它自动补全的假设是：',
      '我需要用反例更新的部分是：'
    ]
  },
  {
    id: 'cog-embodied-cognition',
    mode: 'cognition',
    lang: 'en',
    discipline: '认知科学',
    term: 'Embodied Cognition',
    termEn: '',
    learn: {
      definition: 'Embodied cognition is the view that thinking is shaped by the body, sensorimotor systems, movement possibilities, and the physical or social environment, rather than being produced by a disembodied brain alone. It studies how gestures support mathematical reasoning, how spatial metaphors structure abstract concepts, and how tools and spaces become part of the cognitive system. The claim is not that muscles replace computation, but that the body provides constraints and resources for it.',
      origin: 'Contemporary embodied cognition was strongly articulated by Francisco Varela, Evan Thompson, and Eleanor Rosch in The Embodied Mind (1991), with philosophical roots in Maurice Merleau-Ponty and conceptual roots in Lakoff and Johnson’s work on metaphor.',
      cases: [
        'Students learning symmetry often rotate or flip their hands while explaining transformations; the gesture is not decoration, but a temporary representation that supports reasoning before they can express the rule algebraically.',
        'A surgeon’s performance depends not only on anatomical knowledge but on instrument feel, camera position, table height, and trained motor possibilities; changing the layout changes the cognitive problem even when the formal plan is unchanged.'
      ],
      misconceptions: 'Embodied cognition does not mean every bodily feeling reveals truth, nor that “thinking with the body” is a mystical shortcut. Some famous social-warmth findings have proved difficult to replicate, so strong claims should be evaluated study by study. A careful application asks how tools, posture, gesture, or space change information availability and control.',
      questions: [
        'Which physical arrangement makes your current task easier or harder to think through?',
        'Where do you gesture while explaining, and what would happen if you could not move?',
        'Which abstract idea do you understand through a spatial metaphor?'
      ]
    },
    scaffold: [
      'The bodily and environmental resources in my task are:',
      'One change to tools or space I can test is:',
      'The metaphor I rely on carries:'
    ]
  },
  {
    id: 'cog-attention-residue',
    mode: 'cognition',
    lang: 'en',
    discipline: '认知科学',
    term: 'Attention Residue',
    termEn: '',
    learn: {
      definition: 'Attention residue is the persisting cognitive activation of a task after a person has switched away from it. Because attention does not follow the calendar boundary, part of working memory may still be occupied by an unfinished email, unresolved decision, or emotionally loaded message while the person appears to be working on the next task. The result is slower comprehension, more errors, and a misleading feeling that one is simply less productive than usual.',
      origin: 'The term was introduced in organizational research by Sophie Leroy, especially in her 2009 paper “Why is it so hard to do my work?”, which examined how incomplete tasks impair performance after switching.',
      cases: [
        'A researcher checks a message about a rejected grant ten minutes before an analysis session; the statistical reasoning continues, but the reviewer comments keep intruding and the first hour produces little stable progress.',
        'A manager leaves a meeting where two decisions were postponed, then tries to review a contract; unresolved commitments from the meeting require effortful suppression, reducing the detail available for spotting a clause exception.'
      ],
      misconceptions: 'Attention residue is not laziness or procrastination. Taking breaks is also not the problem; residue mainly follows incomplete goals and unresolved thoughts. A short written handoff, a named next step, or a scheduled return time can reduce the pull without pretending the unfinished task is unimportant.',
      questions: [
        'Which unfinished task follows you into the next block of work?',
        'What is the smallest written next step that would close it for now?',
        'How could you design a transition ritual between meetings and deep work?'
      ]
    },
    scaffold: [
      'The incomplete task I am carrying is:',
      'Its concrete next action and return time are:',
      'The boundary ritual for my next work block is:'
    ]
  }
];
