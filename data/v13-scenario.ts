import { demoScenario, type DemoCandidate } from "./demo-scenario";

export interface V13RuleSection {
  id: string;
  title: string;
  description: string;
  items: readonly string[];
}

export interface V13RulePack {
  version: number;
  status: "draft" | "approved";
  sections: readonly V13RuleSection[];
}

export interface V13CampaignStep {
  id: string;
  label: string;
  direction: string;
  filters: readonly string[];
  qualityGate: string;
}

export const v13Scenario = {
  publicDisclosure:
    "PUBLIC SHOWCASE · 全部资料为合成数据，真实 ATS 搜索不可用。",
  aiDisclosure:
    "公开版使用经过审查的预生成 AI 输出，不接收 API Key，也不会调用真实模型。",
  originNote:
    "原版曾在获授权的企业环境中通过本机浏览器扩展连接谷露；当前公开版无法且不会启动该系统的实际搜索。",
  job: {
    ...demoScenario.role,
    id: "synthetic-saas-lead",
    status: "approved",
    sourceSummary:
      "公司计划验证东南亚企业市场，需要一位既能亲自完成复杂销售、又能建立区域团队和可复制 GTM 方法的负责人。",
  },
  analysis: {
    headline: "从早期市场验证，走向可复制的区域增长机制",
    businessOutcome:
      "首要任务不是短期堆积线索，而是在两个以上市场建立企业客户销售方法、团队节奏和收入责任。",
    mustHave: [...demoScenario.understanding.mustHave],
    preferred: [...demoScenario.understanding.preferred],
    unknowns: [...demoScenario.understanding.unknowns],
    risks: [
      "只做过单一国家市场，可能缺少跨市场复制能力",
      "只有渠道资源但缺少企业直销闭环，需谨慎判断",
      "职位名称相近不代表承担过团队与收入责任",
    ],
  },
  jobChange: {
    feedback:
      "首阶段聚焦新加坡和马来西亚；候选人必须能亲自完成前十个标杆客户，并在六个月内搭建五人团队。",
    summary:
      "市场范围和早期亲自下场要求被收紧，团队规模从长期目标改为六个月内的阶段目标。",
    affectedSections: ["硬条件", "目标职位", "正面证据", "待确认问题"],
  },
  rulesV1: {
    version: 1,
    status: "approved",
    sections: [
      {
        id: "hard",
        title: "硬条件",
        description: "缺失时进入待验证，不由 AI 猜测补齐。",
        items: [
          "5 年以上企业 SaaS 复杂销售经验",
          "东南亚至少两个市场的实际开拓经历",
          "承担过团队管理和明确收入目标",
        ],
      },
      {
        id: "soft",
        title: "加分项",
        description: "用于排序，不替代硬条件。",
        items: ["数据或协同产品经验", "渠道生态建设", "0→1 区域业务经历"],
      },
      {
        id: "companies",
        title: "目标公司",
        description: "使用合成公司类型，不包含真实客户名单。",
        items: ["区域型企业软件公司", "全球 SaaS 的东南亚团队", "数据与协同工具厂商"],
      },
      {
        id: "roles",
        title: "目标职位",
        description: "职位名称只是召回入口。",
        items: ["Regional Sales Director", "SEA Sales Lead", "Country Manager"],
      },
      {
        id: "positive",
        title: "正面证据",
        description: "结论必须能回指到履历事实。",
        items: ["多市场落地", "团队规模与汇报关系", "收入目标", "复杂项目成交"],
      },
      {
        id: "negative",
        title: "明确反证",
        description: "只有批准规则命中时才允许明确排除。",
        items: ["仅消费品销售", "无企业客户证据", "无区域落地经历"],
      },
    ],
  } satisfies V13RulePack,
  rulesV2: {
    version: 2,
    status: "approved",
    sections: [
      {
        id: "hard",
        title: "硬条件",
        description: "已纳入最新客户反馈。",
        items: [
          "5 年以上企业 SaaS 复杂销售经验",
          "新加坡和马来西亚均有落地证据",
          "能亲自完成早期标杆客户并搭建五人团队",
        ],
      },
      {
        id: "soft",
        title: "加分项",
        description: "用于排序，不替代硬条件。",
        items: ["数据或协同产品经验", "渠道生态建设", "0→1 区域业务经历"],
      },
      {
        id: "companies",
        title: "目标公司",
        description: "使用合成公司类型，不包含真实客户名单。",
        items: ["区域型企业软件公司", "全球 SaaS 的东南亚团队", "数据与协同工具厂商"],
      },
      {
        id: "roles",
        title: "目标职位",
        description: "补充能够亲自开拓市场的相邻职位。",
        items: ["Regional Sales Director", "SEA Sales Lead", "Founding Sales Lead"],
      },
      {
        id: "positive",
        title: "正面证据",
        description: "新增阶段目标和亲自成交证据。",
        items: ["新马市场落地", "前十个标杆客户", "六个月扩编", "收入目标"],
      },
      {
        id: "negative",
        title: "明确反证",
        description: "保持原批准边界。",
        items: ["仅消费品销售", "只有渠道关系无企业成交", "无东南亚落地经历"],
      },
    ],
  } satisfies V13RulePack,
  campaign: {
    headline: "四条原子搜索方向，先校准再扩大",
    rationale:
      "策略把职位、区域、产品形态与成长阶段拆开验证，避免一次叠加过多筛选条件导致零结果。",
    calibrationLimit: 5,
    pools: [
      "核心池：企业 SaaS + 新加坡/马来西亚 + 区域负责人",
      "相邻池：国家经理或创始销售，具备跨市场升级潜力",
      "验证池：区域和行业吻合，但团队或收入证据缺失",
    ],
    tags: ["Enterprise SaaS", "Singapore", "Malaysia", "Regional Sales", "GTM"],
    steps: [
      {
        id: "role-core",
        label: "职位核心召回",
        direction: "从宽职位核心开始，验证可用人才池规模。",
        filters: ["Regional Sales", "Sales Lead"],
        qualityGate: "结果不为空且不超过 100 人",
      },
      {
        id: "market",
        label: "区域证据",
        direction: "分别验证新加坡与马来西亚，不把城市一次全部叠加。",
        filters: ["Singapore", "Malaysia"],
        qualityGate: "筛选值已真正生效",
      },
      {
        id: "product",
        label: "产品与客户",
        direction: "补充企业软件语义，排除只有消费品背景的样本。",
        filters: ["Enterprise SaaS", "B2B Software"],
        qualityGate: "首批候选具备企业客户证据",
      },
      {
        id: "calibration",
        label: "首批校准与换向",
        direction: "最多读取 5 份合成样本；低匹配时更换方向，不继续堆条件。",
        filters: ["最多 5 人", "去重", "低匹配换向"],
        qualityGate: "人工确认后才允许进入正式任务",
      },
    ] satisfies readonly V13CampaignStep[],
  },
  mechanism: [
    {
      title: "一次性配对",
      detail: "本机服务生成短时配对码，长期令牌只保存在浏览器本机。",
      control: "公开版不生成令牌，也不请求浏览器权限。",
    },
    {
      title: "后台心跳",
      detail: "Manifest V3 background service worker 定期确认服务、登录和页面状态。",
      control: "登录失效、验证码或页面变化会暂停，而不是绕过。",
    },
    {
      title: "语义操作",
      detail: "扩展只接受填写筛选、查询、翻页、打开详情等固定命令。",
      control: "禁止联系、下载、收藏、批量勾选或修改人才资料。",
    },
    {
      title: "白名单读取",
      detail: "只读取职位、公司和经历等评估所需字段。",
      control: "联系方式、地址、照片、备注和附件在离开页面前即被过滤。",
    },
    {
      title: "断点恢复",
      detail: "任务保存步骤、页码和候选游标，浏览器休眠后可以有界恢复。",
      control: "连续失败会停止并等待人工处理。",
    },
  ],
  settings: {
    originalAi: "原版能力 · 配置 DeepSeek API 后生成岗位分析与搜索策略",
    publicAi: "公开模式 · 仅播放预生成结果，不接收或保存 API Key",
    connector: "浏览器连接 · 公开版未连接第三方 ATS",
    persistence: "数据状态 · 仅保存在当前页面内存，刷新即重置",
  },
  candidates: demoScenario.candidates as readonly DemoCandidate[],
} as const;

export type V13Scenario = typeof v13Scenario;
