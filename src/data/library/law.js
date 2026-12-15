export const law = [
  {
    id: 'law-presumption-of-innocence',
    mode: 'cognition',
    lang: 'en',
    discipline: '法学',
    term: 'Presumption of Innocence',
    termEn: '',
    learn: {
      definition: 'The presumption of innocence means that an accused person is treated as not guilty unless the prosecution proves guilt according to the required legal standard. It allocates the burden of proof and reduces the risk that punishment follows accusation. The presumption can be rebutted by evidence, so it does not assert that the accused is factually innocent.',
      origin: 'The principle is rooted in Roman-canon legal tradition and became a clear common-law rule in cases such as the United States Supreme Court decision in Coffin v. United States in 1895. It is now protected in documents including the Universal Declaration of Human Rights and the European Convention on Human Rights.',
      cases: [
        'A person is arrested after a package in their name is found to contain contraband. The prosecution must show knowledge or control, not merely that the person was associated with the package; otherwise arrest itself becomes proof.',
        'A colleague is accused of leaking a document. In a criminal trial, the company would need strong evidence beyond reasonable doubt. In an internal inquiry, the standard may differ, but the accused should still know the allegations and be able to respond.'
      ],
      misconceptions: 'The presumption does not mean courts must believe the accused, ignore evidence, or release dangerous people without conditions. It means the state carries the burden of proving guilt; personal suspicion and public opinion cannot substitute for that proof.',
      questions: [
        'Who has the burden of proving the disputed fact?',
        'What evidence standard applies in this setting?',
        'Am I treating an accusation as proof because the claim is vivid or repeated?'
      ]
    },
    scaffold: [
      'The accusation and available evidence are:',
      'The required proof and burden holder are:',
      'My judgment would change if the following evidence were shown:'
    ]
  },
  {
    id: 'law-due-process',
    mode: 'cognition',
    lang: 'zh',
    discipline: '法学',
    term: '正当程序',
    termEn: 'Due Process',
    learn: {
      definition: '正当程序指公权力在剥夺生命、自由、财产或其他重要资格前，必须提供明确依据、告知理由、给予申辩机会，并由中立裁断者按可预期的步骤作出决定。它的核心不是形式繁文，而是让权力受规则和程序约束。',
      origin: '英国《大宪章》确立“非依法律裁判不得剥夺自由或财产”的传统；美国宪法第五和第十四修正案将其发展为“正当程序条款”，后来许多国家的行政法与宪法制度也吸收了告知、听证和回避等要求。',
      cases: [
        '学校若要开除学生，应先说明违纪事实和规则依据，给学生提交证据与答辩的机会，并由与案件没有利害冲突的人员审查；只发布结论而不给申辩机会，就违反正当程序。',
        '行政机关要求企业停产整改，应告知具体违法事项、法律条款和证据，允许陈述与听证，并说明救济途径；否则企业无法知道自己究竟违反了什么。'
      ],
      misconceptions: '正当程序不是拖延或“走流程”。步骤必须服务于准确、公正和可复核；同时它也不保证结果必然正确，而是通过公开理由和申辩来降低错误与滥权风险。',
      questions: [
        '决定者是否说明了事实、规则和证据？',
        '当事人有没有实际机会申辩和提交反证？',
        '裁断者是否存在利益冲突或既定结论？'
      ]
    },
    scaffold: [
      '被决定事项及其后果是：',
      '告知、申辩和中立性的现状是：',
      '为使决定可复核，需要补充的程序是：'
    ]
  },
  {
    id: 'law-procedural-vs-substantive-justice',
    mode: 'cognition',
    lang: 'zh',
    discipline: '法学',
    term: '程序正义与实体正义',
    termEn: 'Procedural and Substantive Justice',
    learn: {
      definition: '实体正义关注结果是否正确、公平，例如责任是否查明、损害是否得到适当救济；程序正义关注得出结果的规则是否公正，例如告知、举证、听证、回避和公开。二者通常相互支持，但有时会出现紧张：严格程序可能导致错误结果，追求结果也可能破坏程序。',
      origin: '这一区分贯穿英美程序正当性与大陆法系法定原则的发展。美国学者罗尔斯后来提出纯粹程序正义的概念，说明在适当制度下，公平程序本身就是结果正当性的重要来源。',
      cases: [
        '两名嫌疑人证据相近，警方若为了“破案”选择性披露不利证据，即使最终定罪可能接近真实，程序违法仍会损害制度可信度，并使无辜者缺乏自卫工具。',
        '公司按明确绩效规则辞退员工，规则程序完备，但规则本身若歧视哺乳期员工，实体结果仍不正义；反之，结果看似同情，若绕过既定申诉程序也会损害他人预期。'
      ],
      misconceptions: '程序正义不等于“程序越复杂越正义”，实体正义也不能简化为“我认可的结果”。关键是程序能否减少错误和偏私，以及结果能否从可接受的法律规则与事实中推导出来。',
      questions: [
        '我认为的结果正义依赖哪些事实认定？',
        '现有程序是否让双方都有机会影响结果？',
        '为了达到我想要的结果，是否牺牲了哪些公共规则？'
      ]
    },
    scaffold: [
      '目标结果及其理由是：',
      '认定事实和保障申辩的程序是：',
      '程序与结果冲突时需要维护的公共价值是：'
    ]
  },
  {
    id: 'law-rights-versus-power-boundary',
    mode: 'cognition',
    lang: 'zh',
    discipline: '法学',
    term: '权利与权力的边界',
    termEn: 'Boundary between Rights and Power',
    learn: {
      definition: '权利是个人或组织受法律保护的行为空间，例如表达、财产、隐私和契约自由；权力则是国家或组织依据授权改变他人法律地位的能力，例如处罚、征税、许可和强制执行。二者的边界在于：权利不需要逐一授权即可行使，权力必须有明确法律依据并受比例约束。',
      origin: '近代宪政理论通过社会契约、分权和基本权利清单来约束国家权力；从洛克、孟德斯鸠到现代宪法，核心问题都是如何既授权国家保护公共利益，又防止其无限侵入私人领域。',
      cases: [
        '政府要拆除一栋违建，不能只证明建筑影响规划，还要说明认定程序、法律依据、救济渠道和拆除是否必要；居民权利使强制力必须说明理由。',
        '平台可以依据用户协议处理账号，但若规则含义模糊、用户无法申诉，平台影响力就可能演变为实际上的权力；此时需要透明规则与救济机制约束。'
      ],
      misconceptions: '边界不是“个人绝对自由、国家绝对不得介入”，也不是多数人利益自动压倒个人权利。限制权利仍需合法目的、明确规则、必要手段和相称损害；拥有能力也不等于拥有法律权力。',
      questions: [
        '主张行使的是权利还是需要授权的权力？',
        '干预的法律依据、目的和必要性是什么？',
        '被影响者如何知道理由并获得救济？'
      ]
    },
    scaffold: [
      '一方主张的权利空间是：',
      '另一方权力的授权来源和目的是：',
      '干预是否必要、相称并可申诉是：'
    ]
  },
  {
    id: 'law-spirit-of-contract',
    mode: 'cognition',
    lang: 'zh',
    discipline: '法学',
    term: '契约精神',
    termEn: 'Spirit of Contract',
    learn: {
      definition: '契约精神指自愿承诺应被认真履行的公共伦理：当事人在了解主要条件后作出约定，就应善意配合、按合理预期执行，并在情况重大变化时诚信协商，而不是利用细节、拖延或信息优势让对方落空。',
      origin: '罗马法谚“契约必须遵守”后来经教会法与近代自然法学说发展，成为市场经济和现代合同法的重要原则；各国制度通常以合同效力、诚实信用、缔约过失和情势变更等规则予以落实。',
      cases: [
        '一家婚礼供应商临时接到更高报价，仍应按已确认订单履行；若确有不可抗力，也应尽早通知、协助寻找替代方案，而不是单方面消失。',
        '公司向候选人发出入职通知后因预算变化撤回，即便尚未签订劳动合同，也可能损害候选人辞去原工作后的合理信赖；商业社会中，守约价值不只在纸面签字。'
      ],
      misconceptions: '契约精神不是“只要合同没写就什么都能做”，也不是在任何变化下都必须机械履约。它要求诚实披露、清晰约定、合理解释和善意救济；法律的底线与长期声誉共同维持合作预期。',
      questions: [
        '对方对这份承诺的合理预期是什么？',
        '我是否利用了条款漏洞或信息不对称？',
        '条件变化后，哪种补救方式最能减少对方损失？'
      ]
    },
    scaffold: [
      '我作出的承诺及其关键条件是：',
      '对方的合理信赖是：',
      '遇到变化时的善意补救方案是：'
    ]
  },
  {
    id: 'law-burden-of-proof',
    mode: 'cognition',
    lang: 'zh',
    discipline: '法学',
    term: '举证责任',
    termEn: 'Burden of Proof',
    learn: {
      definition: '举证责任规定由谁提出证据证明争议事实，以及未证明时由谁承担不利后果。它通常分配给主张事实或更容易接触证据的一方，并区分证明标准：刑事案件一般要求排除合理怀疑，民事案件常用高度可能性或优势证据。',
      origin: '古罗马与罗马教会法发展出“主张者证明、否认者不需证明”等证据规则；现代诉讼制度进一步区分提供证据的责任与说服责任，并针对职务行为、因果关系等特殊情形设置举证责任倒置。',
      cases: [
        '买方起诉卖方交付的设备不合格，买方通常需证明合同要求、故障表现和缺陷与损失的关联；若卖方主张已维修完毕，则需证明维修完成。',
        '患者主张医院漏诊导致损害，医学记录在医院掌握，某些法律制度会在因果关系或过错要件上调整举证负担，以避免弱者因信息不对称而完全无法维权。'
      ],
      misconceptions: '举证责任不是说谁嗓门大或谁更可怜就胜诉，也不等于被告永远无需举证。主张者不能凭空指控后把责任推给对方；掌握证据的一方不配合时，法律也可能推定对他不利的事实。',
      questions: [
        '争议事实分别由谁主张、谁更接近证据？',
        '该场景适用什么证明标准？',
        '若证据无法取得，法律风险应落在哪一方？'
      ]
    },
    scaffold: [
      '关键事实和主张方是：',
      '现有证据与其证明程度是：',
      '若待证事实不清，不利后果应归于：'
    ]
  },
  {
    id: 'law-non-retroactivity',
    mode: 'cognition',
    lang: 'zh',
    discipline: '法学',
    term: '法不溯及既往',
    termEn: 'Non-retroactivity of Law',
    learn: {
      definition: '法不溯及既往指人们应按行为当时的有效规则评价其后果，新规则原则上不能改变已经完成行为的法律性质。它保护可预期性：公民在行动前应能知道什么被允许、什么被禁止，不能事后被新标准惩罚。',
      origin: '这一原则源于法治对法律安定性的要求，并在许多国家宪法、立法法和刑法“从旧兼从轻”规则中具体化；国际人权文件也禁止重事后制定的法律给予更重刑罚。',
      cases: [
        '某人按当时规则从事经营，后来监管规定收紧并提高罚款；新罚则不能直接适用于规则变化前已经完成的经营行为，否则等于让过去的人承担未来义务。',
        '新的较轻刑罚出台后，对尚未终审的旧行为若新法更有利，许多制度允许适用新法；这说明例外本身仍以保护被告预期和权利为目的。'
      ],
      misconceptions: '该原则不是说法律永远不能影响过去的关系，也不是所有新规则都无效。程序性规则、有利规则、解释性规则或继续状态如何处理，需依具体法律制度判断；核心是禁止不利溯及和事后加重。',
      questions: [
        '行为完成时的有效规则是什么？',
        '新规则是否使当时合法或较轻的行为变重？',
        '适用或不溯及，哪一种更保护合理预期？'
      ]
    },
    scaffold: [
      '待评价行为及其时点是：',
      '当时规则与当前规则的区别是：',
      '从旧还是从轻的决定依据是：'
    ]
  },
  {
    id: 'law-proportionality-principle',
    mode: 'cognition',
    lang: 'en',
    discipline: '法学',
    term: 'Proportionality Principle',
    termEn: '',
    learn: {
      definition: 'The proportionality principle asks whether an exercise of public power that limits a right is genuinely capable of achieving a legitimate aim, is the least restrictive effective means, and imposes burdens on the affected person that are proportionate to the public benefit. It is a structured way to test whether the end justifies the particular means.',
      origin: 'The principle developed strongly in German administrative and constitutional law after the Second World War and became central to European human-rights review. Related reasonableness and balancing standards also appear in comparative constitutional law and administrative law.',
      cases: [
        'To stop cheating during an exam, a school may prohibit unauthorized devices and inspect bags according to clear rules. Requiring every student to undergo a full-body scan would be more intrusive than less invasive measures and would need a far stronger justification.',
        'A city may restrict parking near a hospital to keep emergency access open. Banning all residents within one kilometer from receiving deliveries could exceed that aim, even if the city cites safety, because the rule sweeps much wider than the problem.'
      ],
      misconceptions: 'Proportionality does not mean every restriction is invalid whenever someone is harmed, nor that courts simply impose personal policy preferences. It requires evidence of the aim, effectiveness of the means, less restrictive alternatives, and a reasoned balance between competing interests.',
      questions: [
        'What legitimate aim does the measure actually serve?',
        'What less restrictive alternative could achieve most of that aim?',
        'Why do the benefits outweigh the burden on the affected rights?'
      ]
    },
    scaffold: [
      'The right, public aim, and chosen measure are:',
      'Alternative measures and their costs are:',
      'The final balance and its reasons are:'
    ]
  }
];
