export const philosophy = [
  {
    id: 'phil-occams-razor',
    mode: 'cognition',
    lang: 'en',
    discipline: '哲学',
    term: "Occam's Razor",
    termEn: '',
    learn: {
      definition: "Occam's razor is a rule of intellectual economy: when competing explanations account for the evidence equally well, prefer the one that introduces fewer independent assumptions. It is a guide for choosing between live hypotheses, not a proof that the shortest sentence or the most familiar story is true. Extra assumptions are permissible when they explain something the simpler theory cannot explain.",
      origin: "The principle is associated with the English Franciscan philosopher William of Ockham, who argued in the fourteenth century that plurality should not be posited without necessity. Similar ideas appeared earlier in Aristotle, Duns Scotus, and other scholastic discussions, and later philosophers made the razor central to scientific model selection.",
      cases: [
        'A laptop crashes after a driver update. The one-cause hypothesis predicts the crash; a second hypothesis adds failing hardware and a corrupted power supply. If reverting the driver fixes the problem, the first explanation has the same explanatory power with fewer parts.',
        "A project misses two deadlines. One explanation is that scope grew while staffing stayed flat; another adds poor morale, secret technical debt, and an uncooperative vendor. The simpler account should be tried first, but it must still be compared against evidence."
      ],
      misconceptions: "The razor does not say that reality is always simple, nor that a convenient explanation may ignore counterevidence. It applies only after competing explanations have comparable explanatory power, and it cannot replace observation, measurement, or causal testing.",
      questions: [
        'What are the two simplest explanations that actually fit all the facts?',
        'Which assumption in my explanation is doing extra work without explaining new evidence?',
        'What result would force me to add a more complex hypothesis?'
      ]
    },
    scaffold: [
      'The phenomenon I need to explain is:',
      'The minimum assumptions needed to explain it are:',
      'The decisive evidence for choosing a more complex account would be:'
    ]
  },
  {
    id: 'phil-first-cause',
    mode: 'cognition',
    lang: 'zh',
    discipline: '哲学',
    term: '第一因',
    termEn: 'First Cause',
    learn: {
      definition: '第一因指用来解释因果链条开端或依赖链条根基的那个原则。它追问的不是“某个事件之前还有什么”，而是为什么存在一个有秩序、可解释的因果系列：如果每个事物都依赖另一个事物，是否需要一个并非以同样方式依赖他者的基础？',
      origin: '亚里士多德在讨论运动与原因时提出“不动的推动者”，作为变化系列的解释终点；托马斯·阿奎那后来把因果性、可能性与秩序等问题纳入关于上帝存在的论证，使第一因成为中世纪自然神学的核心议题。',
      cases: [
        '一列多米诺骨牌倒下，解释每张牌为什么倒下还不够，还可以追问第一张牌如何开始倒，以及整个链条为什么处在能被推动的条件中。',
        '一个项目的失败被归因于排期紧张，但排期依赖预算、需求、人员和管理决定；继续追问依赖链条时，往往会发现一个没有继续解释的初始安排。'
      ],
      misconceptions: '第一因不等于把一切未知都叫作“原因”，也不自动等于某个具体宗教形象。它是一个哲学问题：怎样解释“依赖链条的开端”，而不是用一个大词终止追问。',
      questions: [
        '我是在解释一条因果链，还是在寻找这条链得以存在的条件？',
        '这个“第一”是时间上的开端，还是解释上的根基？',
        '若把它称为最终原因，我还能说明它具有哪些性质吗？'
      ]
    },
    scaffold: [
      '我要解释的依赖链条是：',
      '链条中仍然未被解释的环节是：',
      '把它推为第一因需要额外说明的性质是：'
    ]
  },
  {
    id: 'phil-problem-of-induction',
    mode: 'cognition',
    lang: 'zh',
    discipline: '哲学',
    term: '归纳问题',
    termEn: 'Problem of Induction',
    learn: {
      definition: '归纳问题指从过去观察到的规律推出未来或普遍规律的正当性难题。太阳升起一万次不能在逻辑上保证明天继续升起，因为“未来不同于过去”并不自相矛盾。归纳因此不是演绎证明，而是带有风险、可修正的推理方式。',
      origin: '大卫·休谟在十八世纪系统提出这一问题：经验重复能形成习惯性期待，却无法用非循环的理由证明未来必然类似过去；纳尔逊·古德曼后来用“绿蓝”例子进一步说明哪些谓词适合外推本身也是问题。',
      cases: [
        '某接口测试五百次都稳定，并不构成“永远稳定”的证明；它只是提高置信度，测试范围、环境差异和负载变化仍可能推翻结论。',
        '欧洲人长期只观察到白天鹅，便把“天鹅皆白”当作普遍规律；后来在澳大利亚发现黑天鹅，说明样本覆盖范围会限制归纳结论。'
      ],
      misconceptions: '归纳问题不表示经验学习没有价值，也不是说所有预测同样可靠。它要求承认归纳结论是概率性、范围有限的，并用样本设计、反例寻找和风险控制来管理不确定性。',
      questions: [
        '我的结论依赖哪些“未来将继续类似过去”的假设？',
        '哪些反例或新环境最能检验这个归纳结论？',
        '如果结论失败，最可能是因为样本、机制还是时间范围？'
      ]
    },
    scaffold: [
      '已观察到的证据及其范围是：',
      '我外推出的规律和适用边界是：',
      '为了降低误判风险，我还需要检查的反例是：'
    ]
  },
  {
    id: 'phil-thought-experiment',
    mode: 'cognition',
    lang: 'zh',
    discipline: '哲学',
    term: '思想实验',
    termEn: 'Thought Experiment',
    learn: {
      definition: '思想实验指通过构造一个想象情境来检验概念、原则或推理的边界。它不需要真实执行，而是控制变量、放大冲突，使隐藏假设显形。其价值在于揭示直觉之间的张力，而不是直接提供经验证据。',
      origin: '这一方法早见于古代哲学中的悖论与假设；伽利略用斜面与自由落体的想象推理挑战亚里士多德物理学，二十世纪物理学与伦理学也广泛使用电车难题、中文房间等经典案例。',
      cases: [
        '电车难题不研究事故统计，而把“救命”与“不可主动伤人”两个直觉放在同一情境中，迫使人们说明道德判断依据的是后果还是行为方式。',
        '假如所有社会成员都能随时查看任何人过去十年的消费记录，我们会更容易发现这一点伤害的是隐私、自主还是信任，因为想象让抽象权利落到具体生活中。'
      ],
      misconceptions: '思想实验不是空想或不切实际的例子。理想化必须有目的：删去干扰是为了聚焦概念。若情境设置偷换条件、忽略关键事实，或把直觉当作证明，它就会失效。',
      questions: [
        '这个思想实验控制了哪些变量，又在放大哪个冲突？',
        '我的直觉变化是因为原则不同，还是情境设置不真实？',
        '回到现实情境后，哪些被简化掉的因素必须重新纳入？'
      ]
    },
    scaffold: [
      '这个想象情境的变量设置是：',
      '它检验的概念或原则是：',
      '从结论回到现实时需要恢复的约束是：'
    ]
  },
  {
    id: 'phil-dialectics',
    mode: 'cognition',
    lang: 'zh',
    discipline: '哲学',
    term: '辩证法',
    termEn: 'Dialectics',
    learn: {
      definition: '辩证法指通过呈现对立、矛盾或张力来理解概念和社会发展的思维方式。它不把定义当作静止标签，而关注一个立场如何遇到限制、被另一个立场补充或否定，并在更高层次上形成更具体的规定。',
      origin: '苏格拉底以问答揭露矛盾；黑格尔把辩证法发展为概念通过否定与扬弃自我展开的逻辑；马克思与恩格斯则将其用于分析生产力、生产关系和社会冲突的历史运动。',
      cases: [
        '一个团队先强调创新，随后遇到混乱和风险，于是转向流程控制；辩证思路不会简单二选一，而是追问如何形成既保留实验空间又约束风险的制度。',
        '讨论“个人自由”时，若只把它理解为不受干预，很快会遇到他人安全的限制；进一步定义自由需要把规则、能力和社会条件纳入同一概念。'
      ],
      misconceptions: '辩证法不是“凡事都有两面”的套话，也不是牺牲逻辑的修辞技巧。有效的辩证分析必须明确矛盾双方、它们为什么冲突、在什么条件下转化，而不是把所有分歧模糊地调和。',
      questions: [
        '当前立场遇到的真实限制是什么？',
        '对立观点揭示了它遗漏的哪个条件？',
        '更具体的综合方案保留了什么、放弃了什么？'
      ]
    },
    scaffold: [
      '初始立场及其理由是：',
      '它与哪个相反立场发生冲突：',
      '更具体的理解需要保留的要素是：'
    ]
  },
  {
    id: 'phil-stoic-dichotomy-of-control',
    mode: 'cognition',
    lang: 'en',
    discipline: '哲学',
    term: 'Stoic Dichotomy of Control',
    termEn: '',
    learn: {
      definition: 'The Stoic dichotomy of control distinguishes what depends primarily on our agency—judgments, intentions, values, and chosen actions—from outcomes shaped by other people, chance, illness, markets, or reputation. The practice is not to stop caring, but to place effort where agency can make a difference while relating to externals with realism rather than emotional domination.',
      origin: 'The clearest classical formulation comes from Epictetus in the Enchiridion: some things are up to us and some are not. Roman Stoics such as Marcus Aurelius and Seneca used the distinction as daily training for action, resilience, and public duty.',
      cases: [
        'Before an interview, you can research the role, structure answers, arrive early, and ask genuine questions; you cannot fully control the panel mood, internal candidates, or the final decision. Afterward, reviewing your performance remains useful even if the result is rejection.',
        'A patient can follow treatment, communicate symptoms, and adjust habits, but cannot guarantee recovery. Treating test results as entirely under personal control can create shame, while treating the whole situation as uncontrollable can erode engagement.'
      ],
      misconceptions: 'The distinction is not passive resignation or suppression of emotion. Stoicism asks for clear judgment and active virtue in the sphere of choice; accepting uncertainty about results is meant to reduce self-defeating attachment, not to excuse indifference or prevent preparation.',
      questions: [
        'Which parts of this situation are primarily within my agency?',
        'What outcome am I treating as controllable although it is not?',
        'How can I act well while leaving room for uncertain results?'
      ]
    },
    scaffold: [
      'What depends most directly on my choice is:',
      'What must be accepted as uncertain or external is:',
      'The virtuous action I can still take is:'
    ]
  },
  {
    id: 'phil-utilitarianism-and-deontology',
    mode: 'cognition',
    lang: 'zh',
    discipline: '哲学',
    term: '功利主义与义务论',
    termEn: 'Utilitarianism and Deontology',
    learn: {
      definition: '功利主义与义务论是两种基本伦理思路：前者以行为造成的结果、尤其是总体福祉来评价对错；后者强调行为本身是否符合道德规则、是否尊重人的权利和自主。二者的分歧在于“能否为了较好结果而违反基本义务”。',
      origin: '边沁和密尔系统化了功利主义，主张最大幸福原则；康德则提出理性主体自律和普遍化检验，强调人应被当作目的而非仅仅当作手段，奠定现代义务论的重要基础。',
      cases: [
        '公司发现产品缺陷后，功利主义会比较召回成本、事故概率和品牌信任；义务论会先问隐瞒是否欺骗用户、是否把消费者仅仅当作成本变量。',
        '团队为了救一个紧急项目而临时占用私人时间，可能提升短期产出；但从义务论看，需要检查这是否违背事先承诺、是否让弱者无法拒绝。'
      ],
      misconceptions: '功利主义不是冷血计算，义务论也不是机械服从规则。前者可以重视权利的长期后果，后者也可以解释规则例外；真正的问题是结果、动机、规则和对待人的方式如何共同进入判断。',
      questions: [
        '这个选择分别会增加和损害谁的福祉？',
        '它是否要求某人被仅仅当作达成目的的工具？',
        '如果我公开采用同一原则，规则还能稳定吗？'
      ]
    },
    scaffold: [
      '主要选项的后果和受影响者是：',
      '被牵涉的义务、权利或承诺是：',
      '综合后果与义务后，我不能越过的边界是：'
    ]
  },
  {
    id: 'phil-ship-of-theseus',
    mode: 'cognition',
    lang: 'en',
    discipline: '哲学',
    term: 'Ship of Theseus',
    termEn: '',
    learn: {
      definition: 'The Ship of Theseus asks whether an object remains the same when every original component is gradually replaced. The puzzle separates material continuity, structural continuity, function, history, and social recognition. It shows that identity often depends on which criterion matters for the question being asked rather than on one hidden essence.',
      origin: 'The ancient version is reported by Plutarch, who described a ship preserved by Athenians as parts were replaced. Thomas Hobbes sharpened the puzzle by asking what would happen if someone collected the discarded original parts and reassembled them into a second ship.',
      cases: [
        'A family bakery changes its location, ovens, suppliers, recipes, and staff over fifty years while the founder grandchildren continue the same customer relationships. Legally, historically, and emotionally, different criteria may support different identity claims.',
        'After graduation, a university society replaces every member every few years but keeps its charter, rituals, purpose, and name. Whether it is the same organization depends less on matter than on rules, continuity of practice, and shared records.'
      ],
      misconceptions: 'The puzzle is not solved by saying either all parts or the name determine identity. It does not show that identity is arbitrary; it reveals that we use multiple criteria for objects, institutions, and persons, and a useful answer must specify the relevant context and purpose.',
      questions: [
        'For this identity question, which continuity matters most: matter, function, history, or recognition?',
        'If the discarded parts were reassembled, what would make one candidate better than the other?',
        'What practical decision depends on calling them the same or different?'
      ]
    },
    scaffold: [
      'The candidates being compared are:',
      'The relevant continuity criterion is:',
      'The practical consequence of that choice is:'
    ]
  },
  {
    id: 'phil-allegory-of-the-cave',
    mode: 'cognition',
    lang: 'zh',
    discipline: '哲学',
    term: '洞穴比喻',
    termEn: 'Allegory of the Cave',
    learn: {
      definition: '洞穴比喻是柏拉图用来说明教育与认识转向的图像：被锁在洞中的人把墙上的影子当作全部实在，脱离束缚后经过刺眼的光线才逐渐看见实物和太阳。它强调学习不是把信息倒入空白头脑，而是转换注意力、假设和认识能力。',
      origin: '该比喻出自柏拉图《理想国》第六至第七卷，与太阳、线段等图像相连。柏拉图借此说明可感世界与理念世界的层次差异，以及哲学家从意见走向知识的艰难过程。',
      cases: [
        '一个人长期只通过算法推荐看某类新闻，会把反复出现的标签当作社会全貌；换信息源后最初会不适应，因为需要重新学习如何判断来源和证据。',
        '新员工进入公司时先接受一套默认流程，后来接触客户真实反馈才发现流程只服务于内部报表；走出“洞穴”的过程包括承认自己先前看到的只是局部投影。'
      ],
      misconceptions: '这个比喻不等于说看见光的人天然拥有权威，也不表示感官经验全部虚假。它提醒的是：认识受位置、习惯和光源限制；离开洞穴既需要勇气，也需要接受他人的质疑和训练。',
      questions: [
        '我目前把哪种“影子”当作直接事实？',
        '若离开这个信息环境，最初会让我不舒服的证据是什么？',
        '我如何区分真实对象、投射影像和解释框架？'
      ]
    },
    scaffold: [
      '我依赖的信息来源和习惯视角是：',
      '可能被误当作实在的“影子”是：',
      '帮助我检验更完整事实的证据是：'
    ]
  },
  {
    id: 'phil-language-games',
    mode: 'cognition',
    lang: 'zh',
    discipline: '哲学',
    term: '语言游戏',
    termEn: 'Language Games',
    learn: {
      definition: '语言游戏是后期维特根斯坦用来理解意义的比喻：词的意义不在于它指向一个固定内心对象，而在于它在具体活动中的用法。命令、报告、道歉、测量、开玩笑属于不同游戏，同一个词的用法规则和判定标准也随之变化。',
      origin: '维特根斯坦在《哲学研究》中提出这一概念，并借助建筑工人的呼喊、儿童学话、棋子类比等例子说明：语言嵌入生活形式，意义由共同实践中的规则和使用来维持。',
      cases: [
        '“数据干净”在工程团队中可能指字段格式一致，在统计团队中可能指偏差可控，在审计团队中可能指来源可追溯；不先确认所在游戏，争论就会变成各说各话。',
        '“自由”在政治演说、健身广告、哲学论文和软件许可协议中承担不同功能；把它当作一个普遍定义去套所有场景，反而遮蔽了规则差异。'
      ],
      misconceptions: '语言游戏不是说意义完全任意，也不是同意各种说法都同样正确。游戏有规则、标准和使用场合；哲学澄清的任务是识别这些规则，而不是给每个词寻找唯一的私人定义。',
      questions: [
        '这个词当前所在的活动是什么：报告、说服、规范还是评估？',
        '在该场景中，什么算正确或错误地使用它？',
        '我们是否把不同游戏中的规则混在了一起？'
      ]
    },
    scaffold: [
      '我使用的词语及其所在活动是：',
      '该活动中的判定标准是：',
      '为避免误解，我需要先约定的用法是：'
    ]
  }
];
