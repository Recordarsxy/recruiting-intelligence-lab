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
            <h2>招聘效率的问题，<br />常常不是“没有工具”。</h2>
          </div>
          <div className="problem-copy">
            <p>
              JD 解读、关键词组合、候选人判断之间存在大量重复工作。更难的是，关键标准往往只存在招聘者的经验里，换一个岗位就要重新组织。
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

      <section className="proof-section">
        <div className="shell">
          <div className="section-label light">04 / 可验证交付</div>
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
            <div className="section-label">05 / 安全边界</div>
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
            <div className="section-label">06 / 版本迭代</div>
            <h2>从业务原型，到独立作品。</h2>
          </div>
          <p>保留方法，移除真实数据、内部系统和本机依赖，让项目可以被独立理解和验证。</p>
        </div>
        <ol className="timeline">
          <li><span>V0.1</span><strong>识别业务问题</strong><p>在真实招聘工作观察中梳理重复步骤与判断节点。</p></li>
          <li><span>V0.8</span><strong>拆除外部依赖</strong><p>将数据和结果改写为完全合成、可公开的固定案例。</p></li>
          <li className="current"><span>V1.0</span><strong>形成作品集 Demo</strong><p>加入案例说明、交互路径、测试与隐私边界。</p></li>
        </ol>
      </section>

      <section className="closing-section">
        <div className="shell closing-grid">
          <div>
            <p className="eyebrow"><span>TRY THE CASE</span> 约 3 分钟</p>
            <h2>现在，亲自走一遍这套工作流。</h2>
          </div>
          <a className="button button-light" href="/demo">开始体验 <span aria-hidden="true">→</span></a>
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
