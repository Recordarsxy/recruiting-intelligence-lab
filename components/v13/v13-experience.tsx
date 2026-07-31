"use client";

import Link from "next/link";
import {
  useEffect,
  useReducer,
  useRef,
  type Dispatch,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { v13Scenario, type V13RulePack } from "../../data/v13-scenario";
import { groupCandidates } from "../../lib/demo-machine";
import {
  initialV13State,
  reduceV13,
  type V13Action,
  type V13Phase,
  type V13State,
  type V13View,
} from "../../lib/v13-machine";

const viewLabels: Record<V13View, string> = {
  jobs: "岗位管理",
  rules: "规则审核",
  run: "运行中心",
  results: "候选结果",
  settings: "连接与设置",
};

const viewIcons: Record<V13View, string> = {
  jobs: "01",
  rules: "02",
  run: "03",
  results: "04",
  settings: "05",
};

const phaseOrder: readonly V13Phase[] = [
  "jobReady",
  "analysisReady",
  "rulesV1",
  "rulesV2",
  "strategyReady",
  "strategyApproved",
  "resultsSnapshot",
];

const phaseAnnouncements: Record<V13Phase, string> = {
  jobReady: "岗位工作台已就绪",
  analysisReady: "岗位分析已生成",
  rulesV1: "规则 v1 已批准",
  rulesV2: "岗位变化已分析，规则 v2 已形成",
  strategyReady: "自适应搜索策略已生成，等待人工确认",
  strategyApproved: "策略已确认，真实执行保持禁用",
  resultsSnapshot: "合成候选结果快照已打开",
};

function reached(state: V13State, target: V13Phase) {
  return phaseOrder.indexOf(state.phase) >= phaseOrder.indexOf(target);
}

function StatusTag({ children, tone = "blue" }: { children: React.ReactNode; tone?: "blue" | "green" | "orange" | "muted" }) {
  return <span className={`v13-status v13-status-${tone}`}>{children}</span>;
}

function JobsView({ state, dispatch }: { state: V13State; dispatch: Dispatch<V13Action> }) {
  const analysisVisible = reached(state, "analysisReady");

  return (
    <section className="v13-view" aria-labelledby="v13-jobs-title">
      <div className="v13-view-heading">
        <div>
          <p className="v13-eyebrow">STEP 01 · JOB INTELLIGENCE</p>
          <h1 id="v13-jobs-title">岗位工作台</h1>
          <p>展示原版配置 AI 后，如何把一段需求转换为可审核的岗位理解。</p>
        </div>
        <StatusTag tone="green">合成岗位 · 已批准</StatusTag>
      </div>

      <div className="v13-two-column">
        <article className="v13-panel v13-job-card">
          <div className="v13-panel-heading">
            <span className="v13-step-badge">JD</span>
            <div>
              <small>{v13Scenario.job.company}</small>
              <h2>{v13Scenario.job.title}</h2>
            </div>
          </div>
          <p className="v13-job-summary">{v13Scenario.job.sourceSummary}</p>
          <dl className="v13-definition-grid">
            <div><dt>地点</dt><dd>{v13Scenario.job.location}</dd></div>
            <div><dt>岗位使命</dt><dd>{v13Scenario.job.mission}</dd></div>
          </dl>
          <div className="v13-callout">
            <strong>公开版输入边界</strong>
            <p>原版支持粘贴 JD 与上传文档；这里固定使用合成案例，不接受访客输入。</p>
          </div>
          {!analysisVisible && (
            <button className="v13-primary v13-wide" type="button" onClick={() => dispatch({ type: "revealJobAnalysis" })}>
              生成岗位分析 <span aria-hidden="true">→</span>
            </button>
          )}
        </article>

        <article className={`v13-panel v13-analysis-panel ${analysisVisible ? "is-visible" : "is-locked"}`}>
          <div className="v13-panel-heading">
            <span className="v13-step-badge v13-step-dark">AI</span>
            <div>
              <small>PREGENERATED OUTPUT</small>
              <h2>AI 岗位分析</h2>
            </div>
            <StatusTag tone="orange">预生成</StatusTag>
          </div>
          {analysisVisible ? (
            <>
              <blockquote>{v13Scenario.analysis.headline}</blockquote>
              <p className="v13-analysis-outcome">{v13Scenario.analysis.businessOutcome}</p>
              <div className="v13-analysis-grid">
                <div><h3>必须具备</h3><ul>{v13Scenario.analysis.mustHave.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <div><h3>优先考虑</h3><ul>{v13Scenario.analysis.preferred.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <div><h3>待确认</h3><ul>{v13Scenario.analysis.unknowns.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <div><h3>错配风险</h3><ul>{v13Scenario.analysis.risks.map((item) => <li key={item}>{item}</li>)}</ul></div>
              </div>
              {state.phase === "analysisReady" && (
                <button className="v13-accent v13-wide" type="button" onClick={() => dispatch({ type: "openRules" })}>
                  进入规则审核 <span aria-hidden="true">→</span>
                </button>
              )}
            </>
          ) : (
            <div className="v13-locked-state">
              <span aria-hidden="true">◎</span>
              <strong>等待生成岗位分析</strong>
              <p>点击左侧按钮后展示原版配置 API 时的完整输出。</p>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}

function RulesView({ state, dispatch }: { state: V13State; dispatch: Dispatch<V13Action> }) {
  const rulesVisible = reached(state, "rulesV1");
  const pack: V13RulePack = state.ruleVersion === 2 ? v13Scenario.rulesV2 : v13Scenario.rulesV1;

  if (!rulesVisible) {
    return (
      <LockedView
        title="规则审核尚未生成"
        body="先在岗位管理完成预生成岗位分析，再进入规则审核。"
        action="返回岗位管理"
        onAction={() => dispatch({ type: "selectView", view: "jobs" })}
      />
    );
  }

  return (
    <section className="v13-view" aria-labelledby="v13-rules-title">
      <div className="v13-view-heading">
        <div>
          <p className="v13-eyebrow">STEP 02 · HUMAN GATE</p>
          <h1 id="v13-rules-title">规则版本 v{pack.version}</h1>
          <p>把 AI 生成内容变成可编辑、可版本化、必须经人工批准的判断边界。</p>
        </div>
        <StatusTag tone="green">已批准</StatusTag>
      </div>

      <div className="v13-rule-grid">
        {pack.sections.map((section) => (
          <article className="v13-rule-card" key={section.id}>
            <div className="v13-rule-card-head"><span>{section.id.toUpperCase()}</span><h2>{section.title}</h2></div>
            <p>{section.description}</p>
            <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>

      <article className={`v13-panel v13-change-panel ${state.ruleVersion === 2 ? "is-applied" : ""}`}>
        <div className="v13-panel-heading">
          <span className="v13-step-badge">Δ</span>
          <div><small>VERSIONED FEEDBACK</small><h2>岗位变化</h2></div>
          <StatusTag tone={state.ruleVersion === 2 ? "green" : "muted"}>{state.ruleVersion === 2 ? "已形成 v2" : "等待分析"}</StatusTag>
        </div>
        <div className="v13-feedback-quote"><span>预设客户反馈</span><p>{v13Scenario.jobChange.feedback}</p></div>
        {state.ruleVersion === 2 ? (
          <div className="v13-change-result">
            <strong>预生成影响摘要</strong>
            <p>{v13Scenario.jobChange.summary}</p>
            <div className="v13-chip-row">{v13Scenario.jobChange.affectedSections.map((item) => <span key={item}>{item}</span>)}</div>
            <button className="v13-primary" type="button" onClick={() => dispatch({ type: "generateStrategy" })}>
              制定自适应搜索策略 <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : (
          <button className="v13-primary" type="button" onClick={() => dispatch({ type: "analyzeJobChange" })}>
            分析岗位变化 <span aria-hidden="true">→</span>
          </button>
        )}
      </article>
    </section>
  );
}

function RunView({ state, dispatch }: { state: V13State; dispatch: Dispatch<V13Action> }) {
  if (!reached(state, "rulesV2")) {
    return (
      <LockedView
        title="运行中心等待规则 v2"
        body="先完成岗位变化分析与人工审核，再生成岗位专属搜索战役。"
        action="前往规则审核"
        onAction={() => dispatch({ type: "selectView", view: "rules" })}
      />
    );
  }

  const strategyVisible = reached(state, "strategyReady");
  const approved = reached(state, "strategyApproved");

  return (
    <section className="v13-view" aria-labelledby="v13-run-title">
      <div className="v13-view-heading">
        <div>
          <p className="v13-eyebrow">STEP 03 · SEARCH INTELLIGENCE</p>
          <h1 id="v13-run-title">自适应搜索战役</h1>
          <p>AI 负责提出方向；本地质量门、首批校准与人工确认决定是否继续。</p>
        </div>
        <StatusTag tone={approved ? "green" : strategyVisible ? "orange" : "muted"}>{approved ? "策略已确认" : strategyVisible ? "等待人工确认" : "尚未生成"}</StatusTag>
      </div>

      {!strategyVisible ? (
        <article className="v13-run-hero v13-panel">
          <span className="v13-run-symbol" aria-hidden="true">↗</span>
          <div><h2>为当前岗位重新制定策略</h2><p>不是复用一组固定关键词，而是根据规则 v2 生成多个可校准的原子搜索方向。</p></div>
          <button className="v13-primary" type="button" onClick={() => dispatch({ type: "generateStrategy" })}>制定自适应搜索策略</button>
        </article>
      ) : (
        <>
          <article className="v13-campaign-summary v13-panel">
            <div><p className="v13-eyebrow">PREGENERATED STRATEGY</p><h2>{v13Scenario.campaign.headline}</h2><p>{v13Scenario.campaign.rationale}</p></div>
            <div className="v13-chip-row">{v13Scenario.campaign.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <ul>{v13Scenario.campaign.pools.map((pool) => <li key={pool}>{pool}</li>)}</ul>
          </article>

          <div className="v13-campaign-grid">
            {v13Scenario.campaign.steps.map((step, index) => (
              <article className="v13-campaign-step" key={step.id}>
                <div className="v13-campaign-index">{String(index + 1).padStart(2, "0")}</div>
                <h2>{step.label}</h2>
                <p>{step.direction}</p>
                <div className="v13-chip-row">{step.filters.map((filter) => <span key={filter}>{filter}</span>)}</div>
                <small>质量门 · {step.qualityGate}</small>
              </article>
            ))}
          </div>

          {!approved ? (
            <div className="v13-action-row">
              <p><strong>人工审核点</strong><span>确认方向、标签与校准上限后，原版才允许进入执行。</span></p>
              <button className="v13-primary" type="button" onClick={() => dispatch({ type: "approveStrategy" })}>人工确认策略</button>
            </div>
          ) : (
            <article className="v13-execution-boundary">
              <div>
                <StatusTag tone="green">准备执行</StatusTag>
                <h2>真实执行在公开版中被有意切断</h2>
                <p>保留原版的安全门与运行解释，但不建立浏览器连接，也不产生任何外部操作。</p>
              </div>
              <button className="v13-disabled-search" type="button" disabled>启动第三方 ATS 实际搜索（公开版不可用）</button>
              <div className="v13-boundary-actions">
                <button className="v13-ghost" type="button" onClick={() => dispatch({ type: "showMechanism" })}>查看原运行机制</button>
                <button className="v13-accent" type="button" onClick={() => dispatch({ type: "showResultsSnapshot" })}>查看合成结果快照</button>
              </div>
            </article>
          )}
        </>
      )}
    </section>
  );
}

function ResultsView({ state, dispatch }: { state: V13State; dispatch: Dispatch<V13Action> }) {
  if (!reached(state, "resultsSnapshot")) {
    return (
      <LockedView
        title="候选结果尚未打开"
        body="公开版不会执行真实搜索；完成策略确认后，可以查看经过审查的合成结果快照。"
        action="返回运行中心"
        onAction={() => dispatch({ type: "selectView", view: "run" })}
      />
    );
  }

  const groups = groupCandidates(v13Scenario.candidates);
  const selected = v13Scenario.candidates.find((candidate) => candidate.id === state.selectedCandidateId) ?? v13Scenario.candidates[0];

  return (
    <section className="v13-view" aria-labelledby="v13-results-title">
      <div className="v13-view-heading">
        <div><p className="v13-eyebrow">STEP 04 · EVIDENCE REVIEW</p><h1 id="v13-results-title">候选结果快照</h1><p>这是预先准备的合成结果，不表示公开版刚刚执行过真实搜索。</p></div>
        <StatusTag tone="orange">合成快照</StatusTag>
      </div>

      <div className="v13-results-layout">
        <div className="v13-result-groups">
          <CandidateGroup title="高匹配" subtitle="证据较完整 · 优先复核" shape="circle" candidates={groups.highMatch} selectedId={selected.id} onSelect={(candidateId) => dispatch({ type: "selectCandidate", candidateId })} />
          <CandidateGroup title="待验证" subtitle="保留潜力 · 先补信息" shape="diamond" candidates={groups.needsVerification} selectedId={selected.id} onSelect={(candidateId) => dispatch({ type: "selectCandidate", candidateId })} />
        </div>

        <article className="v13-evidence-panel">
          <div className="v13-evidence-score"><span>证据评分</span><strong>{selected.score}<small>/100</small></strong></div>
          <div><p className="v13-eyebrow">TRACEABLE REVIEW</p><h2>评分证据与信息缺口</h2><h3>{selected.label}</h3><p>{selected.summary}</p></div>
          <div className="v13-evidence-list">
            {selected.evidence.map((item) => (
              <div key={item.criterion}><span><strong>{item.criterion}</strong><small>{item.source}</small></span><p>{item.finding}</p><b>+{item.points}</b></div>
            ))}
          </div>
          <div className="v13-gap-box"><strong>需要人工补证</strong><ul>{selected.gaps.map((gap) => <li key={gap}>{gap}</li>)}</ul></div>
        </article>
      </div>
    </section>
  );
}

function CandidateGroup({ title, subtitle, shape, candidates, selectedId, onSelect }: { title: string; subtitle: string; shape: "circle" | "diamond"; candidates: ReturnType<typeof groupCandidates>["highMatch"]; selectedId: string; onSelect: (candidateId: string) => void }) {
  return (
    <section className="v13-candidate-group">
      <header><span className={`v13-group-shape ${shape}`} aria-hidden="true" /><div><h2>{title}</h2><p>{subtitle}</p></div><strong>{candidates.length}</strong></header>
      <div>{candidates.map((candidate) => (
        <button className={candidate.id === selectedId ? "v13-candidate-card is-selected" : "v13-candidate-card"} type="button" key={candidate.id} onClick={() => onSelect(candidate.id)} aria-pressed={candidate.id === selectedId}>
          <span><strong>{candidate.label}</strong><small>{candidate.role} · {candidate.company}</small></span><b>{candidate.score}</b><p>{candidate.summary}</p><em>{candidate.location} · {candidate.evidence.length} 条证据 · {candidate.gaps.length} 个缺口</em>
        </button>
      ))}</div>
    </section>
  );
}

function SettingsView() {
  return (
    <section className="v13-view" aria-labelledby="v13-settings-title">
      <div className="v13-view-heading"><div><p className="v13-eyebrow">CAPABILITY BOUNDARY</p><h1 id="v13-settings-title">连接与设置</h1><p>同时说明原版在配置完成后的能力，与当前公开展示实际做了什么。</p></div><StatusTag tone="blue">公开模式</StatusTag></div>
      <div className="v13-settings-grid">
        <article className="v13-panel v13-setting-card"><span className="v13-setting-icon">AI</span><div><small>ORIGINAL CAPABILITY</small><h2>模型能力</h2><p>{v13Scenario.settings.originalAi}</p></div><StatusTag tone="green">原版可配置</StatusTag></article>
        <article className="v13-panel v13-setting-card"><span className="v13-setting-icon">PS</span><div><small>PUBLIC SHOWCASE</small><h2>公开演示输出</h2><p>{v13Scenario.settings.publicAi}</p></div><StatusTag tone="orange">预生成</StatusTag></article>
        <article className="v13-panel v13-setting-card"><span className="v13-setting-icon">EX</span><div><small>BROWSER CONNECTOR</small><h2>扩展连接</h2><p>{v13Scenario.settings.connector}</p></div><StatusTag tone="muted">未连接</StatusTag></article>
        <article className="v13-panel v13-setting-card"><span className="v13-setting-icon">ST</span><div><small>STATE</small><h2>访问状态</h2><p>{v13Scenario.settings.persistence}</p></div><StatusTag tone="blue">不保存</StatusTag></article>
      </div>
      <article className="v13-panel v13-safety-panel"><div><p className="v13-eyebrow">READ-ONLY DESIGN</p><h2>原版的安全门不是附加说明，而是产品流程本身。</h2></div><ul><li>人工批准规则后才能生成执行计划</li><li>真实任务前先 dry-run，再做最多 5 人试跑</li><li>验证码、登录失效或页面变化立即暂停</li><li>AI 单独给出的排除结论自动转人工复核</li></ul></article>
    </section>
  );
}

function LockedView({ title, body, action, onAction }: { title: string; body: string; action: string; onAction: () => void }) {
  return <section className="v13-locked-view"><span aria-hidden="true">◇</span><p className="v13-eyebrow">GUIDED EXPERIENCE</p><h1>{title}</h1><p>{body}</p><button className="v13-primary" type="button" onClick={onAction}>{action}</button></section>;
}

function MechanismDialog({ onClose }: { onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    returnFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeButtonRef.current?.focus();

    return () => {
      returnFocusRef.current?.focus();
    };
  }, []);

  function handleKeyDown(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      closeButtonRef.current?.focus();
    }
  }

  return (
    <div className="v13-dialog-backdrop" role="presentation">
      <section className="v13-dialog" role="dialog" aria-modal="true" aria-labelledby="v13-mechanism-title" onKeyDown={handleKeyDown}>
        <header><div><p className="v13-eyebrow">ORIGINAL LOCAL ARCHITECTURE</p><h2 id="v13-mechanism-title">浏览器扩展原运行机制</h2></div><button ref={closeButtonRef} type="button" onClick={onClose} aria-label="关闭机制说明">×</button></header>
        <p className="v13-dialog-lede">网站页面可以关闭，但本机服务和浏览器必须保持运行。公开版只解释这条链路，不启动扩展或访问外部页面。</p>
        <ol>{v13Scenario.mechanism.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.detail}</p><small>{step.control}</small></div></li>)}</ol>
      </section>
    </div>
  );
}

export function V13Experience() {
  const [state, dispatch] = useReducer(reduceV13, undefined, initialV13State);
  const phaseFocusRef = useRef<HTMLDivElement>(null);
  const focusKey = `${state.view}:${state.phase}`;
  const previousFocusKeyRef = useRef(focusKey);

  useEffect(() => {
    if (previousFocusKeyRef.current !== focusKey) {
      phaseFocusRef.current?.focus();
      previousFocusKeyRef.current = focusKey;
    }
  }, [focusKey]);

  const views: Record<V13View, React.ReactNode> = {
    jobs: <JobsView state={state} dispatch={dispatch} />,
    rules: <RulesView state={state} dispatch={dispatch} />,
    run: <RunView state={state} dispatch={dispatch} />,
    results: <ResultsView state={state} dispatch={dispatch} />,
    settings: <SettingsView />,
  };

  return (
    <main className="v13-page">
      <div className="v13-disclosure">
        <strong>PUBLIC SHOWCASE</strong>
        <span>{v13Scenario.publicDisclosure}</span>
        <span>{v13Scenario.aiDisclosure}</span>
        <Link href="/">返回作品集</Link>
      </div>

      <div className="v13-shell">
        <aside className="v13-sidebar">
          <Link className="v13-brand" href="/v13" aria-label="V1.3 展示版首页">
            <span>R</span><div><strong>Recruiting Screening</strong><small>PUBLIC · v1.3.0</small></div>
          </Link>
          <div className="v13-local-pill"><i />脱敏展示模式</div>
          <nav aria-label="V1.3 产品栏目">
            {(Object.keys(viewLabels) as V13View[]).map((view) => (
              <button aria-label={viewLabels[view]} className={state.view === view ? "v13-nav is-active" : "v13-nav"} type="button" key={view} onClick={() => dispatch({ type: "selectView", view })} aria-current={state.view === view ? "page" : undefined}>
                <span>{viewIcons[view]}</span>{viewLabels[view]}
              </button>
            ))}
          </nav>
          <div className="v13-sidebar-safety"><strong>公开边界</strong><p>合成数据与预生成输出</p><p>不连接真实系统</p><p>最终判断由人工完成</p></div>
        </aside>

        <div className="v13-content">
          <header className="v13-content-header">
            <div><p>V1.3 PRODUCT SHOWCASE</p><strong>{viewLabels[state.view]}</strong></div>
            <div><span>原版能力 · AI + 本机服务 + 浏览器扩展</span><button type="button" onClick={() => dispatch({ type: "reset" })}>重新开始</button></div>
          </header>
          <div
            aria-label={`当前步骤：${phaseAnnouncements[state.phase]}`}
            className="v13-phase-focus"
            ref={phaseFocusRef}
            role="region"
            tabIndex={-1}
          >
            {views[state.view]}
          </div>
        </div>
      </div>

      {state.mechanismOpen && <MechanismDialog onClose={() => dispatch({ type: "closeMechanism" })} />}
    </main>
  );
}
