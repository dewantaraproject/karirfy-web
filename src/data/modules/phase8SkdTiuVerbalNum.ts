import type { LearningModule } from "../../types/modules";
import { PHASE8_VERBAL_MODULES } from "./phase8SkdTiuVerbal";
import { PHASE8_NUMERIK_MODULES } from "./phase8SkdTiuNumerik";

export const PHASE8_VERBAL_NUM_MODULES: LearningModule[] = [
  ...PHASE8_VERBAL_MODULES,
  ...PHASE8_NUMERIK_MODULES,
];
