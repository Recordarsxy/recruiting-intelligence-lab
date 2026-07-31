import { v13Scenario } from "../data/v13-scenario";

export type V13View = "jobs" | "rules" | "run" | "results" | "settings";

export type V13Phase =
  | "jobReady"
  | "analysisReady"
  | "rulesV1"
  | "rulesV2"
  | "strategyReady"
  | "strategyApproved"
  | "resultsSnapshot";

export interface V13State {
  view: V13View;
  phase: V13Phase;
  ruleVersion: 0 | 1 | 2;
  selectedCandidateId: string;
  mechanismOpen: boolean;
}

export type V13Action =
  | { type: "revealJobAnalysis" }
  | { type: "openRules" }
  | { type: "analyzeJobChange" }
  | { type: "generateStrategy" }
  | { type: "approveStrategy" }
  | { type: "showResultsSnapshot" }
  | { type: "showMechanism" }
  | { type: "closeMechanism" }
  | { type: "selectCandidate"; candidateId: string }
  | { type: "selectView"; view: V13View }
  | { type: "reset" };

export const v13ActionIds: readonly V13Action["type"][] = [
  "revealJobAnalysis",
  "openRules",
  "analyzeJobChange",
  "generateStrategy",
  "approveStrategy",
  "showResultsSnapshot",
  "showMechanism",
  "closeMechanism",
  "selectCandidate",
  "selectView",
  "reset",
];

export function initialV13State(): V13State {
  return {
    view: "jobs",
    phase: "jobReady",
    ruleVersion: 0,
    selectedCandidateId: v13Scenario.candidates[0].id,
    mechanismOpen: false,
  };
}

export function resetV13(): V13State {
  return initialV13State();
}

export function reduceV13(state: V13State, action: V13Action): V13State {
  switch (action.type) {
    case "revealJobAnalysis":
      return state.phase === "jobReady"
        ? { ...state, phase: "analysisReady" }
        : state;
    case "openRules":
      return state.phase === "analysisReady"
        ? { ...state, view: "rules", phase: "rulesV1", ruleVersion: 1 }
        : state;
    case "analyzeJobChange":
      return state.phase === "rulesV1"
        ? { ...state, phase: "rulesV2", ruleVersion: 2 }
        : state;
    case "generateStrategy":
      return state.phase === "rulesV2"
        ? { ...state, view: "run", phase: "strategyReady" }
        : state;
    case "approveStrategy":
      return state.phase === "strategyReady"
        ? { ...state, phase: "strategyApproved" }
        : state;
    case "showResultsSnapshot":
      return state.phase === "strategyApproved"
        ? { ...state, view: "results", phase: "resultsSnapshot" }
        : state;
    case "showMechanism":
      return { ...state, mechanismOpen: true };
    case "closeMechanism":
      return { ...state, mechanismOpen: false };
    case "selectCandidate":
      return v13Scenario.candidates.some(
        (candidate) => candidate.id === action.candidateId,
      )
        ? { ...state, selectedCandidateId: action.candidateId }
        : state;
    case "selectView":
      return { ...state, view: action.view };
    case "reset":
      return resetV13();
  }
}
