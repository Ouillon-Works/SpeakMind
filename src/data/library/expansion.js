// 每行依次为：id、术语、英文术语（全英文词条为 null）、定义、背景、案例、易错点、问题、表达提示。
const groups = {
  '统计学': [
    [
      'stat-confidence-interval', '置信区间', 'Confidence Interval',
      '置信区间用一个范围表达样本估计的不确定性。若在同样的条件下反复抽样，每次都按同一套合适的方法构造百分之九十五置信区间，那么长期来看，大约百分之九十五的区间会覆盖真实参数。',
      '置信区间源于频率学派的统计推断，抽样调查常用它来报告总体比例或均值的估计精度。',
      ['图书馆随机调查读者是否支持延长开放，估得支持率为百分之六十，区间是百分之五十四到六十六；这补充说明了点估计有多不确定。', '食堂用同一方法估计午餐平均等候时间，两次调查的区间分别是四到十二分钟和七到九分钟；第二次给出的估计更精细。'],
      '置信区间不是个体数据的覆盖范围。对已算出的某个区间，也不能把百分之九十五理解为固定参数落在其中的概率。',
      ['食堂估计的平均等候时间区间是七到九分钟，为什么不能说大多数人都等这么久？', '如果问卷只发给晚间到馆的同学，哪怕区间很窄，为什么仍不能代表全校？'],
      ['先说清总体参数和它的点估计：', '再解释区间的覆盖含义及其依赖的抽样条件：']
    ],
    [
      'stat-stratified-sampling', '分层抽样', 'Stratified Sampling',
      '分层抽样先用已知特征把总体划成互不重叠的层，再从每一层内随机抽取样本。这样可以保证各层都有观察值；估计总体时，要按设计处理各层的抽样比例，而不是把所有回答直接混在一起。',
      '调查抽样常按年级、地区或其他名册上的特征分层，以便兼顾总体估计和小群体的单独分析。',
      ['学生会调查四个年级的打印需求，从各年级名册分别随机抽取三十人，汇总全校需求时按各年级人数加权。', '仓库盘点时按货架区抽查纸张库存，湿度较高的区域多抽一些，以便单独评估该区的受潮比例。'],
      '从每层挑最容易联系的人只是按类别凑配额，并没有完成层内随机抽样；分层也不要求每层抽同样多的人。',
      ['如果想比较住校与走读同学的通勤体验，你会按什么条件分层？', '若某个较小的年级被有意多抽，直接平均所有受访者的答案可能偏向谁？'],
      ['说明总体如何被划成不重叠的层：', '说明如何层内抽取，以及汇总时各层如何计权：']
    ],
    [
      'stat-regression-to-mean', '回归均值', 'Regression to the Mean',
      '如果一次测量由相对稳定的水平和暂时波动共同决定，专门挑出这次表现特别高或特别低的对象，再测一次时，他们作为一组往往没有第一次那么极端。原因是第一次把他们推向极端的偶然波动不一定重现。',
      '这个现象与高尔顿对亲子身高的研究有关，后来也成为评估干预前后变化时要考虑的因素。',
      ['学校给一次测验得分最低的学生发复习卡，下次这组平均分上升；其中一部分可能只是上次失常的学生恢复了平常发挥。', '社团只追踪用水量最高的那一周之后的记录，发现下周用水减少；第一次的高值可能恰逢大扫除，不能只凭回落就归功于节水标语。'],
      '回归均值说的是选中极端结果后再次测量的组平均趋势，不是说每个人都必然更靠近均值，也不是说真正的干预没有效果。',
      ['只挑测验低分者补课时，对照组应如何产生才能帮助区分补课效果和自然回升？', '如果量尺几乎没有误差、被测对象也没有短期波动，两次极端测量还会明显回到均值附近吗？'],
      ['指出第一次用什么条件挑出了极端案例：', '说明哪种暂时波动可能不再重复，怎样检验其他解释：']
    ],
    [
      'stat-simpsons-paradox', '辛普森悖论', 'Simpson’s Paradox',
      '辛普森悖论指同一个比较在各子组内都指向一方，合并后却指向另一方。一个典型原因是各子组的基础水平不同，而且比较双方在这些子组中的人数比例不同，合计结果因此受不同权重支配。',
      '辛普森研究过列联表里分组关系与总体关系的差异，这类反转如今常用来提醒分析者检查比较口径。',
      ['辅导方案甲在基础班通过八人、共十人，在进阶班通过四十五人、共九十人；乙分别是六十三比九十和四比十。甲在两个班的通过率都更高，合计却以百分之五十三低于乙的百分之六十七。', '两个社区的咖啡店分别在工作日和周末比较自带杯率，甲店两类日子都更高；但甲店的大多数客流来自自带杯较少的周末，整周比例反而更低。'],
      '分组结果不是自动正确的答案。分组变量与比较对象之间是什么关系、你要回答的是总体描述还是因果问题，都需要另作判断。',
      ['辅导例中，如果两个方案的基础班与进阶班人数比例相同，合计结果还会反转吗？', '要判断辅导方案是否提高通过率，除了分班汇总，还应了解同学是怎么加入各方案的吗？为什么？'],
      ['分别说出总体比较和分组比较的方向：', '指出左右总体结果的子组权重，以及下一步应核查的分组依据：']
    ],
    [
      'stat-statistical-power', 'Statistical Power', null,
      'Statistical power is the probability that a planned test will reject the null hypothesis if a specified alternative is true. It depends on what effect you want to detect, the amount of data, and how noisy the measurements are.',
      'Power calculations are part of study planning in the hypothesis-testing tradition. They make the risk of missing an effect explicit before data collection.',
      ['A school wants to detect a two-point gain from a new worksheet. A pilot shows that scores vary widely, so the team plans for more classes rather than hoping a single class will reveal the gain.', 'A workshop compares two timers by measuring how long participants take to assemble a kit. Recording seconds rather than rounding to whole minutes may improve power if rounding was masking small differences.'],
      'High power is not proof that a reported result is correct. A test can have good power for a large effect and poor power for a smaller one that still matters.',
      ['What is the smallest time saving that would make changing timers worthwhile?', 'If a small study fails to detect a two-point gain, what additional information would help you decide whether the gain can be ruled out?'],
      ['State the effect that would be worth detecting:', 'Explain what change in design could reduce the chance of missing it:']
    ],
  ],
  '传播学': [
    [
      'comm-agenda-setting', '议程设置', 'Agenda Setting',
      '议程设置指媒体通过报道频率、版面位置和持续跟进，提高某些议题在公众心中的显著性。它首先关注的是人们把什么当作值得讨论的问题，而不是他们对这些问题赞成还是反对。',
      '麦库姆斯与肖对媒体报道和受众议题排序的研究，是这一传播理论的经典起点。',
      ['校园周报连续三期把晚间自习座位安排放在头版，读者填调查表时更常把座位不足列为待解决事项。', '社区广播把雨天积水点列入每日路况，居民议事会上开始优先讨论排水，但对是否加修排水渠仍有分歧。'],
      '报道多和公众重视同时发生，不代表前者一定造成后者；媒体也可能是在回应受众已经在意的事情。',
      ['要判断周报是否改变了关注顺序，你会在连续报道前后分别测量什么？', '如何区别大家更重视自习座位问题和大家赞成增加座位这两种变化？'],
      ['列出在媒体上更突出的议题：', '说明受众的议题排序如何变化，还有什么解释待排除：']
    ],
    [
      'comm-framing', '媒介框架', 'Media Framing',
      '媒介框架指讲述同一个事件时，报道选择并突出某些事实，用特定角度界定问题、解释原因或提示对策。议程设置关注哪件事受到关注，框架更关注这件事被理解成什么问题。',
      '传播学者恩特曼以选择与凸显来阐明框架分析，并说明报道如何借此组织受众对事件的理解。',
      ['报道图书馆关门时间调整，一篇从晚自习学生的座位需求切入，另一篇从排班限制切入；两篇都报道了同一个新时刻。', '介绍校园共享工具归还延迟，一篇突出个人忘记归还，另一篇展示归还点周末不开；两种取景各自导向不同改进办法。'],
      '有框架不等于造假。即使每个细节都属实，取舍也会影响理解；不能只凭标题就断定受众实际接受了什么解释。',
      ['给归还延迟写两句不同的开头，它们分别需要哪类证据？', '如果把两篇图书馆报道随机给读者看，问什么才能比较他们对问题成因的理解？'],
      ['先陈述两则消息共同覆盖的事实：', '再指出各自凸显的成因、责任或解法：']
    ],
    [
      'comm-two-step-flow', '两级传播', 'Two-Step Flow of Communication',
      '两级传播描述一条常见的信息路径：媒体消息先到达较主动关注的人，再由这些人在日常关系中筛选、解释并传递给其他人。中间人影响的不只是消息到没到，还包括别人怎么读懂它。',
      '这一思路来自大众传播与人际影响的早期调查，卡茨和拉扎斯菲尔德后来在人际影响研究中加以发展。',
      ['演出场馆发布带包规则，常去看演出的同学看完原公告后，在班群用常见包型解释哪些可以入场。', '材料实验室发布预约说明，熟悉流程的助教先读原文，再在课前给新同学演示何时预约和如何取消。'],
      '两级不是固定的传递次数。有人直接看原文，有人经多次转述才听说，意见领袖在不同话题上也可能换人。',
      ['若演出规则改了一条，怎样判断大家是从原公告还是在班群转述里了解到变动的？', '对初学者来说，什么情况下助教的解释比原说明更容易懂，却也更易漏掉例外？'],
      ['按顺序说出信息源、中间人和最终受众：', '指出中间人改写了什么，受众应核对哪个细节：']
    ],
    [
      'comm-uses-and-gratifications', '使用与满足', 'Uses and Gratifications',
      '使用与满足把受众当作会做选择的使用者，问人们为什么打开某种媒介、希望满足什么需要，以及实际得到了什么。相同的节目可能被一个人用来学习，被另一个人用来放松。',
      '大众传播研究借这一取向把问题从媒介对人做什么，转向受众怎样在生活中使用媒介。',
      ['两名同学订阅同一档科学播客：一人做课堂展示，需要入门概览；另一人在通勤时想听几段有趣的故事。', '手工群成员看同一段直播，有人是为学会纸模型的折角，有人是为能和熟悉的伙伴边看边聊。'],
      '受众主动选择不代表选择不受时间、渠道或推荐系统限制；而且想得到的满足与实际得到的满足也可能不同。',
      ['如果访谈只问每天听了多久，你还缺什么信息才能判断听众的使用动机？', '哪个问题能分清学生是抱着学习目的点开直播，还是确实掌握了操作？'],
      ['说出受众选择的媒介和想满足的需要：', '比较使用前的期待与使用后的收获：']
    ],
    [
      'comm-media-richness', 'Media Richness Theory', null,
      'Media richness theory asks how much a communication channel can do to resolve ambiguity. Channels with quick feedback and several kinds of cues, such as voice and gestures, can help people work through competing interpretations of a message.',
      'Daft and Lengel developed the theory in organizational research to explain why different tasks call for different ways of sharing information.',
      ['A theater club sends the final rehearsal time in a short message, but uses a call to work out what the director means by a quieter entrance.', 'Two volunteers keep disagreeing about an illustration in a setup guide. On a video call, each points to the part they mean and they redraw the guide together.'],
      'A richer channel is not always a better one. A checklist may be easier to consult for a routine job, and a call without notes can leave a decision hard to verify.',
      ['Which part of a project handoff would you put in writing, and which part would you discuss live?', 'How would you keep the clarity gained in a call available to someone who missed it?'],
      ['Name the ambiguity that must be resolved:', 'Choose a channel and explain which cues or feedback make it fit:']
    ],
  ],
  '管理学': [
    [
      'mgmt-bottleneck', '流程瓶颈', 'Process Bottleneck',
      '流程瓶颈是在当前需求和作业条件下限制整体产出的一道环节。其他环节即使能做得更快，只要瓶颈接不住，整体完成速度就不会同幅度提升，反而可能在瓶颈前积压更多半成品。',
      '运营管理与约束理论用瓶颈来解释为什么局部提效不一定能改善整个生产或服务流程。',
      ['社团印传单每小时能排版四款，但只有一台机器，每小时只能完成两款的印刷。给排版再加一人，成品仍最多两款。', '早餐店烤箱每轮能出二十份，收银却常使烤好的食物堆积；改成预付取餐后，新的限制可能转到烤箱。'],
      '瓶颈不是某个岗位天生慢，也不能仅凭一次排队判断。需求和配置变化后，真正限制整体流量的环节可能改换。',
      ['怎样用单位时间完成量和持续积压一起辨认瓶颈？', '如果印刷提速后装订开始积压，你会怎样重新分配人员并验证效果？'],
      ['按顺序列出各环节的处理能力：', '指出限制总产出的环节和改动后要重测的指标：']
    ],
    [
      'mgmt-raci-matrix', '责任分配矩阵', 'RACI Matrix',
      '责任分配矩阵把任务列在一边、角色列在另一边，区分具体执行者、最终负责者、应征询意见的人和只需获知进展的人。它把大家都参与这种模糊分工拆成几个可以直接确认的责任。',
      '项目管理常用这类矩阵明确跨团队交付；名称缩写来自四种角色的英文首字母。',
      ['举办读书会时，宣传员起草海报，活动负责人拍板，场地方确认容量，志愿者只收到海报定稿。', '更新社团网站时，编辑录入开放时间，站点负责人确认发布，值班组事前提供准确时段，前台在上线后收到通知。'],
      '征询意见不等于交出决定权，告知进度也不等于要求批准。把所有人都列为最终负责人，仍然会留下谁拍板的问题。',
      ['写下最近一次任务卡住的地方，是没有执行者还是没有最终负责人？', '值班组若要核对开放时间，为什么应在发布前被征询，而不是只在发布后被告知？'],
      ['挑出一项需要明确交付的任务：', '逐个说明谁执行、谁拍板、问谁、告诉谁：']
    ],
    [
      'mgmt-pdca', '计划—执行—检查—行动循环', 'Plan–Do–Check–Act',
      '计划、执行、检查、行动循环是一种持续改进方法：先界定问题和评价标准，小范围尝试改法，再对照数据检验效果，最后决定推广、修改或放弃，并把结果带进下一轮。',
      '这一循环属于质量管理的改进传统，常用于把流程修改变成可检查的小试验。',
      ['图书馆想减少归错架的书，先统计一周错架率，再在一排书架试用颜色标签，复测后决定是否改标签或扩大范围。', '剧社希望减少排练迟到，定义要缩短的等待时间，试跑两周提醒方案，检查迟到次数和提醒负担，再决定保留哪些做法。'],
      '执行完不等于完成循环。没有检查指标，或检查后不据结果作决定，只是在重复原来的工作。',
      ['给书架加颜色标签时，怎样区分颜色有用与那周借阅本来就少？', '如果提醒减少了迟到，却增加了负责人很多工作，下一轮可以改测什么？'],
      ['说明待改问题、试验范围和评价指标：', '说出什么结果会让你保留、调整或停止这项改法：']
    ],
    [
      'mgmt-psychological-safety', '团队心理安全', 'Team Psychological Safety',
      '团队心理安全是成员共享的一种判断：在这个团队里，提问、承认错误或表达有根据的异议，不会因此被羞辱或惩罚。它让隐忧能够更早浮出水面，但并不取消工作标准或纠错责任。',
      '艾米·埃德蒙森在团队研究中把心理安全用于解释成员是否愿意公开问题和参与共同学习。',
      ['布展前，新成员发现模型标签把比例写反了。负责人感谢提醒，和她一起检查原图，并按流程改正展签。', '试讲结束后，组长先承认自己没解释清楚评分标准，再邀请成员指出例题里仍有歧义的步骤。'],
      '团队安静、气氛随和，并不说明大家敢提异议；允许指出错误也不意味着不用修正错误或复核质量。',
      ['负责人怎样回应第一次被公开指出的问题，能让下次提醒更容易出现？', '如何在鼓励同学说自己没有准备好时，同时保留演出前的质量门槛？'],
      ['说出成员发言时承担的人际风险：', '给出一种既保护发言、又明确后续责任的回应：']
    ],
    [
      'mgmt-critical-path', 'Critical Path', null,
      'In a project schedule, a critical path is a longest chain of dependent activities that determines the earliest project finish, given the scheduled durations. Without compensating changes, a delay on that chain delays the project.',
      'The critical path method was developed for scheduling projects where some tasks can run in parallel and others must wait for earlier work.',
      ['For a school exhibit, framing takes two days and hanging takes a day after framing. Making the guide takes two days in parallel. Delaying framing delays the exhibit unless the team changes the plan.', 'A club has four days to record and edit a tutorial in sequence. It also needs three days for a parallel caption artwork task. If artwork slips by two days, that branch now sets the finish date.'],
      'The critical path is not just a list of the most important tasks. It can change when timings change, and two equally long chains can both be critical.',
      ['If the exhibit guide needs an extra day, is the guide still off the critical path?', 'What assumption about shared people or equipment might make two apparently parallel tasks impossible to run together?'],
      ['List the dependencies and compare the duration of each path:', 'Show how a delay changes the finish and identify a possible response:']
    ],
  ],
  '教育学': [
    [
      'edu-formative-assessment', '形成性评价', 'Formative Assessment',
      '形成性评价是在学习还可以调整的时候，收集学生理解程度的证据，并用证据决定接下来怎么教、怎么学。关键不是测验的形式，而是反馈是否让学生或教师采取了更合适的下一步。',
      '课堂评价研究把它与主要用于汇总学习结果的评价区分开来，强调在教学过程中使用反馈。',
      ['下课前，教师请学生画图解释三分之一为何大于四分之一；发现有人把分母当作数量大小后，次日用等大的纸条重新示范。', '演讲排练时，同伴标出听不懂的转折处，主讲人重写过渡句，再试讲给另一位同学听。'],
      '随堂测验不自动成为形成性评价。如果只是登记分数，后续没有据此调整，就没有发挥形成性作用。',
      ['怎样设计一道题，区分学生是算错分数还是不理解分母的含义？', '如果同伴只说“还可以”，你可以怎样追问，拿到足以修改讲稿的反馈？'],
      ['指出要观察的具体理解或技能：', '说明看到哪种证据时，教师或学生会如何调整：']
    ],
    [
      'edu-mastery-learning', '掌握学习', 'Mastery Learning',
      '掌握学习为一小段内容设定明确的达标标准。学生先学习并接受检查，尚未达标者得到对应的补充教学和再次展示机会，已经达标者可做拓展；调整的是练习和所需时间，而非把标准一降再降。',
      '布卢姆的掌握学习方案强调利用阶段性反馈和矫正教学，让不同起点的学生有机会达到共同目标。',
      ['电子表格课要求学生独立写出可正确复制的公式。把相对引用和绝对引用搞混的学生先做针对性练习，再用一张没见过的表展示掌握。', '陶艺课以能把两块泥板牢固连接为标准，接缝裂开的同学练习刻痕和涂泥浆的方法，已达标者则尝试不同形状的接头。'],
      '掌握学习不是把同一道题反复考到记住，也不是等所有人到齐才允许任何人继续。达标要看能力能否在新任务中再现。',
      ['电子表格课可以用什么新任务检验学生不是只记住了示例单元格？', '同样没达标的两位学生错误不同，你会如何分别提供补充练习？'],
      ['说清达标时应看到的可观察表现：', '提出错误对应的补救活动和新的检验任务：']
    ],
    [
      'edu-backward-design', '逆向教学设计', 'Backward Design',
      '逆向教学设计先决定学完后学生应能独立完成什么，再想用什么表现证明学会，最后才选择活动和材料。它把目标、验收证据和日常练习接起来，避免课堂很热闹却没有练到目标能力。',
      '威金斯和麦克泰格在理解为先的课程设计框架中，用这种顺序组织从目标到教学的规划。',
      ['地图课希望学生能为新同学规划无障碍路线，教师先定下要用新地图解释两处绕行的考核，再安排图例、坡道和路线比较练习。', '说明文课希望学生能为不会折纸的人写步骤，用读者能否仅凭文字折出成品作证据，再安排动词选择和步骤排序练习。'],
      '先决定学习证据不是先挑一张试卷，也不是让学生死背答题套路。证据应能检验目标能力，而不是反过来缩小目标。',
      ['如果目标是能解释路线选择，只让学生圈出地图符号会漏掉什么？', '如果折纸活动本身很好玩却不练解释步骤，你会怎样改动它？'],
      ['写出学生能在新情境独立完成的任务：', '说明什么表现算达标，并挑一项直接支持达标的活动：']
    ],
    [
      'edu-worked-example', '解题样例效应', 'Worked Example Effect',
      '解题样例效应指在某些需要多步推理的任务中，初学者先研究带有完整解题过程的例子，通常比直接独立摸索更容易学会基本方法。范例让学生把注意放在步骤和理由上，而不是只忙着找入口。',
      '教学实验通过比较看解题范例与直接解题的学习表现，发现了这种效应；它特别适合讨论初学阶段怎样安排练习。',
      ['刚学比例的学生先看教师如何把四人食谱换算成六人份，并解释为何每样材料乘同一倍率，再换一份配方练习。', '木工课先展示如何选参照边、量出等长清单并复核锯切记号，第二张范例刻意留空复核步骤，由学生补齐。'],
      '范例不是只给最终答案，也不是让熟练者一直照抄。学生能解释关键步骤后，应逐步撤去提示并独立处理新题。',
      ['把食谱范例中的哪一步遮住，最能检验学生理解了倍率而非只在抄数字？', '木工学生已经能独立画线时，为什么继续看同样的完整范例可能不如换任务？'],
      ['指出初学者容易卡住的决策，并展示范例如何做：', '说明下一次应撤掉什么提示，怎样检验能否独立完成：']
    ],
    [
      'edu-retrieval-practice', 'Retrieval Practice', null,
      'Retrieval practice means trying to recall what you have learned without looking at the answer. The act of retrieving can improve later recall; checking the answer afterward helps you correct gaps rather than rehearse errors.',
      'Memory experiments have compared recalling material with rereading it. The advantage of practice recall often shows up on a test given after a delay, not necessarily on an immediate check.',
      ['After a lesson on shadows, students close their notes and sketch where a shadow should fall under a lamp, then compare the sketch with the class model.', 'A trainee guide covers the room names on a museum map, recalls them along a route, then uncovers the labels and corrects missed names.'],
      'Retrieval practice is not the same as grading every answer. Low-stakes attempts can strengthen recall without making a quiz part of the final grade.',
      ['Which part of the shadow lesson would be worth recalling without the diagram in view?', 'How would you test whether the guides remember the route a week later rather than just after practice?'],
      ['Pick one useful item to recall and hide the answer:', 'Describe how you will check it now and test recall again later:']
    ],
  ],
  '人工智能': [
    [
      'ai-overfitting', '过拟合', 'Overfitting',
      '过拟合指模型把训练资料里的偶然细节也学成了预测规则，导致在训练资料上表现很好，面对新的同类资料却表现较差。判断的关键是比较模型在未参与训练的数据上的表现，而不是只看训练分数。',
      '统计学习和机器学习都关心模型能否用于未见数据，因此通常把训练与最终评估分开。',
      ['用课桌上的照片识别圆规和量角器时，圆规总放在绿纸上。模型可能学会认背景，换成白纸拍摄后就失灵。', '识别手写数字时，模型对参与训练的小组拿了高分，换另一组同学用同一支笔写的数字测试，分数就下跌；模型可能记住了个别同学的笔风。'],
      '训练分数高不必然是过拟合。测试分数偏低也可能是采集条件不同或标签出错，不能只凭一次落差断言原因。',
      ['如何重新收集圆规与量角器照片，才能检查模型是否依赖背景颜色？', '若两套手写数字的标注标准不同，怎样先区分标注问题与模型过拟合？'],
      ['说清模型本该学到的规律和可能记住的杂讯：', '给出独立评估资料的选取办法与判断依据：']
    ],
    [
      'ai-data-drift', '数据漂移', 'Data Drift',
      '数据漂移是指模型实际接收的输入，其分布和先前收集或训练时不同。变化可能体现在亮度、类别占比或常见措辞上；它值得监测，但只有进一步评估才知道预测是否因此变差。',
      '模型部署后，数据监测常把当前一批输入与历史基线作比较，以便在积累足够新标签之前发现变化。',
      ['校园失物照片的采集点移到室内后，照片比以前更暗。小组比较更换前后的亮度分布，再抽查新照片是否仍能正确分类。', '借阅量模型以前多收到周中记录，新校历实施后周末记录明显增多。管理员先比较日期构成，再检查各类日期的预测误差。'],
      '一张模糊照片不是分布漂移；输入分布变了也不必然意味着输入与目标之间的关系发生了变化。',
      ['怎样确定失物照片的变化不是一天阴雨造成的偶然波动？', '周末记录多了，但分开看周中和周末的误差都没变，你会先检查什么再决定是否重训？'],
      ['指定对比的两个时间窗和可测的输入特征：', '说明如何用有标签的样本检查变化是否影响预测：']
    ],
    [
      'ai-retrieval-augmented-generation', '检索增强生成', 'Retrieval-Augmented Generation',
      '检索增强生成先从指定资料库找出与问题相关的片段，再把片段连同问题交给生成模型组织回答。它让回答可以利用最新或专门的材料；检索不到、检索错了，或者模型没有按资料作答，都可能导致错误。',
      '这类方法来自把信息检索与语言生成结合的研究，在回答需要查阅外部知识的问题时尤其常见。',
      ['校园展馆问答先按日期查布展通知，再解释某天入口的变化；如果同名旧通知也被找回，就要核对两份的生效时间。', '木工社从内部教程检索如何清洗画刷的段落。回答错误时，维护者先看检索结果是不是误找了清洗调色盘的指南，再查模型是否读错。'],
      '能显示资料名称不等于回答已经由资料证实；系统也不应在找不到依据时把猜测写成确定答案。',
      ['怎样让读者从答复返回展馆通知中的具体一段，核对入口信息？', '如果片段已经找对但答复仍然错，应优先检查检索还是生成？为什么？'],
      ['交代系统从哪里为这个问题找证据：', '核对生成的说法是否得到片段支持，并说明没有证据时怎么办：']
    ],
    [
      'ai-probability-calibration', '概率校准', 'Probability Calibration',
      '概率校准关注模型说出的概率是否与实际频率相称。如果一批相似条件下的样本都被模型报为约八成可能出现某结果，良好的校准意味着实际大约每十个里有八个出现该结果。',
      '分类模型评估常用校准图，把不同预测概率段内的平均预测值与实际发生比例放在一起比较。',
      ['图书识别器对一百张照片都给出约九成概率属于地图册，人工核对却只有六十张真是地图册，说明这一概率段太自信。', '活动室预测工具给一组周六时段报约三成概率坐满，长期记录每十次里约三次满座，管理者可以按这一频率决定是否准备备用椅。'],
      '校准好不等于善于区分样本。给所有情况都报同一个历史平均概率，有时整体并不失准，却不能挑出更可能发生的案例。',
      ['如果地图册概率约九成的照片只有五张，拿它们评估校准有什么限制？', '怎样设计评估让两个排序能力相近的模型比较谁报的概率更可信？'],
      ['指出要比较的概率段和对应的可观察结果：', '报告该段的样本量、实际频率及偏差方向：']
    ],
    [
      'ai-confusion-matrix', 'Confusion Matrix', null,
      'A confusion matrix is a table whose rows and columns represent actual and predicted classes, in a stated order. Its diagonal counts correct classifications; the other cells show which classes the model tends to mistake for one another.',
      'Classification evaluation uses this table to expose error patterns that an overall accuracy score hides.',
      ['A museum photo classifier often calls postcards photographs but rarely calls photographs postcards. The two off-diagonal cells show this asymmetry.', 'Two sorting models make the same number of mistakes. One sends reusable jars to a discard pile, while the other sends unsuitable jars to inspection. The table makes the operational difference visible.'],
      'Check the row and column labels before interpreting an error. Also check whether the cells display counts or percentages, and which totals were used to calculate percentages.',
      ['Which cell would you inspect first if missing reusable jars were the most expensive error?', 'How could the matrix change when postcards become much rarer, even if the error rates within each actual class stay the same?'],
      ['State what the rows and columns represent:', 'Pick one important error cell and explain what it costs in practice:']
    ],
  ],
  '历史学': [
    [
      'hist-primary-source', '一手史料', 'Primary Source',
      '一手史料是研究某个历史问题时，直接留下观察痕迹的材料，例如当事人的信件、同时期的照片或活动记录。它是否属于一手，要看研究者问的是什么；同一份材料可能直接说明一件事，却只能间接转述另一件事。',
      '历史研究和档案教学通常用这一分类提示读者先厘清材料跟研究问题的关系，再追问它是如何产生的。',
      ['二十年前的校餐菜单可直接说明那天列了哪些菜，却无法单凭菜单知道学生实际买了什么。', '一篇纪念旧车站的周年报道，对建站年份可能只是转述；若研究报道刊出那年人们如何纪念车站，它本身就是当时的材料。'],
      '一手不是可靠性的标签。当事人也会误记或只写下局部；必须核对形成时间、记录目的和材料能覆盖的范围。',
      ['同一张班级合照对校服样式和当天的课程分别能提供多直接的证据？', '如果菜单上有一道菜但许多学生回忆没有见过，你还想寻找什么材料？'],
      ['先说明你的研究问题以及材料由谁何时留下：', '区分它直接显示的内容与必须另找证据的推断：']
    ],
    [
      'hist-source-corroboration', '史料互证', 'Source Corroboration',
      '史料互证是把不同来历的材料放在一起，检查它们是否独立支持同一项说法，也记录它们哪里不一致。关键不在于有几份，而在于它们分别看见了什么、是否都抄自同一个来源。',
      '历史研究常比较档案、实物和口述资料，以辨认某项叙述由哪些证据支撑，并找出应进一步查证的地方。',
      ['两篇校庆文章都写旧体育馆五月开门，但都沿用了同一份年鉴。研究者另找场馆交接表和首场活动票根核对，同时区分交接日和开放日。', '一位老店员记得商店先装了玻璃门，隔壁照片却拍到木门。研究者核实照片日期，发现照片摄于翻修前，两份材料未必冲突。'],
      '两份材料相同不意味彼此独立，冲突也不意味着其中必有一份造假，可能只是日期、用词或观察范围不同。',
      ['怎样检查两篇校庆文章是否只是重复年鉴里的同一句话？', '当两份地图画出的市场边界不同，你先比对它们的哪项信息？'],
      ['提取要互证的是哪一句可检验的说法：', '交代材料是否独立、在哪些细节上一致或分歧：']
    ],
    [
      'hist-periodization', '历史分期', 'Historical Periodization',
      '历史分期是根据研究问题把连续变化划成几个阶段，每条界线都表示某类变化在研究中值得突出。研究建筑、学制或运输时可能得到不同的阶段；分界有时是一个时间段，而不是某一天。',
      '历史写作通过分期组织叙述；不同主题和尺度的分期常被比较，以看清哪些变化更重要。',
      ['写校史可按搬迁日期分出两个校址时代，也可按专业课程调整来分期；两条分界未必重合。', '给社区小店写使用记录，按收银工具可分纸账、电子记录两期，按供货关系则可能以新批发市场开业为界。'],
      '名称和边界是研究者为了说明问题而设的，不表示所有地方同时转变；不该为了配合整齐的年代而忽略重叠。',
      ['如果研究的是新校址怎样影响通勤，课程变化适合做主要界线吗？', '小店从试用电子记录到停用纸账隔了半年，采用哪个时间点分期会各自凸显什么？'],
      ['说出分期服务于什么问题，用哪个变化作界线：', '补充一个过渡或例外，解释为何不妨碍或为何要求重画界线：']
    ],
    [
      'hist-anachronism', '时代错置', 'Anachronism',
      '时代错置是把某个时期才出现的物件、制度或观念放进不相符的年代。研究者不只要核对某样东西何时出现，还要区分用今天的词帮助解释过去，和声称当事人当时就这样理解。',
      '历史叙述和展览说明都要把证据放回当时的语境，避免让今天熟悉的分类取代材料里的原意。',
      ['复原一间没有电灯的旧教室时，展板却说学生用墙上的开关调亮灯光；需要回查供电与布置记录。', '旧账本写有远程订货的记录，展签可以说这种安排与今天的远程购物有相似处，却不能说店家收到了网上订单。'],
      '今天发明的词不一定不能用于历史分析，关键是标明它是研究者的比较用语，不能冒充当时人的说法。',
      ['给旧账本写一句展签，怎样保留今天读者能懂的类比，又避免误导？', '如果插图画出了后来才添置的灯具，怎样标明它反映的是哪个阶段？'],
      ['标出叙述中可能不属于当时的词、物件或制度：', '说明查到的年代证据，并改写一句有清楚时间边界的话：']
    ],
    [
      'hist-oral-history', 'Oral History', null,
      'Oral history documents the remembered experiences of people through recorded interviews. The interview preserves what a person recalls and how they interpret it; it is shaped by the questions, the time of the interview, and what the narrator chooses to share.',
      'Oral history projects in archives and community museums often preserve recordings alongside information about who was interviewed and how the recording may be used.',
      ['A museum interviews former stagehands about how scenery was changed between acts. Their descriptions preserve practical routines that never appeared in the theater programs.', 'Two retired librarians remember different years for introducing a book cart. The interviewer keeps both recollections and checks purchase records before dating the change in a display.'],
      'An interview is neither a perfect transcript of the past nor useless when a date is mistaken. Memories can show what a change meant to people even where other records help establish timing.',
      ['How would you ask about stage routines without assuming that everyone used the same method?', 'If a narrator shares a memory but does not want the audio played publicly, how should you record that limit for future users?'],
      ['Explain whose experience the interview records and how it was elicited:', 'Separate what the account tells you from what you would verify elsewhere:']
    ],
  ],
  '伦理学': [
    [
      'eth-virtue-ethics', '德性伦理学', 'Virtue Ethics',
      '德性伦理学把品格与实践判断放在道德思考的中心。它不只问这个动作是否合规则或带来好结果，还问诚实、勇气、节制等品质在具体情境中如何表现，以及人怎样经由练习形成稳定的好习惯。',
      '西方德性伦理的重要传统可追溯到亚里士多德对品格和实践智慧的讨论。',
      ['同学请你评价一份试讲稿，诚实不必等于当众列出所有缺点；你可私下指出一个关键漏洞，并提供能落实的修改建议。', '义卖结束后账面多出一笔未认领款项，负责记账的同学主动保留记录、找第二个人核查，即使没人催促也不草率结算。'],
      '有德性不等于做过一次好事，也不是把某一品质推到最大。如何兼顾诚实与体贴，需要根据事实作出判断。',
      ['同样是指出试讲问题，什么说法能同时体现诚实和体贴？', '如何判断负责记账的同学是在偶然做好一次，还是养成了可依赖的习惯？'],
      ['说出情境考验了什么品质：', '用一个具体行动表现这些品质，并交代为何不是走向极端：']
    ],
    [
      'eth-ethics-of-care', '关怀伦理', 'Ethics of Care',
      '关怀伦理强调人在具体关系中的相互依赖，以及发现需求、承担照料并检查回应是否合适的责任。判断一项做法是否妥当时，它提醒我们留意抽象规则容易漏掉的处境，以及接受照顾的人如何看待这种帮助。',
      '这一路径在当代道德哲学中发展，特别关注照料实践和人在关系中的实际处境。',
      ['读书小组轮流替缺席者补笔记。有人只能晚些上线时，组织者先问对方需要摘录还是讨论录音，再调整共享方式。', '每周总是同一个人布置共享教室，大家以为对方乐意。小组听到她其实来不及吃午饭后，共同改了轮值安排。'],
      '关怀不是猜测对方需要什么后替他决定，也不是要求照料者无限付出。它需要倾听和可持续的责任分担。',
      ['怎样向缺席的同学了解需求，同时保留他拒绝帮助的空间？', '轮值改了以后，你会跟谁确认负担是否真的分散了？'],
      ['指出容易被忽略的需要，以及谁最了解它：', '给出可持续的回应，说明怎样请双方反馈：']
    ],
    [
      'eth-conflict-of-interest', '利益冲突', 'Conflict of Interest',
      '利益冲突出现在一个人应按某种职责独立判断，而另一项关系、收益或承诺可能妨碍这一判断时。即使当事人尚未做偏袒的决定，情况本身也值得披露，并视影响调整决策安排。',
      '评审、采购和其他委托判断场合常设置披露与回避流程，以使意见可靠且能被他人检查。',
      ['社团挑选印刷店，一位评委的亲属经营候选店。他说明关系，由其他人依据相同报价规则评定。', '学生展览评选中，一位评委参加过某件候选作品的早期构思。她仍可介绍统一评分规则，但不参与该作品的打分。'],
      '有利益冲突不等于已经作弊；反过来，自认客观也不是无需披露的理由。是否回避要看角色、影响和可用的替代安排。',
      ['如果懂技术的人也是出品方成员，怎样保留其专业信息而不让其掌握最后评分？', '同一个人既报价格又在采购组投票时，旁观者需要知道哪些事实才能判断程序是否可信？'],
      ['先列出对他人负有的职责和可能干扰判断的利益：', '说明向谁披露，哪些环节应由别人负责：']
    ],
    [
      'eth-informed-consent', '知情同意', 'Informed Consent',
      '知情同意要求一个人在明白参与目的、要做什么、资料用途和主要影响之后，自主决定是否参与。它不是只拿到同意这一结果，还要让人能提问、能拒绝，并说明哪些决定之后仍可更改。',
      '研究伦理和其他需要授权的活动都用知情同意保障参与者能根据可理解的信息自行选择。',
      ['学生做课程项目需录下棋步骤，拍摄前说明镜头范围、谁能看回放，并允许不愿出镜者改为记录棋谱。', '社团将成员的练习作品用作公开展览。活动报名时只约定课堂点评，因此要为公开展示另行说明署名与撤回安排。'],
      '签字不自动证明理解或自愿，同意一次也不是给所有未来用途授权。新增用途时，应检查是否已经得到清楚、适用的同意。',
      ['怎样用一个不带压力的问题，确认成员分得清课堂点评和对外公开？', '如果作品在某个时间点之后无法从印刷材料撤回，应该在什么时候说明这个限制？'],
      ['用参与者能懂的话交代目的、用途和可选项：', '说清拒绝和退出的办法，以及撤回的实际限度：']
    ],
    [
      'eth-moral-luck', 'Moral Luck', null,
      'Moral luck is the puzzle that moral judgments can vary with circumstances or outcomes beyond a person’s control. If two people make an equally careless choice but only one brings about a bad result, we may blame them differently even though their choices were alike.',
      'Bernard Williams and Thomas Nagel helped give the problem its modern form by questioning how far moral assessment can be limited to what people control.',
      ['Two exhibit volunteers skip the same final latch check. An unexpected draft loosens a panel in only one room, damaging a model. One volunteer gets more blame despite the same omission.', 'Two club treasurers forget to save identical booking confirmations. One venue sends a reminder, while the other silently releases the slot. Members treat the two lapses differently because only one group loses its room.'],
      'The puzzle does not imply that consequences are irrelevant or that nobody owes a repair. Responsibility for fixing an outcome can be considered separately from blame for the original choice.',
      ['Should both volunteers receive the same feedback on their decision to skip the check? Why?', 'Could one treasurer owe the group more work to repair the result while both deserve the same criticism?'],
      ['Separate the choice from the circumstance or outcome the person did not control:', 'Explain how you would assign blame and how you would assign responsibility for repair:']
    ],
  ],
  '语言学': [
    [
      'ling-minimal-pair', '最小对立体', 'Minimal Pair',
      '最小对立体是同一种语言或变体里的两个形式，它们在同一位置只差一个语音单位，却表达不同意义。其余部分保持相同，便于判断意义的变化能否归到这一处语音差别。',
      '音系学用最小对立体检验声音差别能不能区分词义，也可用类似方法检查声调对立。',
      ['英语的 pin 和 bin 起始辅音不同，其他音相同，分别表示大头针和箱子，可用来练习辨别两个起始音。', '普通话的“汤”和“糖”音节中的辅音、元音相同，声调不同；词义有别，说明这里的声调有区分作用。'],
      '拼写只差一个字母不是判定标准，要实际比较语音。两个形式声音不同但指同一个词时，也不能仅凭差别把它们当作词义对立。',
      ['如果用“书”和“树”给普通话学习者设计听辨练习，需要把哪些声音条件保持不变？', '为什么比较最小对立体时，应先确认两种读法来自同一种语言变体？'],
      ['说出两个不同意义的形式：', '指出唯一变化的语音位置，并说明其他发音条件如何相同：']
    ],
    [
      'ling-morpheme', '语素', 'Morpheme',
      '语素是语言中带有意义或语法作用的最小单位。有的语素能够单独成为词，有的必须附在别的成分上。判断时要找反复出现、功能相对稳定的组成部分，不是按音节或字母机械切分。',
      '形态学用语素分析词怎样组成，以及复数、否定等信息怎样加到词上。',
      ['分析英语 unhelpful 时，可把 un- 的否定、help 的基本意义和 -ful 的构词作用分开。', '在“剪纸”这个词里，“剪”保留动作意义，“纸”指材料；拿“剪布”和“白纸”对比，可看出两个成分怎样用在其他表达里。'],
      '语素不等于音节、汉字或独立的词。一个语素可能不止一个音节，也可能像英语的某些词缀那样根本不能独立使用。',
      ['把“洗衣机”和“洗碗机”对照看，哪些部分在反复出现，分别贡献什么意义？', '某个词可按发音分成两段，如果两段没有可辨认的意义或语法功能，你还缺什么证据才能判断有两个语素？'],
      ['拆出一个有稳定功能的成分，并说出它做什么：', '举一个平行用例检验这种拆分，再交代它能否单独成词：']
    ],
    [
      'ling-conversational-implicature', '会话含意', 'Conversational Implicature',
      '会话含意是听者根据语境、共同知识和交谈目的，从一句话中推出来的额外意思，并非话语字面上承诺的内容。换个语境，推断可能改变；说话者也常能补一句话取消它，而不产生字面矛盾。',
      '格赖斯用会话含意解释交谈者如何借助对彼此合作的合理预期，理解没有明说的信息。',
      ['有人问“现在能练琴吗”，室友说“隔壁在开线上课”。字面上只说明隔壁在上课，当前语境通常让人推断最好先别弹。', '问卷反馈写“有的说明读起来很清楚”，设计者可能推断并非所有说明都清楚；若接着说“其实我后来读完发现每段都清楚”，前一层含意就被取消。'],
      '没有明说的意思并非都由词义固定。也不能假定听者的猜测就是对方意图，尤其当双方并不共享关键信息时。',
      ['补充哪一句可以取消“先别练琴”的推断，又不否认隔壁正在上课？', '如果反馈作者只读了说明的前两段，为什么不能直接推断剩余段落写得差？'],
      ['分别复述字面内容和听者推出来的内容：', '交代推断依赖的语境，并试着用一句补充说明消除它：']
    ],
    [
      'ling-syntactic-ambiguity', '句法歧义', 'Syntactic Ambiguity',
      '句法歧义发生在同一串词可以用两种或更多方式组合时。即使每个词的意思都没有变，不同成分归到不同片段、或修饰范围不同，整句话仍会产生不同的理解。',
      '句法分析常用歧义显示句子内部有层级结构，而不是一串词按顺序排好就只有一种关系。',
      ['“喜欢拍照的老师和学生都来了”可把“喜欢拍照”只用来修饰老师，也可用来修饰老师和学生两群人。', '“周五或周六上午可以来”可能把上午只限定在周六，也可能把两天都限定在上午；预约表最好分别写出两天的时段。'],
      '句法歧义不是单个词有多义，而是词之间的组合关系有多种。上下文可能让一种读法更自然，却不等于原句结构只有一种。',
      ['怎样分别改写拍照一句，让两种读法各自只剩下一种？', '如果预约口头表达里的停顿已经消除了歧义，写成公告时怎样保留这种区别？'],
      ['标出同一串词的两种组合或修饰范围：', '分别改写成读者不必猜结构的句子：']
    ],
    [
      'ling-code-switching', 'Code-Switching', null,
      'Code-switching is a shift between languages or varieties within an interaction. A speaker may switch between turns or inside a turn to address someone, mark a change of footing, or draw on expressions shared by a particular audience.',
      'Sociolinguists study switching in recorded conversations, looking at where it occurs and how the other participants respond.',
      ['Two volunteers discuss a display in Spanish, then one turns to an English-speaking visitor and explains the same opening hours in English.', 'During a conversation in English, a bilingual student retells a joke in the language in which it was told, then returns to English to explain why it was funny.'],
      'Switching is not by itself a sign of poor fluency. Nor is every use of a word borrowed from another language evidence that a speaker has switched codes.',
      ['How does the change of addressee in the exhibit differ from the reason for switching during the joke?', 'If a borrowed word is common even among people who speak only one language, what extra evidence would help identify a switch?'],
      ['Locate where the speaker switches and who is listening:', 'Offer a reason for the shift and point to evidence in the surrounding conversation:']
    ],
  ],
  '科学哲学': [
    [
      'sphil-falsifiability', '可证伪性', 'Falsifiability',
      '可证伪性问的是：如果一项经验主张不成立，是否能说出什么样的观察会与它冲突？能事先给出这样的失败条件，主张就承担了被现实检验的风险，而不是等结果出来再把任何现象都解释成支持。',
      '波普尔把可证伪性作为讨论经验科学界限的一项判据，并强调理论不能靠积累相符案例得到最终证明。',
      ['有人说某款笔在两种指定纸面上划出的线都不会晕开，只要按约定的墨量和计时条件测到一张纸上晕开，就有了反例。', '有人说每次实验结果都符合某种看不见的节奏，却不愿预先说明何时应出现什么结果。组员因此无法安排会让说法失败的测试。'],
      '可证伪不是已经被推翻。一次不合预期的观察还可能来自操作或辅助假设出错，不能不查实验条件就宣布整套理论失效。',
      ['怎样把“这支笔在好纸上不晕开”改写成别人知道怎么检验的说法？', '当一次测试与预期冲突时，你会先复核哪些条件来判断反例是否可信？'],
      ['把主张改写为有适用范围的预测：', '指出什么观察会与它冲突，以及如何排除基本的测量问题：']
    ],
    [
      'sphil-underdetermination', '证据对理论的欠决定性', 'Underdetermination of Theory by Evidence',
      '证据对理论的欠决定性指在手头证据之下，可能有不止一种不同的解释都说得通。证据并非没有用，它仍能排除一些解释；只是现有证据不足以让我们在剩下的解释中唯一选定一种。',
      '科学哲学常用这个概念讨论证据怎样约束理论选择，也区分可由补充测试解决的情形和更持久的难题。',
      ['自习室的温度曲线每天中午上升，日照增加和使用人数增加都能解释曲线。还没测过无人但有日照的房间时，原记录无法区分两种解释。', '纸船总向水槽左边偏，用同一条路线看到的轨迹既符合水槽微斜，也符合船身不对称。转动水槽或更换对称船可让解释给出不同预测。'],
      '现有证据不够不等于任何解释都同样可信，也不等于永远没有办法选择。可先比较解释还需要哪些没有验证的假设。',
      ['自习室例中，哪组补充记录最能把日照与人数的作用分开？', '如果把纸船换成对称模型以后仍然左偏，哪些解释留下，哪些受到削弱？'],
      ['列出共享一组证据的两个竞争解释：', '提出能让它们给出不同预测的一项新观察：']
    ],
    [
      'sphil-theory-ladenness', '观察的理论负载', 'Theory-Ladenness of Observation',
      '观察的理论负载指我们用什么仪器、注意到什么、把读数当作哪种现象，往往受到已有概念和假设影响。原始记录与对记录的解释可以区分，但并非只要拍照或读表就完全脱离理论。',
      '科学哲学借此讨论观察与解释能分开到什么程度，以及不同背景下的研究者怎样复查彼此的证据。',
      ['两组学生看见水槽视频里同一条亮线，一组将它标为水面波峰，另一组怀疑是灯光反射。改换照明角度再拍，能够帮助检验各自的读法。', '使用电子温度探头时，学生若把刚插入水中的第一帧读数当水温，就默认了仪器立即响应；等读数稳定才测，是依据另一种测量假设。'],
      '观察受假设影响不等于事实由人任意决定。可以公开记录方法、改变条件和交叉测量，让不同读法接受共同检查。',
      ['若要让两组都能检查亮线是什么，应保留哪些原始记录和拍摄条件？', '如何用另一种测量方式检验探头等待稳定的做法是否可靠？'],
      ['先区分记录本身和研究者给记录的解释：', '指出解释依赖哪个前提，提出一种可复核的检查：']
    ],
    [
      'sphil-mechanistic-explanation', '机制解释', 'Mechanistic Explanation',
      '机制解释通过指出有哪些部件、每个部件做什么，以及它们如何连起来产生结果，回答现象是怎么发生的。它比只说两个量一起变多走了一步，也要求所提出的环节能被观察或用干预检查。',
      '当代科学哲学借机制分析来说明许多科学解释如何将可观测的部件、活动和组织关系连到待解释现象。',
      ['透明订书机模型里，按压手柄把力传给推片，推片把钉子推出，底座凹槽弯折钉脚；卸下底座可检查最后一步到底起什么作用。', '观察自吸水花盆时，学生追踪储水盒、吸水绳和土壤的连接。把绳与水隔开后上层土变干，比仅记录两个湿度曲线更能检验传水路径。'],
      '给现象换个名字或列出一堆部件还不算机制解释，必须交代这些部件按什么方式接续活动，并给出可检查的联系。',
      ['如果订书钉能穿纸却不能卡住，机制图上应先检查哪一步？', '花盆实验中只看到土变干，还要控制什么条件才便于检验吸水绳的作用？'],
      ['画出从起点到结果的部件和活动顺序：', '选一处改变它，说明机制预测的结果与如何观察：']
    ],
    [
      'sphil-scientific-realism', 'Scientific Realism', null,
      'Scientific realism is the view that successful scientific theories can give us genuine, though revisable, knowledge of a world that exists independently of us. That claim can extend to well-supported things and processes we cannot directly observe.',
      'Debates about realism ask whether predictive success gives reason to believe what theories say about unobservable things, or only reason to use the theories for their observable predictions.',
      ['A class predicts how gas pressure changes with volume. A realist can ask what evidence beyond fitting that curve supports the account in terms of moving molecules.', 'Several independent experiments point to a crystal arrangement. A realist takes their agreement as a reason to believe something about that arrangement, not just a reason to keep using the measurements.'],
      'Realism does not say every detail of every successful model is literally true. Treating some claims as well supported is compatible with revising others when new evidence appears.',
      ['What kind of independent evidence would make a proposed crystal arrangement more than a good fit to one experiment?', 'If a different gas model predicts the same pressure curve, what claim might a realist withhold until more evidence is available?'],
      ['Separate what can be directly measured from what the theory says exists:', 'Name evidence that bears on the unobservable claim and say what remains uncertain:']
    ],
  ],
};

export const expansion = Object.entries(groups).flatMap(([discipline, rows]) =>
  rows.map(([id, term, termEn, definition, origin, cases, misconceptions, questions, scaffold]) => ({
    id,
    mode: 'cognition',
    lang: termEn === null ? 'en' : 'zh',
    discipline,
    term,
    ...(termEn === null ? {} : { termEn }),
    learn: { definition, origin, cases, misconceptions, questions },
    scaffold
  }))
);
