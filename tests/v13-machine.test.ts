import { describe, expect, it } from "vitest";
import { v13Scenario } from "../data/v13-scenario";
import {
  initialV13State,
  reduceV13,
  resetV13,
  v13ActionIds,
} from "../lib/v13-machine";

describe("V1.3 public showcase state machine", () => {
  it("follows the approved analysis, versioning, strategy and snapshot sequence", () => {
    let state = initialV13State();

    expect(state).toMatchObject({ view: "jobs", phase: "jobReady", ruleVersion: 0 });

    state = reduceV13(state, { type: "revealJobAnalysis" });
    expect(state).toMatchObject({ phase: "analysisReady" });

    state = reduceV13(state, { type: "openRules" });
    expect(state).toMatchObject({ view: "rules", phase: "rulesV1", ruleVersion: 1 });

    state = reduceV13(state, { type: "analyzeJobChange" });
    expect(state).toMatchObject({ phase: "rulesV2", ruleVersion: 2 });

    state = reduceV13(state, { type: "generateStrategy" });
    expect(state).toMatchObject({ view: "run", phase: "strategyReady" });

    state = reduceV13(state, { type: "approveStrategy" });
    expect(state.phase).toBe("strategyApproved");

    state = reduceV13(state, { type: "showResultsSnapshot" });
    expect(state).toMatchObject({ view: "results", phase: "resultsSnapshot" });
  });

  it("does not expose an action that can run a real ATS search", () => {
    expect(v13ActionIds).not.toContain("runActualSearch");
    expect(v13ActionIds).not.toContain("startAtsSearch");
  });

  it("blocks out-of-order strategy approval and resets all in-memory state", () => {
    const initial = initialV13State();
    expect(reduceV13(initial, { type: "approveStrategy" })).toEqual(initial);

    const progressed = reduceV13(
      reduceV13(initial, { type: "revealJobAnalysis" }),
      { type: "openRules" },
    );
    expect(resetV13()).toEqual(initial);
    expect(progressed).not.toEqual(initial);
  });

  it.each([
    ["revealJobAnalysis", "jobReady"],
    ["openRules", "analysisReady"],
    ["analyzeJobChange", "rulesV1"],
    ["generateStrategy", "rulesV2"],
    ["approveStrategy", "strategyReady"],
    ["showResultsSnapshot", "strategyApproved"],
  ] as const)("allows %s only from %s", (actionType, allowedPhase) => {
    const phases = [
      "jobReady",
      "analysisReady",
      "rulesV1",
      "rulesV2",
      "strategyReady",
      "strategyApproved",
      "resultsSnapshot",
    ] as const;

    for (const phase of phases) {
      const state = { ...initialV13State(), phase };
      const next = reduceV13(state, { type: actionType });

      if (phase === allowedPhase) {
        expect(next).not.toEqual(state);
      } else {
        expect(next).toEqual(state);
      }
    }
  });

  it("uses the same synthetic role and candidate evidence as the public demo", () => {
    expect(v13Scenario.job.title).toBe("海外 SaaS 销售负责人");
    expect(v13Scenario.candidates).toHaveLength(4);
    expect(v13Scenario.candidates.every((candidate) => candidate.gaps.length > 0)).toBe(true);
    expect(v13Scenario.aiDisclosure).toMatch(/预生成/);
    expect(v13Scenario.rulesV1.sections).toHaveLength(6);
    expect(v13Scenario.rulesV2.version).toBe(2);
    expect(v13Scenario.campaign.calibrationLimit).toBe(5);
    expect(v13Scenario.campaign.steps.length).toBeGreaterThanOrEqual(4);
    expect(v13Scenario.mechanism.map((step) => step.title)).toEqual(
      expect.arrayContaining(["一次性配对", "后台心跳", "白名单读取", "断点恢复"]),
    );
  });
});
