import type { QuestionItem } from "../../types";
import { CPNS_TWK_INTEGRITAS_QUESTIONS } from "./cpnsTwkIntegritas";
import { CPNS_TKP_ANTIRADIKALISME_QUESTIONS } from "./cpnsTkpAntiRadikalisme";
import { CPNS_TKP_TIK_DIGITAL_QUESTIONS } from "./cpnsTkpTikDigital";
import { BUMN_AKHLAK_QUESTIONS } from "./bumnAkhlakQuestions";
import { TIU_QUANTITATIVE_COMPARE_QUESTIONS } from "./tiuQuantitativeCompare";
import { TIU_FIGURAL_SPATIAL_QUESTIONS } from "./tiuFiguralSpatial";

export const CPNS_2026_VERIFIED_BANK_BY_TYPE: Record<string, QuestionItem[]> = {
  "TWK Integritas": CPNS_TWK_INTEGRITAS_QUESTIONS,
  "TKP Anti-Radikalisme": CPNS_TKP_ANTIRADIKALISME_QUESTIONS,
  "TKP TIK & Layanan Digital": CPNS_TKP_TIK_DIGITAL_QUESTIONS,
  "Core Values AKHLAK": BUMN_AKHLAK_QUESTIONS,
  "TIU Perbandingan Kuantitatif": TIU_QUANTITATIVE_COMPARE_QUESTIONS,
  "TIU Figural Spasial": TIU_FIGURAL_SPATIAL_QUESTIONS,
};

export const ALL_CPNS_2026_VERIFIED_QUESTIONS: QuestionItem[] = [
  ...CPNS_TWK_INTEGRITAS_QUESTIONS,
  ...CPNS_TKP_ANTIRADIKALISME_QUESTIONS,
  ...CPNS_TKP_TIK_DIGITAL_QUESTIONS,
  ...BUMN_AKHLAK_QUESTIONS,
  ...TIU_QUANTITATIVE_COMPARE_QUESTIONS,
  ...TIU_FIGURAL_SPATIAL_QUESTIONS,
];
