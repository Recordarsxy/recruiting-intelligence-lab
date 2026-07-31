import { v13Scenario } from "../data/v13-scenario";

const sourceUrl =
  "https://github.com/Recordarsxy/recruiting-intelligence-lab";

const decisions = [
  {
    number: "01",
    title: "先把判断标准说清楚",
    body: "把“合适”拆成硬性条件、加分项和待确认信息，避免模型用流畅语言掩盖证据不足。",
  },
  {
    number: "02",
    title: "让每个结论都能回看",
    body: "候选人评分不只给总分，而是同时展示依据、来源和缺口，让招聘者保留最终判断权。",
  },
  {
    number: "03",
    title: "公开演示与真实业务隔离",
    body: "使用完全合成的数据与预生成结果，既保证体验稳定，也不把公司系统和候选人信息带出边界。",
  },
];

const workflow = [
  "岗位理解",
  "约束提取",
  "搜索策略",
  "人才分组",
  "证据评估",
];

const implementationFlow = [
  "岗位需求",
  "AI 岗位分析",
  "人工批准规则",
  "AI 制定策略",
  "本机服务保存状态",
  "浏览器扩展执行只读操作",
  "脱敏与证据评分",
  "人工复核",
];

const versions = [
  {
    version: "V1.0",
    title: "把筛选过程做成工作台",
    body: "串联 JD、规则、模拟筛选、人工复核与导出，先验证完整业务闭环。",
  },
  {
    version: "V1.1",
    title: "加入可控的浏览器执行",
    body: "增加 Manifest V3 只读扩展、一次性配对、dry-run、5 人试跑和失败暂停。",
  },
  {
    version: "V1.2",
    title: "让任务可追踪、可恢复",
    body: "记录岗位变化、规则与搜索方案版本、任务历史、轮次进度和断点。",
  },
  {
    version: "V1.3",
    title: "形成自适应搜索战役",
    body: "加入标签词典、首批校准、换向、分维评分和高匹配／待验证分组。",
  },
  {
    version: "Public Showcase",
    title: "脱离原环境公开展示",
    body: "以合成数据和预生成输出重建体验，保留方法、决策点与安全边界。",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header shell">
        <a className="brand" href="#top" aria-label="Recruiting Intelligence Lab 首页">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>
            Recruiting Intelligence Lab
            <small>by Shawn Xu</small>
          </span>
        </a>
        <nav aria-label="主导航">
          <a href="#case">案例拆解</a>
          <a href="/demo">交互演示</a>
          <a href="/v13">V1.3 原型</a>
          <a href={sourceUrl} target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span>CASE 01</span> 招聘工作流原型</p>
          <h1 aria-label="把猎头寻访方法，变成一套可运行的 AI 工作流。"><span className="hero-title-line">把猎头寻访方法，</span><span className="hero-title-line">变成一套可运行的 <em>AI 工作流。</em></span></h1>
          <p className="hero-lede">
            一个面向 HR 与猎头场景的 Vibe Coding 作品：从 JD 理解、搜索策略，到候选人证据评估，把原本散落在人脑里的判断过程变成可检查的交互流程。
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="/demo">
              开始 3 分钟体验 <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href={sourceUrl} target="_blank" rel="noreferrer">
              查看公开源码 <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href="/v13">
              查看 V1.3 原型 <span aria-hidden="true">→</span>
            </a>
          </div>
          <ul className="trust-list" aria-label="演示特性">
            <li>免登录</li>
            <li>全合成数据</li>
            <li>不保存访问记录</li>
          </ul>
        </div>

        <aside className="workflow-card" aria-label="工作流概览">
          <div className="workflow-card-head">
            <span>WORKFLOW MAP</span>
            <span className="live-dot">PUBLIC DEMO</span>
          </div>
          <div className="workflow-role">
            <span className="role-index">虚构岗位</span>
            <div>
              <strong>海外 SaaS 销售负责人</strong>
              <small>从模糊需求到可追溯判断</small>
            </div>
          </div>
          <ol className="workflow-list">
            {workflow.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
                <i aria-hidden="true">{index === workflow.length - 1 ? "●" : "↓"}</i>
              </li>
            ))}
          </ol>
          <p className="workflow-note">所有输出均为预生成结果，不调用真实 AI 或外部招聘系统。</p>
        </aside>
      </section>

      <div className="case-strip">
        <div className="shell case-strip-grid">
          <div><span>场景</span><strong>招聘寻访</strong></div>
          <div><span>角色</span><strong>产品设计 · Vibe Coding</strong></div>
          <div><span>交付</span><strong>公开可交互 Demo</strong></div>
          <div><span>署名</span><strong>Shawn Xu</strong></div>
        </div>
      </div>

      <section className="case-section shell" id="case">
        <div className="section-label">01 / 问题背景</div>
        <div className="problem-grid">
          <div>
            <p className="kicker">WHY THIS EXISTS</p>
            <h2>最初，我想解决的是筛选效率。</h2>
          </div>
          <div className="problem-copy">
            <p>
              在实习业务中，我观察到 JD 解读、搜索组合、候选人查阅和人工复核之间存在大量重复劳动。这个项目最初的目标，是把这些步骤组织成一条更高效、也更容易复核的流程。
            </p>
            <blockquote>
              <span aria-hidden="true">“</span>
              如果能把经验写成流程，AI 才不只是生成文字，而是在执行一套可验收的方法。
            </blockquote>
          </div>
        </div>
      </section>

      <section className="decisions-section">
        <div className="shell">
          <div className="section-heading-row">
            <div>
              <div className="section-label">02 / 关键设计判断</div>
              <h2>我没有从“加一个 AI 按钮”开始。</h2>
            </div>
            <p>先定义边界、证据与人工复核点，再决定界面和代码如何承载它们。</p>
          </div>
          <div className="decision-grid">
            {decisions.map((decision) => (
              <article className="decision-card" key={decision.number}>
                <span>{decision.number}</span>
                <h3>{decision.title}</h3>
                <p>{decision.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ownership-section shell">
        <div className="section-label">03 / 人与 AI 的分工</div>
        <div className="ownership-intro">
          <h2>Vibe Coding 不是把任务交给 AI，<br />而是把判断变成可验证的系统。</h2>
          <p>这个作品重点证明我如何定义问题、约束输出并验收结果，而不是把代码生成本身当作成果。</p>
        </div>
        <div className="ownership-grid">
          <article className="ownership-card ownership-human">
            <p className="ownership-tag"><span>SX</span> SHAWN XU · OWNER</p>
            <h3>我负责什么</h3>
            <ul>
              <li><span>01</span> 从招聘工作中识别重复性问题</li>
              <li><span>02</span> 拆解流程、数据结构与安全边界</li>
              <li><span>03</span> 设定评分证据和人工复核规则</li>
              <li><span>04</span> 调试、测试并完成最终验收</li>
            </ul>
          </article>
          <article className="ownership-card ownership-ai">
            <p className="ownership-tag"><span>AI</span> COLLABORATION</p>
            <h3>AI 协助什么</h3>
            <ul>
              <li><span>01</span> 根据约束生成实现草案</li>
              <li><span>02</span> 补充界面文案和边缘情形</li>
              <li><span>03</span> 加速代码迭代与测试编写</li>
              <li><span>04</span> 在反馈后协助局部重构</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="implementation-section">
        <div className="shell">
          <div className="section-heading-row">
            <div>
              <div className="section-label">04 / 原版如何运行</div>
              <h2>从岗位需求，到浏览器里的只读执行。</h2>
            </div>
            <p>公开版切断了真实连接，但保留整套系统的职责划分、人工安全门和失败暂停机制。</p>
          </div>
          <ol className="implementation-flow" aria-label="原版实现流程">
            {implementationFlow.map((item, index) => (
              <li key={item}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong></li>
            ))}
          </ol>
          <p className="implementation-sentence">{implementationFlow.join(" → ")}</p>
          <details className="technical-details">
            <summary>展开查看具体功能如何实现</summary>
            <div className="technical-grid">
              <article><span>WORKBENCH</span><h3>React / Vite 工作台</h3><p>组织岗位、规则、任务与候选结果，让每次人工批准都有明确入口。</p></article>
              <article><span>LOCAL STATE</span><h3>Express + SQLite</h3><p>本机服务保存规则版本、任务历史和断点；刷新界面不等于丢失运行进度。</p></article>
              <article><span>AI LAYER</span><h3>DeepSeek 分析与策略</h3><p>配置后生成岗位理解和搜索策略；输出仍需经过结构校验与人工批准。</p></article>
              <article><span>EXTENSION</span><h3>Edge / Chrome Manifest V3</h3><p>background service worker 通过一次性配对和心跳接收本机任务，只执行白名单内的语义操作。</p></article>
              <article><span>CONTROLS</span><h3>预检、试跑与暂停</h3><p>先 dry-run，再限制首批最多 5 人；遇到登录失效、验证码或页面变化立即暂停。</p></article>
              <article><span>PRIVACY</span><h3>字段过滤与人工复核</h3><p>只读取批准字段，进入本机服务前完成脱敏；证据不足的结论不自动淘汰候选人。</p></article>
            </div>
          </details>
          <p className="origin-note">{v13Scenario.originNote}</p>
        </div>
      </section>

      <section className="proof-section">
        <div className="shell">
          <div className="section-label light">05 / 可验证交付</div>
          <h2>不虚构效率数字，<br />只展示可以被检查的事实。</h2>
          <div className="proof-grid">
            <div><strong>6</strong><span>个连续步骤</span><p>从阅读 JD 到查看证据缺口</p></div>
            <div><strong>4</strong><span>份合成人才档案</span><p>覆盖高匹配与待验证两类结果</p></div>
            <div><strong>0</strong><span>项真实业务依赖</span><p>无数据库、API Key 或外部平台</p></div>
          </div>
        </div>
      </section>

      <section className="boundary-section shell">
        <div className="boundary-card">
          <div className="boundary-symbol" aria-hidden="true">◎</div>
          <div>
            <div className="section-label">06 / 安全边界</div>
            <h2>能公开体验，也值得放心打开。</h2>
          </div>
          <ul>
            <li>不使用真实公司或候选人资料</li>
            <li>不上传文件，不接受自由文本</li>
            <li>不连接招聘平台或真实 AI</li>
            <li>不收集访客数据，不保存状态</li>
          </ul>
        </div>
      </section>

      <section className="iteration-section shell">
        <div className="section-heading-row">
          <div>
            <div className="section-label">07 / 版本迭代</div>
            <h2>每一版，都在减少一个业务风险。</h2>
          </div>
          <p>保留方法，移除真实数据、内部系统和本机依赖，让项目可以被独立理解和验证。</p>
        </div>
        <ol className="timeline">
          {versions.map((item) => (
            <li className={item.version === "Public Showcase" ? "current" : ""} key={item.version}>
              <span>{item.version}</span><strong>{item.title}</strong><p>{item.body}</p>
              {item.version === "V1.3" && <a href="/v13">查看 V1.3 原型 →</a>}
            </li>
          ))}
        </ol>
      </section>

      <section className="closing-section">
        <div className="shell closing-grid">
          <div>
            <p className="eyebrow"><span>TRY THE CASE</span> 约 3 分钟</p>
            <h2>现在，亲自走一遍这套工作流。</h2>
          </div>
          <div className="closing-actions">
            <a className="button button-light" href="/demo">开始体验 <span aria-hidden="true">→</span></a>
            <a className="button button-outline-light" href="/v13">查看 V1.3 原型 <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <footer className="site-footer shell">
        <div>
          <strong>Recruiting Intelligence Lab</strong>
          <span>Shawn Xu · 2026</span>
        </div>
        <p>公开作品集 Demo · 完全合成数据 · 本网站不收集访客数据</p>
      </footer>
    </main>
  );
}
