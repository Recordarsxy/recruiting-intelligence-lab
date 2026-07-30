import { describe, expect, it } from "vitest";
import { demoScenario } from "../data/demo-scenario";
import {
  advanceDemo,
  demoStepIds,
  getCandidateEvidence,
  groupCandidates,
  initialDemoState,
  resetDemo,
} from "../lib/demo-machine";

describe("demo state machine", () => {
  it("follows the approved six-step sequence and stops at evidence", () => {
    expect(demoStepIds).toEqual([
      "jd",
      "understanding",
      "strategy",
      "search",
      "results",
      "evidence",
    ]);

    let state = initialDemoState();
    expect(state.stepId).toBe("jd");

    for (const expectedStep of demoStepIds.slice(1)) {
      state = advanceDemo(state);
      expect(state.stepId).toBe(expectedStep);
    }

    expect(advanceDemo(state)).toEqual(state);
  });

  it("returns to the first step when the visitor restarts", () => {
    const progressed = advanceDemo(advanceDemo(initialDemoState()));
    expect(progressed).not.toEqual(initialDemoState());
    expect(resetDemo()).toEqual(initialDemoState());
  });
});

describe("synthetic candidate assessment", () => {
  it("groups candidates into high match and needs verification", () => {
    const groups = groupCandidates(demoScenario.candidates);

    expect(groups.highMatch).toHaveLength(2);
    expect(groups.needsVerification).toHaveLength(2);
    expect(groups.highMatch.every((candidate) => candidate.score >= 80)).toBe(true);
    expect(
      groups.needsVerification.every((candidate) => candidate.gaps.length > 0),
    ).toBe(true);
  });

  it("returns traceable evidence and explicit information gaps", () => {
    const assessment = getCandidateEvidence(demoScenario.candidates[0]);

    expect(assessment.evidence.length).toBeGreaterThanOrEqual(3);
    expect(assessment.evidence[0]).toMatchObject({
      criterion: expect.any(String),
      source: expect.any(String),
      finding: expect.any(String),
    });
    expect(assessment.gaps.length).toBeGreaterThanOrEqual(1);
  });
});
