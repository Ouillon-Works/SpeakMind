export const psychology = [
  {
    id: 'psy-metacognition',
    mode: 'cognition',
    lang: 'zh',
    discipline: '心理学',
    term: '元认知',
    termEn: 'Metacognition',
    learn: {
      definition: '元认知是对自己认知过程本身的认知与调控能力，通俗地说就是“思考自己的思考”。它包括元认知知识（知道自己怎么学最有效）、元认知体验（意识到自己困惑或掌握）和元认知监控（规划、检查、调整学习策略）三个成分。掌握它的人不只关心答案是否正确，还会追问证据是否充分、方法是否合适、下一步该换策略还是继续深化。',
      origin: '由美国发展心理学家约翰·弗拉维尔（John Flavell）于 1976 年正式提出，此后成为教育心理学与学习科学的核心概念。',
      cases: [
        '复习时先自问“这个章节我真正懂了吗”，并尝试不看材料复述论证链条，而不是机械地重读划线——这是用元认知监控学习效果。',
        '科研中写完初稿后停下来检查“这段论证的前提成立吗、反例在哪里”，是用元认知监控自己的推理过程。'
      ],
      misconceptions: '元认知强不等于智商高，它是一种可训练的监控习惯；聪明人不一定善于觉察自己的理解盲区，这正是达克效应的来源之一。元认知也不等于反复自我批评，有效的监控要服务于下一步行动。',
      questions: [
        '你上次意识到“自己其实没懂”是在什么情境下？当时是什么信号提醒了你？',
        '如果给每天的学习加一个元认知检查点，你会设计什么问题问自己？',
        '元认知和复盘（事后总结）有什么区别和联系？'
      ]
    },
    scaffold: [
      '用一句话说清这个概念：',
      '它推翻或补充了我过去的哪个做法：',
      '未来一周我可以在哪里刻意使用它：'
    ]
  },
  {
    id: 'psy-cognitive-dissonance',
    mode: 'cognition',
    lang: 'zh',
    discipline: '心理学',
    term: '认知失调',
    termEn: 'Cognitive Dissonance',
    learn: {
      definition: '认知失调指人在同时持有相互冲突的认知时产生的心理不适，例如“我重视健康”与“我长期熬夜”发生冲突。为了恢复一致，人可能改变行为、增加新的合理化理由，或降低某个信念的重要性。它解释的不是愚蠢，而是自我概念被证据威胁时，思维如何快速修补裂缝。',
      origin: '由美国社会心理学家利昂·费斯廷格（Leon Festinger）于 1957 年系统提出；他与卡尔史密斯 1959 年的一美元实验成为经典研究。',
      cases: [
        '一个人公开提倡健康作息，却连续加班到凌晨，于是强调“我的项目特别重要”。这时新增的理由降低了冲突感，却没有解决作息问题。',
        '实验参与者被少量报酬诱导向他人描述枯燥任务，之后更容易报告任务有趣；外部理由不足时，人会改变态度来解释自己的行为。'
      ],
      misconceptions: '认知失调不等于说谎或虚伪，它常常在意识之外发生。识别它的价值在于区分“我真的有证据”与“我需要一个理由让选择显得合理”，而不是简单责备自己言行不一。',
      questions: [
        '你最近一次为某个选择补充理由时，那个理由是事前决策依据，还是事后安慰剂？',
        '如果必须用外部证据检验这个理由，你会收集什么材料？',
        '哪种自我信念让你最难承认相反证据？'
      ]
    },
    scaffold: [
      '我正在协调的两个冲突认知是：',
      '我为它们各自提供的证据是：',
      '更诚实的下一步行动是：'
    ]
  },
  {
    id: 'psy-dunning-kruger',
    mode: 'cognition',
    lang: 'zh',
    discipline: '心理学',
    term: '达克效应',
    termEn: 'Dunning-Kruger Effect',
    learn: {
      definition: '达克效应指能力不足的人往往高估自己的表现，因为判断答案是否正确本身也需要同一领域的技能。与此同时，高能力者有时会低估自己的相对优势，误以为别人也容易掌握同样的内容。它不是固定人格标签，而是能力与自我评估之间的校准问题。',
      origin: '由贾斯汀·克鲁格（Justin Kruger）与大卫·邓宁（David Dunning）在 1999 年的论文中提出，后续研究围绕效应边界与统计解释展开。',
      cases: [
        '刚学两周电子表格的人可能觉得自己“基本都会”，因为他还不知道函数嵌套、数据清洗和错误检查的存在；真正的难点尚未进入视野。',
        '资深审稿人常在评价中列出多种不确定因素，反而显得没有初学者那么笃定；这种谨慎来自知道失败路径，而不是能力不足。'
      ],
      misconceptions: '常见的“愚昧山峰”曲线不是纵贯一生的成长曲线，也不表示低能力者永远更自信。更稳妥的用法是把信心和可检验表现分开记录，并寻找外部反馈来校准两者。',
      questions: [
        '在哪个领域你的信心最高？可以用什么可检验任务来给这份信心定价？',
        '你身边谁的反馈能指出你尚未看见的盲区？',
        '当你比初学者强一点时，你会怎样描述自己的水平？'
      ]
    },
    scaffold: [
      '我评估自己能力的依据是：',
      '一个能暴露盲区的小测试是：',
      '我需要请教的对象和具体问题是：'
    ]
  },
  {
    id: 'psy-anchoring',
    mode: 'cognition',
    lang: 'zh',
    discipline: '心理学',
    term: '锚定效应',
    termEn: 'Anchoring Effect',
    learn: {
      definition: '锚定效应指人在估计数值、价值或时间时，会不自觉地受初始信息影响，即使知道该信息不可靠也难以完全摆脱。心理机制包括初始值激活相关知识、后续调整不足，以及把注意力选择性放在锚点附近的证据上。它是谈判、预算和预测中常见但常被低估的偏差。',
      origin: '由阿莫斯·特沃斯基（Amos Tversky）与丹尼尔·卡尼曼（Daniel Kahneman）在 1974 年关于判断启发式的论文中经典化。',
      cases: [
        '需求会前，干系人随口说“两周应该够吧”。之后团队即使改为三周，仍常围绕两周这个锚点组织论证，而不是从任务拆解和风险余量重新计算。',
        '看到旧房源标价远高于成交历史后，买家会把后续报价判断为“便宜”，即使周边可比成交价支持更低估值。'
      ],
      misconceptions: '锚定不只影响经验不足的人，提醒自己“别被影响”也未必能消除。更有效的做法是先独立写下估算，再引入外部参照，并把估算过程拆成可核查的分项。',
      questions: [
        '你最近一次重要判断的初始锚是什么？它来自数据、他人随口一说，还是上一个项目的惯性？',
        '如果先独立估算再看别人的数字，你的结论会改变吗？',
        '在谈判中，你如何为自己准备一个既可信又不夸张的参照点？'
      ]
    },
    scaffold: [
      '影响我判断的初始数字是：',
      '我在听到它之前的独立估计是：',
      '我可以引入的客观参照是：'
    ]
  },
  {
    id: 'psy-loss-aversion',
    mode: 'cognition',
    lang: 'zh',
    discipline: '心理学',
    term: '损失厌恶',
    termEn: 'Loss Aversion',
    learn: {
      definition: '损失厌恶指损失带来的心理冲击通常大于同等收益带来的愉悦，许多研究中损失的心理权重约为收益的两倍左右，但具体倍数随情境变化。它会导致人们为避免确定损失而承担更大风险，也会让改变现状的代价被高估，从而强化维持现状的倾向。',
      origin: '由丹尼尔·卡尼曼（Daniel Kahneman）与阿莫斯·特沃斯基（Amos Tversky）在 1979 年前景理论中提出。',
      cases: [
        '一个团队明知项目假设已被削弱，仍继续投入，因为停止意味着承认沉没投入失败；这里损失的痛感放大了结束项目的心理成本。',
        '医疗决策中，同一疗效若被表述为“降低死亡风险”或“提高存活率”，患者的选择可能不同；框架改变了收益与损失的心理账户。'
      ],
      misconceptions: '损失厌恶不等于胆小，也不意味着人永远不会冒险；面对确定损失时，人反而可能变得更激进。它也不是永久性格，情境、参照点和安全感都会改变其强度。',
      questions: [
        '你目前最怕失去的是什么？这个损失是实际损失、身份损失，还是机会成本？',
        '如果把选择写成收益框架，你的判断会变吗？',
        '哪个决定只是因为改变看起来太痛而拖延了？'
      ]
    },
    scaffold: [
      '我定义损失的参照点是：',
      '同一选择改写成收益后的表述是：',
      '抛开心理痛感后的净期望是：'
    ]
  },
  {
    id: 'psy-flow',
    mode: 'cognition',
    lang: 'zh',
    discipline: '心理学',
    term: '心流',
    termEn: 'Flow',
    learn: {
      definition: '心流指全神贯注、行动与意识融合的深度投入状态，常出现在挑战与技能相匹配、目标清晰、反馈及时、掌控感较强的活动中。时间感可能变快或变慢，自我评价暂时退场，活动本身成为回报。它既可能发生在创作中，也可能出现在高要求的运动、手术或协作中。',
      origin: '由美籍匈牙利裔心理学家米哈里·契克森米哈赖（Mihaly Csikszentmihalyi）在 1975 年前后开始研究，并在 1990 年的著作中系统阐述。',
      cases: [
        '写作者把手机移到另一个房间，设定一个只完成 400 字的小目标；难度刚好能占用全部注意，修改和生成交替推进，两小时后才发现时间已经过去。',
        '经验丰富的攀岩者并不把岩壁当作恐怖刺激，而是在路线解读、身体控制和即时反馈之间保持紧凑循环；高挑战被高技能吸收，焦虑降到可承受范围。'
      ],
      misconceptions: '心流不是简单的放松或快乐，也不是刷短视频时的被动兴奋。它需要结构和难度，过度简单会无聊，过度困难会焦虑。此外，心流也可能出现在高风险活动里，因此不能把“感觉良好”直接等同于长期价值。',
      questions: [
        '你最近一次忘记时间是在做什么？当时的任务难度和反馈来自哪里？',
        '本周你如何设计一个“跳一跳够得着”的工作单元？',
        '哪些干扰最容易把你从心流中拉出来？'
      ]
    },
    scaffold: [
      '我的心流活动及其条件是：',
      '我要设定的清晰目标和边界是：',
      '我需要移除的一个干扰是：'
    ]
  },
  {
    id: 'psy-confirmation-bias',
    mode: 'cognition',
    lang: 'zh',
    discipline: '心理学',
    term: '确认偏误',
    termEn: 'Confirmation Bias',
    learn: {
      definition: '确认偏误指人在搜寻、解释、记忆和传播信息时，系统偏向支持既有信念的证据；相反证据则被要求更严格、更容易被遗忘或重新解释。它未必来自恶意，常常是认知系统为了降低不确定性和维护身份认同而产生的倾向。',
      origin: '相关实验可追溯至彼得·沃森（Peter Wason）1960 年代的规则发现任务；雷·尼克尔森（Raymond Nickerson）1998 年的综述进一步系统化了这一概念。',
      cases: [
        '研究者只检索支持自己假设的关键词，把不一致结果归为样本问题；完整的文献综述则应预先写下会推翻假设的证据类型。',
        '经理相信某位员工不可靠，于是详细记录其迟到，却把他人同样行为解释为临时困难；证据收集标准因身份预设而不同。'
      ],
      misconceptions: '确认偏误不是“别人头脑简单”的缺陷，受过训练的人也可能更擅长为错误立场组织材料。给相反观点少量版面也不等于平衡，关键在于是否预先设定可判伪标准。',
      questions: [
        '为了检验你的观点，你会主动寻找什么证据来推翻它？',
        '你最近读到的哪条信息只强化了已有立场？',
        '谁能扮演你的高质量反方，而不只是唱反调？'
      ]
    },
    scaffold: [
      '我想检验的信念是：',
      '能推翻它的最小观察或数据是：',
      '我愿意预先接受的标准是：'
    ]
  },
  {
    id: 'psy-survivorship-bias',
    mode: 'cognition',
    lang: 'en',
    discipline: '心理学',
    term: 'Survivorship Bias',
    termEn: '',
    learn: {
      definition: 'Survivorship bias is an error of evidence selection: we reason from the people, products, buildings, or funds that remain visible, while the failures that would change the conclusion have dropped out of the dataset. The problem is not that successful cases are dishonest; it is that the process deciding which cases survive has already filtered the sample. A serious analysis therefore begins by asking what is missing and why it is missing.',
      origin: 'The idea is classically illustrated by Second World War aircraft analysis, in which statistician Abraham Wald argued that armor should consider the planes that did not return, not only the bullet-hole pattern on those that did.',
      cases: [
        'A company interviews only its most successful founders and extracts shared habits such as boldness and sleeping little; failed founders with the same habits are absent from the sample, so the habits may be common rather than causal.',
        'An investment newsletter highlights funds that survived ten years of performance reporting; funds closed for poor returns disappear from the advertised average, making the surviving pool look stronger than the industry as a whole.'
      ],
      misconceptions: 'Survivorship bias does not mean success stories are useless or that every winner was merely lucky. It means the denominator matters: before copying a strategy, identify the full population that attempted it and the rule that removed the invisible cases.',
      questions: [
        'Which cases should have entered your sample but were removed before you saw the data?',
        'What selection rule made the visible examples more likely to be successful?',
        'If you could study the failures instead, what would you measure first?'
      ]
    },
    scaffold: [
      'The visible cases I am reasoning from are:',
      'The missing cases and the filter are:',
      'A more complete comparison group is:'
    ]
  },
  {
    id: 'psy-delayed-gratification',
    mode: 'cognition',
    lang: 'zh',
    discipline: '心理学',
    term: '延迟满足',
    termEn: 'Delayed Gratification',
    learn: {
      definition: '延迟满足指为了更有价值但更远期的结果，推迟即时满足的能力与选择。它并非单纯的意志力表演：等待受奖励是否可见、未来是否可信、注意如何分配、替代活动是否吸引人等条件影响。有效的延迟往往依赖策略和环境设计，而不只是咬牙忍耐。',
      origin: '与沃尔特·米歇尔（Walter Mischel）等人 1960 至 1970 年代的“棉花糖实验”密切相关；2018 年后的较大样本再研究发现效应量远小于早期解释。',
      cases: [
        '实验儿童把奖励遮住或把它想象成图片，等待时间明显延长；注意离开诱惑比正面压制更有效。',
        '博士生把论文写作拆成每天 90 分钟的固定时段，并用当天可见的小进度替代“毕业后再奖励”的遥远目标，使长期任务获得即时反馈。'
      ],
      misconceptions: '延迟满足不等于永远等待，也不是越早忍耐越好。如果环境不可信、回报过于模糊或即时成本过高，选择眼前收益可能是理性策略。把复杂发展结果归因于童年一次等待，也过度放大了实验预测力。',
      questions: [
        '你的等待是在追求更大价值，还是仅仅避免内疚？',
        '怎样把长期目标切成能当天看到反馈的最小单元？',
        '哪个诱惑可以通过改变环境而非对抗意志来处理？'
      ]
    },
    scaffold: [
      '我要推迟的即时满足是：',
      '更具体的长期收益是：',
      '今天可执行的最小进度和反馈是：'
    ]
  },
  {
    id: 'psy-self-fulfilling-prophecy',
    mode: 'cognition',
    lang: 'zh',
    discipline: '心理学',
    term: '自我实现预言',
    termEn: 'Self-Fulfilling Prophecy',
    learn: {
      definition: '自我实现预言指一个最初未必准确的预期，通过改变相关者的行为和互动，最终促成与预期一致的结果。预期会影响注意力分配、资源给予、解释方式和回应姿态；这些变化又改变对方的处境，使观察者把结果当作“原本就会如此”的证据。',
      origin: '概念由罗伯特·默顿（Robert K. Merton）于 1948 年提出；罗森塔尔与雅各布森 1968 年的课堂实验引发后续教育研究。',
      cases: [
        '经理认为一位安静的员工缺乏领导潜质，于是不安排其主持会议，也不提供反馈；员工失去练习机会，在年度评估中果然显得“不够主动”。',
        '存款人听到银行可能出问题的传言后排队取款，银行流动性压力上升，最初的谣言转化为真实的挤兑风险。'
      ],
      misconceptions: '自我实现预言不等于“想成功就一定会成功”。它描述的是行为反馈回路，而不是宇宙吸引力；同样，负向预期也不会自动决定命运，只要互动规则、证据或资源分配被显性改变，回路就可能中断。',
      questions: [
        '你对某人的预期正在怎样改变你提供的机会和解释？',
        '如果把这个预期写成观察记录，哪些事实会支持它，哪些会反对它？',
        '你能设计什么小实验让对方获得相反表现的机会？'
      ]
    },
    scaffold: [
      '我持有的初始预期是：',
      '由它引发的行为链是：',
      '中断回路的替代做法是：'
    ]
  },
  {
    id: 'psy-learned-helplessness',
    mode: 'cognition',
    lang: 'zh',
    discipline: '心理学',
    term: '习得性无助',
    termEn: 'Learned Helplessness',
    learn: {
      definition: '习得性无助指在经历与结果基本无关的反复挫折后，个体可能停止尝试可用的控制手段，并把失败归因于稳定的自身缺陷或环境必然性。它强调的是“控制感与行动—结果联系”的损伤，而不是能力本身消失。后来研究也把它与归因方式、神经机制和治疗情境联系起来。',
      origin: '由马丁·塞利格曼（Martin Seligman）与史蒂文·迈尔（Steven Maier）1967 年的动物实验提出；两位作者 2016 年又基于神经科学证据修正了原始解释。',
      cases: [
        '学生多次在数学考试中遇到超出当前基础的题目，逐渐认为“我天生不适合数学”；之后即使遇到可解的基础题，也不再检查条件，而是提前放弃。',
        '长期申请基金被拒且反馈缺乏可操作线索时，研究者可能停止提交，把失败归为“系统从不支持我”，而不是继续拆解评审标准与实验设计的差距。'
      ],
      misconceptions: '习得性无助不是懒惰，也不是无法改变的个性标签；它描述特定情境中学习到的低控制感。把它直接等同于抑郁也会过度简化临床问题。恢复的关键不是空洞鼓励，而是重新提供可预测、可练习且有真实反馈的小控制区。',
      questions: [
        '你停止尝试的领域里，哪个小任务仍在你的控制范围内？',
        '过去失败中哪些因素其实来自规则、资源或起点，而非稳定能力？',
        '怎样的反馈能让下一次尝试与结果之间的联系重新可见？'
      ]
    },
    scaffold: [
      '我感到无法控制的范围是：',
      '我仍能控制的一个具体行动是：',
      '我用来检验进展的记录是：'
    ]
  },
  {
    id: 'psy-growth-mindset',
    mode: 'cognition',
    lang: 'en',
    discipline: '心理学',
    term: 'Growth Mindset',
    termEn: '',
    learn: {
      definition: 'Growth mindset is the belief that abilities are not fixed traits but can develop through deliberate practice, useful feedback, and better strategies. The practical core is not optimism about effort in general; it is how people interpret difficulty, errors, and criticism. A growth-oriented response treats a failed attempt as information about the next adjustment rather than as a verdict on identity or talent.',
      origin: 'The concept was developed through Carol Dweck and colleagues’ research on achievement motivation, including Dweck and Leggett’s 1988 work, and reached wide audiences through Dweck’s 2006 book Mindset.',
      cases: [
        'A student receives a marked-up essay and first reads the comments about structure and evidence, then revises the weakest paragraph before defending what still works; the grade becomes a diagnosis, not an identity label.',
        'After a product launch misses its target, a team holds a review that separates decision quality from outcome noise, records two process changes, and schedules a test for the next release rather than blaming individual competence.'
      ],
      misconceptions: 'Growth mindset does not mean praising effort regardless of results, denying talent differences, or claiming that belief alone overcomes inadequate resources. Effects are typically modest and depend on teaching, feedback, and opportunity; beliefs can also vary by domain.',
      questions: [
        'In which domain do you still treat ability as fixed, and what evidence created that belief?',
        'What specific strategy, not just more effort, would improve your next attempt?',
        'Which piece of recent feedback could become an instruction for revision?'
      ]
    },
    scaffold: [
      'The setback I am interpreting is:',
      'The actionable feedback inside it is:',
      'My next deliberate practice loop is:'
    ]
  }
];
