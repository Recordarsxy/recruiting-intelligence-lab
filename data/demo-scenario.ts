export type DemoStepId =
  | "jd"
  | "understanding"
  | "strategy"
  | "search"
  | "results"
  | "evidence";

export type CandidateGroup = "highMatch" | "needsVerification";

export interface ScoreEvidence {
  criterion: string;
  finding: string;
  source: string;
  points: number;
}

export interface DemoCandidate {
  id: string;
  label: string;
  role: string;
  company: string;
  location: string;
  score: number;
  group: CandidateGroup;
  summary: string;
  evidence: ScoreEvidence[];
  gaps: string[];
}

export const demoScenario = {
  disclosure:
    "本案例中的公司、岗位与候选人均为合成资料；所有 AI 结果均是为公开演示稳定性准备的预生成的模拟输出。",
  role: {
    title: "海外 SaaS 销售负责人",
    company: "澄湾科技（虚构）",
    location: "上海 / 新加坡，混合办公",
    mission: "从 0 到 1 搭建东南亚销售体系，并在首个完整年度形成可复制的企业客户拓展方法。",
    responsibilities: [
      "制定东南亚市场进入与重点行业策略",
      "建立从线索、商机到续约的销售漏斗",
      "招募并管理 6–10 人的区域销售团队",
      "与产品、交付和渠道伙伴共同推进复杂项目",
    ],
    requirements: [
      "5 年以上 B2B SaaS 销售经验",
      "有东南亚至少两个市场的落地经历",
      "承担过团队管理和收入目标",
      "能够使用英语完成客户沟通与商务谈判",
    ],
  },
  understanding: {
    businessOutcome:
      "这不是单纯的销售执行岗，核心是把早期市场验证转化为可管理、可复制的区域增长机制。",
    mustHave: [
      "企业级 SaaS 复杂销售经验",
      "东南亚多市场开拓证据",
      "带队并承担明确收入目标",
    ],
    preferred: [
      "熟悉数据或协同类产品",
      "有渠道生态搭建经验",
      "经历过从 0 到 1 的区域业务阶段",
    ],
    unknowns: [
      "首年收入目标尚未量化",
      "直销与渠道的预期占比待确认",
      "出差频率与常驻安排待确认",
    ],
  },
  strategy: {
    layers: [
      {
        label: "核心池",
        logic: "东南亚区域负责人 + 企业 SaaS + 明确带队和收入责任",
      },
      {
        label: "相邻池",
        logic: "区域销售总监 / 国家经理，具备跨市场复制潜力",
      },
      {
        label: "验证池",
        logic: "行业与区域吻合，但团队规模或收入归属需要补证",
      },
    ],
    keywords: ["Enterprise SaaS", "Southeast Asia", "Regional Sales", "GTM", "ARR"],
    reviewChecks: [
      "避免只按职位名称判断资历",
      "把每条结论回指到履历证据",
      "信息缺失标记为待验证，不用推测补齐",
    ],
  },
  searchSummary: {
    scanned: 24,
    passedBasics: 8,
    shortlisted: 4,
    note: "模拟搜索仅展示固定合成样本，不连接任何招聘平台或人才数据库。",
  },
  candidates: [
    {
      id: "candidate-a",
      label: "候选人 A（合成）",
      role: "亚太区销售总监",
      company: "星桥云科（虚构）",
      location: "新加坡",
      score: 88,
      group: "highMatch" as const,
      summary: "区域、产品形态与带队经历均有直接证据，适合作为优先沟通对象。",
      evidence: [
        {
          criterion: "企业 SaaS",
          finding: "连续 7 年负责中大型企业软件销售",
          source: "合成履历 · 经历 01",
          points: 24,
        },
        {
          criterion: "区域经验",
          finding: "覆盖新加坡、马来西亚与泰国三个市场",
          source: "合成履历 · 项目 02",
          points: 24,
        },
        {
          criterion: "团队与业绩",
          finding: "管理 9 人团队并承担区域年度收入目标",
          source: "合成履历 · 经历 02",
          points: 22,
        },
        {
          criterion: "0→1 阶段",
          finding: "曾建立当地首个直销与渠道协同流程",
          source: "合成履历 · 项目 03",
          points: 18,
        },
      ],
      gaps: ["英语董事会汇报深度需要面谈确认"],
    },
    {
      id: "candidate-b",
      label: "候选人 B（合成）",
      role: "东南亚区域销售负责人",
      company: "帆屿软件（虚构）",
      location: "上海",
      score: 82,
      group: "highMatch" as const,
      summary: "区域开拓与收入责任清晰，团队管理规模略小但与岗位阶段匹配。",
      evidence: [
        {
          criterion: "企业 SaaS",
          finding: "5 年订阅制数据产品销售经历",
          source: "合成履历 · 经历 01",
          points: 22,
        },
        {
          criterion: "区域经验",
          finding: "完成越南和印尼两个新市场首单",
          source: "合成履历 · 项目 01",
          points: 23,
        },
        {
          criterion: "团队与业绩",
          finding: "带领 5 人小组，连续两年承担区域指标",
          source: "合成履历 · 经历 02",
          points: 19,
        },
        {
          criterion: "0→1 阶段",
          finding: "设计合作伙伴分级与商机共管规则",
          source: "合成履历 · 项目 02",
          points: 18,
        },
      ],
      gaps: ["是否能在六个月内扩编至 10 人需要确认"],
    },
    {
      id: "candidate-c",
      label: "候选人 C（合成）",
      role: "区域大客户总监",
      company: "远汀数据（虚构）",
      location: "吉隆坡",
      score: 74,
      group: "needsVerification" as const,
      summary: "行业和客户复杂度吻合，但履历未说明完整团队管理责任。",
      evidence: [
        {
          criterion: "企业 SaaS",
          finding: "6 年大型企业客户拓展经历",
          source: "合成履历 · 经历 01",
          points: 23,
        },
        {
          criterion: "区域经验",
          finding: "客户覆盖马来西亚与菲律宾",
          source: "合成履历 · 客户摘要",
          points: 21,
        },
        {
          criterion: "团队与业绩",
          finding: "描述为项目带队，未说明正式汇报人数",
          source: "合成履历 · 经历 02",
          points: 14,
        },
        {
          criterion: "0→1 阶段",
          finding: "参与新市场启动，但职责边界不完整",
          source: "合成履历 · 项目 01",
          points: 16,
        },
      ],
      gaps: ["正式团队管理人数未知", "区域收入目标归属不明确"],
    },
    {
      id: "candidate-d",
      label: "候选人 D（合成）",
      role: "渠道业务总监",
      company: "澜图协作（虚构）",
      location: "曼谷",
      score: 68,
      group: "needsVerification" as const,
      summary: "渠道网络有价值，但直销方法与复杂企业交易经验需要进一步补证。",
      evidence: [
        {
          criterion: "企业 SaaS",
          finding: "4 年协作软件渠道销售经历",
          source: "合成履历 · 经历 01",
          points: 17,
        },
        {
          criterion: "区域经验",
          finding: "负责泰国与越南合作伙伴网络",
          source: "合成履历 · 经历 02",
          points: 22,
        },
        {
          criterion: "团队与业绩",
          finding: "管理 7 人渠道团队，收入目标口径未披露",
          source: "合成履历 · 经历 02",
          points: 16,
        },
        {
          criterion: "0→1 阶段",
          finding: "搭建渠道招募流程，但缺少直销闭环证据",
          source: "合成履历 · 项目 02",
          points: 13,
        },
      ],
      gaps: ["企业直销经验不足", "收入目标及达成情况未知"],
    },
  ],
};

export type DemoScenario = typeof demoScenario;
