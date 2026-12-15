export const economics = [
  {
    id: 'econ-opportunity-cost',
    mode: 'cognition',
    lang: 'zh',
    discipline: '经济学',
    term: '机会成本',
    termEn: 'Opportunity Cost',
    learn: {
      definition: '机会成本指为了选择某一行动而放弃的其他最优选项的价值。它提醒我们资源的用途是相互排斥的：时间、资金和注意力投向一处，就无法同时投向另一处。真正的成本不只包括账面支出，还包括被放弃的收益、学习空间、关系维护或休息恢复。',
      origin: '这一术语通常归于奥地利经济学家弗里德里希·冯·维塞尔，他在 1914 年的《社会经济理论》中明确了机会成本概念；其思想根源来自奥地利学派对主观价值和资源替代用途的讨论。',
      cases: [
        '一名毕业生放弃年薪 18 万元的工作去读两年硕士，机会成本不只是学费，还包括两年本可获得的工作收入、晋升经验和职业网络。',
        '产品团队把最后一个研发周期投入新功能，就等于放弃了把同一周期用于降低故障率或偿还技术债务；比较的应是两个选项的长期价值。'
      ],
      misconceptions: '机会成本不等于所有放弃选项的总和，也不只等于付出去的钱。它是被放弃的最优替代方案的价值，因此需要先明确“如果不这样做，最可能做什么”。',
      questions: [
        '本周你投入最多的一件事是什么？它挤掉的最优替代方案是什么？',
        '如果只看金钱支出，你会怎样高估或低估这个决定？',
        '哪个“零成本”选择其实有很高的机会成本？'
      ]
    },
    scaffold: [
      '我选择的是：',
      '被放弃的最优替代方案及其价值是：',
      '比较两边的长期收益后，我会调整：'
    ]
  },
  {
    id: 'econ-compound-interest',
    mode: 'cognition',
    lang: 'en',
    discipline: '经济学',
    term: 'Compound Interest',
    termEn: '',
    learn: {
      definition: 'Compound interest is growth earned on both the original amount and the accumulated returns from prior periods. Rather than rising by a constant amount, the balance changes in proportion to its current size. The effect is powerful in finance, but the same structure also appears in learning, reputation, and technical debt when small advantages or small losses feed back into later opportunities.',
      origin: 'The idea has no single inventor: compound interest was practiced in ancient Mesopotamian loan records and analyzed in early modern mathematics. Jacob Bernoulli’s study of continuously compounded interest in the 1680s helped connect the formula to the mathematical constant e.',
      cases: [
        'A retirement account that grows at 5% a year turns one initial deposit into roughly 2.65 times its value after 20 years, because each year’s return becomes part of the new base.',
        'A developer who leaves unclear code in a core module makes later changes slower; that slowdown makes refactoring harder, so the “interest” compounds against the team until the design is repaid.'
      ],
      misconceptions: 'Compound growth is not the same as guaranteed growth. Returns can be negative, risk rises with the expected rate, and social or technical advantages also depend on feedback loops that may fade. The concept describes accumulation, not a promise.',
      questions: [
        'Which routine in your life is currently compounding positively or negatively?',
        'What is the feedback mechanism that makes today’s result change tomorrow’s base?',
        'Which small debt, promise, or practice should you repay before it compounds?'
      ]
    },
    scaffold: [
      'The thing being compounded in my situation is:',
      'The feedback loop that increases or decreases it is:',
      'One early intervention I can make now is:'
    ]
  },
  {
    id: 'econ-marginal-utility',
    mode: 'cognition',
    lang: 'zh',
    discipline: '经济学',
    term: '边际效用',
    termEn: 'Marginal Utility',
    learn: {
      definition: '边际效用指额外消费或使用一单位商品、服务或资源所带来的新增满足或价值。经济学通常假设在其他条件不变时，同一物品的边际效用会递减：第一杯水解渴，第三杯可能只是负担。因此理性选择比较的不是总量价值，而是下一步新增投入与新增收益。',
      origin: '边际革命是 19 世纪 70 年代经济学的重要转折，威廉·斯坦利·杰文斯、卡尔·门格尔和莱昂·瓦尔拉斯分别强调边际分析；边际效用递减也为后来的消费者选择理论奠定基础。',
      cases: [
        '自助餐的第一盘食物可能非常有价值，第五盘带来的愉悦显著下降，直到不适感超过收益；这时继续吃不是因为新增效用，而是因为“已经付钱”。',
        '一个团队的第十次流程会议可能不再产生新信息，反而挤占执行时间。把会议从每两周一次改成每月一次，就是按边际效用重新配置时间。'
      ],
      misconceptions: '边际效用递减不是说物品本身不重要，而是说“再多一单位”的价值取决于你已经拥有多少。它也不等于平均收益下降；决策点永远在下一单位，而不是过去的平均值。',
      questions: [
        '你现在投入的资源处在收益递增还是递减阶段？用什么证据判断？',
        '哪件事你因为平均收益很高而继续追加投入，却没有检查新增一单位的收益？',
        '如果从下一单位开始重新计算，你会停止或加码哪项行动？'
      ]
    },
    scaffold: [
      '我正在评估的下一单位投入是：',
      '新增收益和新增成本分别是：',
      '基于边际判断，我的调整是：'
    ]
  },
  {
    id: 'econ-sunk-cost',
    mode: 'cognition',
    lang: 'zh',
    discipline: '经济学',
    term: '沉没成本谬误',
    termEn: 'Sunk Cost Fallacy',
    learn: {
      definition: '沉没成本指已经投入且无法收回的成本。理性决策面向未来收益与未来成本，应把沉没成本视为不相关信息；沉没成本谬误则是人因为已经投入时间、金钱或声誉，而继续维持一个未来价值不足的方案。它常表现为“来都来了”“都做了这么久，现在停下太可惜”。',
      origin: '相关实验由哈尔·阿克斯与凯瑟琳·布鲁默在 1985 年的经典论文中系统研究；巴里·斯托 1976 年对承诺升级的研究也解释了管理者为何追加资源以证明先前决策合理。',
      cases: [
        '协和式超音速客机项目长期面临成本超支与商业回报存疑，但参与方多次继续投入；这个案例后来常被称为“协和谬误”。',
        '一个人读完 100 页才发现小说不适合自己，却因为“已经读了一半”而继续读完全书。已读时间无法收回，真正该比较的是剩余时间与继续阅读的预期价值。'
      ],
      misconceptions: '尊重沉没成本并不等于愚蠢或虚伪，它常常来自责任感和自我一致的需要。问题也不是“投入多就该放弃”，而是必须把过去投入与未来收益分开评估。',
      questions: [
        '哪项进行中的工作最像是在为过去的投入辩护，而不是为未来创造价值？',
        '如果今天从零开始，你会选择继续这个方案吗？',
        '你能否把已投入部分视为学费，并为剩余部分设定停止条件？'
      ]
    },
    scaffold: [
      '已经无法收回的投入是：',
      '如果今天重新决策，未来收益和成本是：',
      '我的继续/停止条件和最后期限是：'
    ]
  },
  {
    id: 'econ-comparative-advantage',
    mode: 'cognition',
    lang: 'zh',
    discipline: '经济学',
    term: '比较优势',
    termEn: 'Comparative Advantage',
    learn: {
      definition: '比较优势指即使一方在所有任务上都比另一方更有效率，双方仍应各自专注在生产机会成本相对更低的活动上，再通过交换获得收益。关键不是“谁绝对更强”，而是“谁放弃的更少”。因此个人、团队或国家可以在没有绝对优势的情况下，通过分工创造共同收益。',
      origin: '大卫·李嘉图在 1817 年《政治经济学及赋税原理》中以英国与葡萄牙的毛呢和葡萄酒贸易为例，系统提出了比较优势理论。',
      cases: [
        '一名资深律师打字速度可能快于助理，但一小时律师时间用于出庭的价值远高于打字。律师把文书交给助理，不是承认效率低，而是降低整体机会成本。',
        '两位研究生都能做实验和写分析代码。若其中一人的代码速度快三倍、实验速度只快百分之十，两人合作让后者承担更多实验，总产出会高于各自独立完成全部任务。'
      ],
      misconceptions: '比较优势不等于竞争优势或天赋。它依赖于相对机会成本，因此会在价格、工具、目标和合作对象变化时改变。分工也不自动带来公平，收益分配仍需要制度安排。',
      questions: [
        '在团队里，你相对机会成本最低的活动是什么？',
        '哪些任务你虽然做得比别人快，却不应该自己做？',
        '与某个人交换劳动时，谁会因为收益分配不公平而受损？'
      ]
    },
    scaffold: [
      '我绝对更有效率的活动是：',
      '我放弃最少的相对优势活动是：',
      '可以交换或委托的对象与条件是：'
    ]
  },
  {
    id: 'econ-supply-demand',
    mode: 'cognition',
    lang: 'zh',
    discipline: '经济学',
    term: '供需曲线',
    termEn: 'Supply and Demand',
    learn: {
      definition: '供给与需求模型用价格解释买卖双方行为：价格上升通常抑制需求、激励供给；价格下降则相反。两者相交处形成均衡价格与数量。模型的力量在于把分散行为组织成可讨论的结构，也在于帮助我们识别“价格之外”的因素如何移动整条曲线，而不是沿曲线移动。',
      origin: '供给与需求思想经亚当·斯密等古典经济学家讨论，奥古斯丹·古诺在 1838 年给出早期数学表述；阿尔弗雷德·马歇尔 1890 年《经济学原理》用交叉图式将其整合成现代基本分析工具。',
      cases: [
        '暴雨后网约车平台提高价格，高价一方面促使更多司机上线，另一方面劝退一部分临时用车需求，使等待时间回落；争议在于公平与调度效率如何平衡。',
        '公共卫生事件中口罩需求曲线整体右移。若短期供给难以扩张，价格上升会吸引新增产能，但政府也可能用限价、采购和配给处理公平问题。'
      ],
      misconceptions: '供需曲线不是道德辩护书，也不假设每个人只关心价格。现实中的偏好、制度、信息和议价能力会影响均衡位置。移动曲线和沿曲线移动必须分开，否则容易把政策冲击误认为价格自发变化。',
      questions: [
        '你面对的价格变化是沿着曲线移动，还是整条曲线移动？',
        '哪个非价格因素正在改变你的供给或需求？',
        '如果市场出清带来的分配结果不公平，你会补充什么制度？'
      ]
    },
    scaffold: [
      '我要解释的商品或行为是：',
      '需求方和供给方各自的最主要变化是：',
      '价格与数量最可能的变化方向是：'
    ]
  },
  {
    id: 'econ-inflation',
    mode: 'cognition',
    lang: 'en',
    discipline: '经济学',
    term: 'Inflation',
    termEn: '',
    learn: {
      definition: 'Inflation is a sustained rise in the general price level, which lowers the purchasing power of each unit of money. It is not one product becoming more expensive, nor is it the same as personal cost-of-living pressure. Economists distinguish demand-driven, supply-driven, wage-price, and monetary explanations, often combined in real episodes.',
      origin: 'The analysis has a long lineage: Jean Bodin connected New World silver and rising prices in sixteenth-century France, David Hume discussed money and prices, and Milton Friedman’s 1956 restatement of the quantity theory emphasized that persistent inflation is ultimately tied to monetary conditions.',
      cases: [
        'During the 1970s oil shocks, energy costs pushed prices upward while policy and wage bargaining spread the pressure through the economy, forcing central banks to balance recession risk against disinflation.',
        'In 2021–2023, many economies saw inflation rise from supply bottlenecks, shifted demand after reopening, labor-market tightness, and energy shocks; the mix made forecasting unusually difficult.'
      ],
      misconceptions: 'Inflation is not a simple sign that sellers are greedier than before, and it is not measured by one household’s basket. Nominal wage growth can outpace, match, or trail inflation, so real purchasing power—not the headline number—determines whether a household is better off.',
      questions: [
        'Which categories dominate your personal price index, and how do they differ from the official basket?',
        'Has your nominal income changed faster or slower than the prices you face?',
        'What evidence would help you separate a temporary price shock from persistent inflation?'
      ]
    },
    scaffold: [
      'The price changes affecting me most are:',
      'The demand, supply, or monetary mechanism behind them may be:',
      'To protect real purchasing power, I can:'
    ]
  },
  {
    id: 'econ-game-theory',
    mode: 'cognition',
    lang: 'zh',
    discipline: '经济学',
    term: '博弈论',
    termEn: 'Game Theory',
    learn: {
      definition: '博弈论研究多个决策者的收益如何相互依赖：我的最好选择取决于你的选择，你的最好选择也取决于我的选择。模型通常包括参与者、策略、信息和收益，核心解如纳什均衡指在给定他人策略时无人能单方面改善自己处境的策略组合。它帮助分析竞争、合作、威胁与承诺。',
      origin: '约翰·冯·诺依曼 1928 年证明了两人零和博弈的极小极大定理，他与经济学家奥斯卡·摩根斯坦 1944 年出版《博弈论与经济行为》；约翰·纳什 1950 年提出更一般的均衡概念。',
      cases: [
        '1962 年古巴导弹危机中，封锁、威慑和秘密沟通改变了双方的预期收益，成为研究冲突中可信承诺与信息传递的经典案例。',
        '无线电频谱拍卖采用博弈机制设计，让竞标者围绕组合许可报价，以减少阻塞和低价套利，提高了公共资源配置效率。'
      ],
      misconceptions: '博弈论不等于“人一定自私”，也不总是零和博弈。均衡也不是道德上的最优状态，可能协调到坏结局，如公地悲剧。分析时还必须检查信息、规则和参与者能否重复互动。',
      questions: [
        '你正在参与的博弈中，参与者、策略和收益分别是什么？',
        '对方最担心什么？这如何改变你以为的最优反应？',
        '如果从一次性竞争变成重复合作，你会怎样改变承诺？'
      ]
    },
    scaffold: [
      '参与者是：',
      '他们可选的策略与关键收益是：',
      '我希望建立的规则或可信承诺是：'
    ]
  },
  {
    id: 'econ-externality',
    mode: 'cognition',
    lang: 'zh',
    discipline: '经济学',
    term: '外部性',
    termEn: 'Externality',
    learn: {
      definition: '外部性指一个主体的生产或消费直接影响他人的福利，而这种影响没有通过市场价格结算。污染、噪音、拥堵、知识溢出和疫苗接种的间接保护都是典型例子。负外部性使私人成本低于社会成本，导致过度供给；正外部性则相反，可能使社会期望的行为供给不足。',
      origin: '阿尔弗雷德·马歇尔讨论外部经济后，阿瑟·塞西尔·庇古在 1920 年《福利经济学》中系统提出用税收或补贴矫正私人成本与社会成本的分歧。',
      cases: [
        '伦敦自 2003 年对进入市中心的部分车辆征收拥堵费，目的是让驾驶者承担道路拥堵和污染的外部成本，同时改善公交运行条件。',
        '一所公司培训员工后，部分人跳槽到其他企业，培训收益外溢给没有付费的组织；这会降低培训动机，除非用内部晋升、服务期或行业联合培训补偿。'
      ],
      misconceptions: '外部性不等于“一切相互影响”。它强调未定价的福利转移。纠正外部性也不是自动涨价：庇古税必须校准外部成本，信息不足、分配影响和企业退出都会改变政策效果。',
      questions: [
        '你的哪项行动有别人承担或获得的未计价影响？',
        '如何估算这个外部成本或收益，而不是只凭感受？',
        '定价、规则、声誉或互惠机制哪种更合适？'
      ]
    },
    scaffold: [
      '行为带来的外部收益或成本是：',
      '受影响的主体与规模大致是：',
      '更合适的内化机制是：'
    ]
  },
  {
    id: 'econ-pareto-optimality',
    mode: 'cognition',
    lang: 'zh',
    discipline: '经济学',
    term: '帕累托最优',
    termEn: 'Pareto Optimality',
    learn: {
      definition: '帕累托最优指一种资源配置状态：在不使任何一个人处境变差的前提下，已经无法让任何人变得更好。它强调效率边界，而不是公平标准。帕累托改进则指至少一人受益且无人受损；若改善必须伴随受损，就进入了效率与分配的权衡区。',
      origin: '由意大利经济学家维尔弗雷多·帕累托提出，其 1906 年《政治经济学手册》中的序数效用和交换分析为该概念奠定了基础。',
      cases: [
        '一栋楼里两户交换朝向不同、面积不同的房间。若一户更重视安静、另一户更重视采光，交换可能让双方都受益；这类交易说明初始分配未必位于帕累托边界。',
        '预算削减方案若只减少会议室装饰，而把核心实验经费全额保留，可能是帕累托改进；若必须裁掉某个岗位，就已经不再是帕累托语言能单独评价的问题。'
      ],
      misconceptions: '帕累托最优不是“最好社会”的证书。极端不平等的状态也可能是帕累托最优，只要无法在不损害任何人的情况下重新分配。它只识别效率耗尽，无法回答公平、权利和优先救助谁的问题。',
      questions: [
        '你的团队中还有哪些交易或任务互换可以让一人受益且无人受损？',
        '哪个建议声称帕累托改进，实际上让谁承担了隐性代价？',
        '如果必须牺牲一部分人以帮助另一部分，你会用什么公平标准讨论？'
      ]
    },
    scaffold: [
      '当前资源配置中可以无损调整的是：',
      '每个方案的受损者与受益者是：',
      '效率之外我还需要引用的公平原则是：'
    ]
  },
  {
    id: 'econ-path-dependence',
    mode: 'cognition',
    lang: 'zh',
    discipline: '经济学',
    term: '路径依赖',
    termEn: 'Path Dependence',
    learn: {
      definition: '路径依赖指早期选择通过协调效应、安装成本、制度和习惯，持续限制后续选择空间。即使后来出现更优技术或组织方式，转换成本、互补资产和网络效应也可能让旧路径继续占优。它解释了“历史原因”如何变成现实效率约束。',
      origin: '保罗·戴维 1985 年以 QWERTY 键盘的历史为例分析技术锁定；W. 布赖恩·阿瑟 1989 年进一步用递增收益解释多种技术竞争如何形成早期事件依赖的结果。',
      cases: [
        'QWERTY 键盘的早期推广与打字机生态、培训体系相互强化；后来即使替代布局在某些测试中有优势，替换整个社会配套系统仍代价巨大。',
        '一座城市早年围绕汽车与廉价土地建设低密度路网，之后公交、步行和就业中心都围绕路网配置，减少汽车依赖需要长期投资与制度调整。'
      ],
      misconceptions: '路径依赖不是宿命论，也不说明占优技术一定低劣。锁定需要足够强的转换成本和网络协调；补贴、标准、接口设计或危机窗口仍可能改变路径，只是改写历史比重启模型更难。',
      questions: [
        '你人生或工作中最早的哪个选择仍在塑造当前选项？',
        '哪些配套系统和习惯让改变成本高于替代方案的表面收益？',
        '如果要在不推倒一切的前提下换路径，最小的可迁移起点是什么？'
      ]
    },
    scaffold: [
      '形成当前路径的关键历史选择是：',
      '现在维持它的网络效应和成本是：',
      '我可以设计的可迁移替代起点是：'
    ]
  },
  {
    id: 'econ-second-order-thinking',
    mode: 'cognition',
    lang: 'zh',
    discipline: '经济学',
    term: '二阶思维',
    termEn: 'Second-Order Thinking',
    learn: {
      definition: '二阶思维指在看到政策的直接效果后，继续追问人们、市场和组织会如何适应这个效果。经济系统中的主体会改变供给、替代选择、游说方向或风险偏好，因此看似明显的结果可能引发延迟、间接甚至反向的后续反应。它区分了一个 plausible 的预测和一条完整因果链。',
      origin: '其经济学逻辑与弗雷德里克·巴斯夏 1850 年的《看得见的与看不见的》密切相关；他强调好的政治经济学不能只统计可见效果，还必须解释看不见的间接后果。',
      cases: [
        '租金管制可能立即降低公开报价，但房东可以把房屋改为其他用途、延迟维修或提高筛选标准；可见的省钱可能被供给数量和质量下降抵消。',
        '职业证书补贴初期帮助受训者，但若雇主把它当成廉价筛选器，缺乏时间或资金的人可能遇到新门槛；培训机构也可能稀释内容以迎合需求。'
      ],
      misconceptions: '二阶思维不等于全面悲观。间接效应可能为正，也不是所有适应都足以压倒直接效果。关键在于识别谁会反应、想要什么、多久反应，而不是用复杂化代替判断。',
      questions: [
        '第一轮结果出现后，哪个群体获得了新的激励去改变行为？',
        '可见收益与可能适应之间隔着多长时间？',
        '哪个二阶后果如果出现，会推翻你的建议？'
      ]
    },
    scaffold: [
      '我预期的直接效果是：',
      '会改变行为的群体及其激励是：',
      '值得监测的延迟后果是：'
    ]
  }
];
