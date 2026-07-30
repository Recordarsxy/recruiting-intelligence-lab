import type {
  CandidateGroup,
  DemoCandidate,
  DemoStepId,
} from "../data/demo-scenario";

export const demoStepIds: readonly DemoStepId[] = [
  "jd",
  "understanding",
  "strategy",
  "search",
  "results",
  "evidence",
];

export interface DemoState {
  stepIndex: number;
  stepId: DemoStepId;
}

export function initialDemoState(): DemoState {
  return { stepIndex: 0, stepId: demoStepIds[0] };
}

export function advanceDemo(state: DemoState): DemoState {
  const nextIndex = Math.min(state.stepIndex + 1, demoStepIds.length - 1);
  return { stepIndex: nextIndex, stepId: demoStepIds[nextIndex] };
}

export function resetDemo(): DemoState {
  return initialDemoState();
}

export function groupCandidates(candidates: readonly DemoCandidate[]) {
  return candidates.reduce<Record<CandidateGroup, DemoCandidate[]>>(
    (groups, candidate) => {
      groups[candidate.group].push(candidate);
      return groups;
    },
    { highMatch: [], needsVerification: [] },
  );
}

export function getCandidateEvidence(candidate: DemoCandidate) {
  return {
    score: candidate.score,
    evidence: candidate.evidence,
    gaps: candidate.gaps,
  };
}
