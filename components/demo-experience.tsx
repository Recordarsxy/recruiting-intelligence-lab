"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { demoScenario, type DemoCandidate, type DemoStepId } from "../data/demo-scenario";
import { advanceDemo, demoStepIds, groupCandidates, initialDemoState, resetDemo } from "../lib/demo-machine";

const stepLabels: Record<DemoStepId, string> = {
  jd: "阅读 JD",
  understanding: "岗位理解",
  strategy: "搜索策略",
  search: "模拟搜索",
  results: "人才分组",
  evidence: "证据评估",
};

const actionLabels: Record<DemoStepId, string> = {
  jd: "生成岗位理解",
  understanding: "审核搜索策略",
  strategy: "运行模拟搜索",
  search: "查看人才分组",
  results: "查看评分证据",
  evidence: "一键重新体验",
};

function StatusMark({ group }: { group: DemoCandidate["group"] }) {
  return <span className={`status-mark ${group}`} aria-hidden="true" />;
}

function JdStep() {
  return (
    <section className="demo-panel" aria-labelledby="step-heading">
      <p className="panel-kicker">STEP 01 · INPUT</p>
      <h2 id="step-heading">阅读 JD</h2>
      <p className="panel-lede">先理解业务任务，再讨论候选人画像。</p>
      <div className="jd-sheet">
        <div className="jd-title-row">
          <div>
            <span>{demoScenario.role.company}</span>
            <h3>{demoScenario.role.title}</h3>
          </div>
          <span className="location-chip">{demoScenario.role.location}</span>
        </div>
        <div className="jd-mission">
          <span>岗位使命</span>
          <p>{demoScenario.role.mission}</p>
        </div>
        <div className="jd-columns">
          <div><h4>主要职责</h4><ul>{demoScenario.role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h4>任职要求</h4><ul>{demoScenario.role.requirements.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}

function UnderstandingStep() {
  const data = demoScenario.understanding;
  return (
    <section className="demo-panel" aria-labelledby="step-heading">
      <p className="panel-kicker">STEP 02 · INTERPRET</p>
      <h2 id="step-heading">生成岗位理解</h2>
      <p className="panel-lede">把 JD 文字转译成业务结果、筛选条件与待确认问题。</p>
      <div className="insight-lead"><span>核心判断</span><strong>{data.businessOutcome}</strong></div>
      <div className="insight-grid">
        <article className="insight-card strong"><span>01</span><h3>必须具备</h3><ul>{data.mustHave.map((item) => <li key={item}>{item}</li>)}</ul></article>
        <article className="insight-card"><span>02</span><h3>优先考虑</h3><ul>{data.preferred.map((item) => <li key={item}>{item}</li>)}</ul></article>
        <article className="insight-card unknown"><span>?</span><h3>待业务确认</h3><ul>{data.unknowns.map((item) => <li key={item}>{item}</li>)}</ul></article>
      </div>
    </section>
  );
}

function StrategyStep() {
  return (
    <section className="demo-panel" aria-labelledby="step-heading">
      <p className="panel-kicker">STEP 03 · PLAN</p>
      <h2 id="step-heading">审核搜索策略</h2>
      <p className="panel-lede">在“开始搜索”之前，先检查候选池分层与偏差控制。</p>
      <div className="strategy-stack">
        {demoScenario.strategy.layers.map((layer, index) => (
          <article key={layer.label}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{layer.label}</h3><p>{layer.logic}</p></div></article>
        ))}
      </div>
      <div className="strategy-bottom">
        <div><h3>搜索语义块</h3><div className="keyword-list">{demoScenario.strategy.keywords.map((keyword) => <span key={keyword}>{keyword}</span>)}</div></div>
        <div><h3>人工审核点</h3><ul className="check-list">{demoScenario.strategy.reviewChecks.map((item) => <li key={item}>{item}</li>)}</ul></div>
      </div>
    </section>
  );
}

function SearchStep() {
  const summary = demoScenario.searchSummary;
  return (
    <section className="demo-panel" aria-labelledby="step-heading">
      <p className="panel-kicker">STEP 04 · SIMULATE</p>
      <h2 id="step-heading">模拟搜索</h2>
      <p className="panel-lede">固定样本依次经过基础条件、证据完整度与优先级检查。</p>
      <div className="search-funnel" aria-label="模拟搜索漏斗">
        <div><span>合成样本</span><strong>{summary.scanned}</strong><i style={{ "--bar": "100%" } as React.CSSProperties} /></div>
        <div><span>通过基础条件</span><strong>{summary.passedBasics}</strong><i style={{ "--bar": "52%" } as React.CSSProperties} /></div>
        <div><span>进入结果页</span><strong>{summary.shortlisted}</strong><i style={{ "--bar": "30%" } as React.CSSProperties} /></div>
      </div>
      <div className="simulation-log" aria-live="polite">
        <p><span>01</span> 已排除仅有消费品销售背景的样本</p>
        <p><span>02</span> 已标记团队规模和收入归属缺失项</p>
        <p><span>03</span> 已按证据充分度完成优先级排序</p>
      </div>
      <p className="quiet-note">{summary.note}</p>
    </section>
  );
}

function CandidateCard({ candidate, onSelect }: { candidate: DemoCandidate; onSelect: () => void }) {
  return (
    <button className="candidate-card" type="button" onClick={onSelect} aria-label={`选择${candidate.label}查看证据`}>
      <div className="candidate-top">
        <StatusMark group={candidate.group} />
        <div><strong>{candidate.label}</strong><span>{candidate.role} · {candidate.company}</span></div>
        <b>{candidate.score}</b>
      </div>
      <p>{candidate.summary}</p>
      <div className="candidate-meta"><span>{candidate.location}</span><span>{candidate.evidence.length} 条证据</span><span>{candidate.gaps.length} 个缺口</span></div>
    </button>
  );
}

function ResultsStep({ onSelect }: { onSelect: (id: string) => void }) {
  const groups = groupCandidates(demoScenario.candidates);
  return (
    <section className="demo-panel" aria-labelledby="step-heading">
      <p className="panel-kicker">STEP 05 · PRIORITIZE</p>
      <h2 id="step-heading">人才分组</h2>
      <p className="panel-lede">高匹配代表证据更充分；待验证代表值得保留，但不能替信息缺口做假设。</p>
      <div className="result-groups">
        <section className="result-group high"><div className="result-heading"><StatusMark group="highMatch" /><div><h3>高匹配</h3><span>证据较完整 · 优先沟通</span></div><b>{groups.highMatch.length}</b></div>{groups.highMatch.map((candidate) => <CandidateCard key={candidate.id} candidate={candidate} onSelect={() => onSelect(candidate.id)} />)}</section>
        <section className="result-group verify"><div className="result-heading"><StatusMark group="needsVerification" /><div><h3>待验证</h3><span>保留潜力 · 先补信息</span></div><b>{groups.needsVerification.length}</b></div>{groups.needsVerification.map((candidate) => <CandidateCard key={candidate.id} candidate={candidate} onSelect={() => onSelect(candidate.id)} />)}</section>
      </div>
    </section>
  );
}

function EvidenceStep({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  const selected = demoScenario.candidates.find((candidate) => candidate.id === selectedId) ?? demoScenario.candidates[0];
  return (
    <section className="demo-panel" aria-labelledby="step-heading">
      <p className="panel-kicker">STEP 06 · EXPLAIN</p>
      <h2 id="step-heading">评分证据与信息缺口</h2>
      <p className="panel-lede">总分只负责排序，真正用于判断的是证据与缺口。</p>
      <div className="candidate-tabs" role="group" aria-label="选择候选人">
        {demoScenario.candidates.map((candidate) => <button key={candidate.id} type="button" className={candidate.id === selected.id ? "active" : ""} aria-pressed={candidate.id === selected.id} onClick={() => onSelect(candidate.id)}>{candidate.label.replace("（合成）", "")}</button>)}
      </div>
      <div className="evidence-layout">
        <div className="score-card">
          <StatusMark group={selected.group} />
          <span>证据评分</span>
          <strong>{selected.score}<small>/100</small></strong>
          <p>{selected.summary}</p>
        </div>
        <div className="evidence-table" role="table" aria-label={`${selected.label}评分证据`}>
          {selected.evidence.map((item) => (
            <div className="evidence-row" role="row" key={item.criterion}>
              <div role="cell"><strong>{item.criterion}</strong><span>{item.source}</span></div>
              <p role="cell">{item.finding}</p>
              <b role="cell">+{item.points}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="gap-box"><span>需要人工补证</span><ul>{selected.gaps.map((gap) => <li key={gap}>{gap}</li>)}</ul></div>
      <p className="decision-note"><strong>演示原则：</strong>此结果用于组织面谈优先级，不替代真实招聘决策。</p>
    </section>
  );
}

export function DemoExperience() {
  const [state, setState] = useState(initialDemoState);
  const [selectedId, setSelectedId] = useState(demoScenario.candidates[0].id);
  const progress = `${((state.stepIndex + 1) / demoStepIds.length) * 100}%`;
  const currentLabel = stepLabels[state.stepId];
  const content = useMemo(() => {
    switch (state.stepId) {
      case "jd": return <JdStep />;
      case "understanding": return <UnderstandingStep />;
      case "strategy": return <StrategyStep />;
      case "search": return <SearchStep />;
      case "results": return <ResultsStep onSelect={setSelectedId} />;
      case "evidence": return <EvidenceStep selectedId={selectedId} onSelect={setSelectedId} />;
    }
  }, [selectedId, state.stepId]);

  function handleAction() {
    if (state.stepId === "evidence") {
      setState(resetDemo());
      setSelectedId(demoScenario.candidates[0].id);
      return;
    }
    setState((current) => advanceDemo(current));
  }

  return (
    <main className="demo-shell">
      <header className="demo-header">
        <Link className="brand brand-compact" href="/" aria-label="返回作品集首页"><span className="brand-mark" aria-hidden="true">R</span><span>Recruiting Intelligence Lab<small>PUBLIC CASE · SHAWN XU</small></span></Link>
        <div className="demo-header-actions"><Link href="/">← 返回案例</Link><button type="button" onClick={() => { setState(resetDemo()); setSelectedId(demoScenario.candidates[0].id); }}>重新开始</button></div>
      </header>
      <div className="disclosure-bar"><span>SIMULATED AI</span><p>{demoScenario.disclosure}</p></div>
      <div className="demo-workspace">
        <aside className="progress-rail" aria-label="体验进度">
          <div className="progress-top"><span>体验进度</span><strong>{state.stepIndex + 1} / {demoStepIds.length}</strong></div>
          <div className="progress-track"><i style={{ "--progress": progress } as React.CSSProperties} /></div>
          <ol>{demoStepIds.map((step, index) => <li key={step} className={index === state.stepIndex ? "current" : index < state.stepIndex ? "done" : ""}><span>{index < state.stepIndex ? "✓" : String(index + 1).padStart(2, "0")}</span><div><strong>{stepLabels[step]}</strong><small>{index === state.stepIndex ? "当前步骤" : index < state.stepIndex ? "已完成" : "待体验"}</small></div></li>)}</ol>
          <div className="rail-note"><span>约 3 分钟</span><p>刷新页面后将从第一步重新开始。</p></div>
        </aside>
        <div className="demo-main">
          <div className="mobile-progress"><span>步骤 {state.stepIndex + 1} / {demoStepIds.length}</span><strong>{currentLabel}</strong><i><b style={{ width: progress }} /></i></div>
          {content}
          <div className="demo-action-bar">
            <p><span>下一步</span>{state.stepId === "evidence" ? "继续探索完整产品原型" : stepLabels[demoStepIds[Math.min(state.stepIndex + 1, demoStepIds.length - 1)]]}</p>
            {state.stepId === "evidence" ? (
              <div className="demo-finish-actions">
                <Link className="button button-primary" href="/v13">继续查看 V1.3 完整原型 <span aria-hidden="true">→</span></Link>
                <button className="button button-secondary" type="button" onClick={handleAction}>一键重新体验</button>
              </div>
            ) : (
              <button className="button button-primary" type="button" onClick={handleAction}>{actionLabels[state.stepId]} <span aria-hidden="true">→</span></button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
