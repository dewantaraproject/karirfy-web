export type ModulePhaseTone =
  | "c-rose"
  | "c-dune"
  | "c-mauve"
  | "c-graphite"
  | "c-crimson"
  | "c-sapphire";

export type ModuleDiagramKind =
  | "order-of-ops"
  | "fraction-bar"
  | "percent-chain"
  | "exponent-rules"
  | "ratio-scale"
  | "jkw-triangle"
  | "work-rate-bar"
  | "weighted-mean"
  | "balance-scale"
  | "number-series"
  | "xy-compare"
  | "prob-tree"
  | "venn-syllogism"
  | "logic-implication"
  | "circular-seating"
  | "spatial-cube-rot"
  | "pancasila-pillars"
  | "uud-hierarchy"
  | "integrity-decision"
  | "eyd-sentence-xray"
  | "tkp-score-ladder"
  | "tkp-digital-shield"
  | "akhlak-hex"
  | "cat-pacing-timeline"
  | "figural-matrix-3x3"
  | "figural-serial-analogy"
  | "numeric-matrix-3x3"
  | "inductive-pattern-map"
  | "quantitative-3var-scale"
  | "tkp-dilemma-matrix"
  | "argument-strength-map"
  | "data-sufficiency-tree"
  | "table-optimization-grid";

export type ModuleTrack = "foundation" | "skd_walkthrough";

export type ModulePhaseNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface ModuleDiagramSpec {
  kind: ModuleDiagramKind;
  title: string;
  caption?: string;
}

export interface ModuleExampleOption {
  id: string;
  text: string;
  score?: number;
  isCorrect?: boolean;
  trapReason?: string;
}

export interface ModuleExample {
  problem: string;
  steps: string[];
  answer: string;
  shortcutNote?: string;
  sourceBadge?: string;
  timeTargetSec?: number;
  imageUrl?: string;
  options?: ModuleExampleOption[];
}

export interface ModuleContrastive {
  incorrectApproach: string;
  correctApproach: string;
  reason: string;
}

export interface ModuleSection {
  stepNumber: string;
  title: string;
  explanation: string;
  diagram?: ModuleDiagramSpec;
  formula?: string;
  contrastive?: ModuleContrastive;
  examples?: ModuleExample[];
  commonPitfall?: string;
  /** Latihan terbimbing: soal separuh dikerjakan, pembaca mengisi langkah terakhir. */
  guided?: ModuleGuidedPractice;
}

export interface ModuleGuidedPractice {
  /** Markdown: soal + langkah yang sudah dikerjakan + pertanyaan untuk pembaca. */
  prompt: string;
  /** Markdown: langkah yang dikosongkan beserta jawaban. */
  reveal: string;
}

export interface ModuleStrategyLadder {
  basicLabel?: string;
  basic: string;
  standardLabel?: string;
  standard: string;
  shortcutLabel?: string;
  shortcut: string;
  analysis: string;
}

export interface ModuleDecisionBranch {
  condition: string;
  outcome: string;
  rule: string;
}

export interface ModuleDecisionNode {
  step: string;
  question: string;
  branches: ModuleDecisionBranch[];
}

export interface ModuleExamBridge {
  cpnsApplication: string;
  bumnApplication: string;
  lpdpScoringImpact: string;
}

export interface ModulePracticeQuestion {
  id: string;
  difficulty: "Dasar" | "Menengah" | "Lanjutan";
  question: string;
  imageUrl?: string;
  options: string[];
  correctAnswer: string;
  ruleReference: string;
  explanation: string;
}

export interface ModuleErrorSpottingTask {
  id: string;
  flawLocation: string;
  flawedWork: string;
  correctedWork: string;
  reason: string;
}

export interface LearningModuleMeta {
  id: string;
  moduleNumber: number;
  phaseNumber: ModulePhaseNumber;
  phaseName: string;
  track?: ModuleTrack;
  sourceTryoutLabel?: string;
  tone: ModulePhaseTone;
  title: string;
  subtitle: string;
  levelBadge: string;
  estimatedMinutes: number;
  linkedExerciseType: string;
  tags: string[];
}

export interface LearningModule extends LearningModuleMeta {
  mentalModelIntro: string;
  goldenRules: string[];
  sections: ModuleSection[];
  strategyLadder: ModuleStrategyLadder;
  decisionTree: ModuleDecisionNode[];
  examBridge: ModuleExamBridge;
  questions: ModulePracticeQuestion[];
  errorSpottingTasks: ModuleErrorSpottingTask[];
}

export interface LearningModulePhase {
  phaseNumber: ModulePhaseNumber;
  code: string;
  title: string;
  fullName: string;
  subtitle: string;
  focusLabel: string;
  track?: ModuleTrack;
  sourceTryoutLabel?: string;
  tone: ModulePhaseTone;
  moduleIds: string[];
  linkedExerciseType: string;
}
