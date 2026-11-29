import { createQuestionRandom, shuffleQuestionValues } from "./questionRandom";

const random = createQuestionRandom(48271);

interface MatrixQuestion {
  id?: string;
  type: string;
  category?: string;
  question: string;
  matrixData: (number | string)[][];
  options: Record<string, number>;
  correct: string;
  explanation: string;
  discussion: string;
}

interface PatternDef {
  op: (a: number, b: number) => number;
  name: string;
  ruleText: string;
  describeStep: (a: number, b: number, res: number) => string;
}

const BASE_OPERATIONS: PatternDef[] = [
  {
    op: (a, b) => a * b,
    name: "Perkalian",
    ruleText: "Elemen ketiga adalah hasil kali elemen pertama dan kedua.",
    describeStep: (a, b, r) => `${a} x ${b} = ${r}`,
  },
  {
    op: (a, b) => a * 2 + b,
    name: "Linear 2A + B",
    ruleText: "Elemen ketiga = (2 x elemen pertama) + elemen kedua.",
    describeStep: (a, b, r) => `(2 x ${a}) + ${b} = ${r}`,
  },
  {
    op: (a, b) => (a + b) * 2,
    name: "Dua Kali Jumlah",
    ruleText: "Elemen ketiga = (elemen pertama + elemen kedua) x 2.",
    describeStep: (a, b, r) => `(${a} + ${b}) x 2 = ${r}`,
  },
  {
    op: (a, b) => a + b * 2,
    name: "Linear A + 2B",
    ruleText: "Elemen ketiga = elemen pertama + (2 x elemen kedua).",
    describeStep: (a, b, r) => `${a} + (2 x ${b}) = ${r}`,
  },
  {
    op: (a, b) => a * a + b,
    name: "Kuadrat + Tambah",
    ruleText: "Elemen ketiga = (elemen pertama kuadrat) + elemen kedua.",
    describeStep: (a, b, r) => `${a}^2 + ${b} = ${r}`,
  },
  {
    op: (a, b) => Math.abs(a - b) * 3,
    name: "Selisih x 3",
    ruleText: "Elemen ketiga = selisih elemen pertama dan kedua dikali 3.",
    describeStep: (a, b, r) => `|${a} - ${b}| x 3 = ${r}`,
  },
  {
    op: (a, b) => a * b - a,
    name: "Perkalian Minus Awal",
    ruleText: "Elemen ketiga = (elemen pertama x elemen kedua) - elemen pertama.",
    describeStep: (a, b, r) => `(${a} x ${b}) - ${a} = ${r}`,
  },
  {
    op: (a, b) => a * 3 - b,
    name: "Linear 3A - B",
    ruleText: "Elemen ketiga = (3 x elemen pertama) - elemen kedua.",
    describeStep: (a, b, r) => `(3 x ${a}) - ${b} = ${r}`,
  },
];

function buildOptions(answer: number) {
  const optionsArray = new Set<number>([answer]);
  const offsets = [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6, 8];
  let guard = 0;
  while (optionsArray.size < 5 && guard < 120) {
    guard += 1;
    const off = offsets[Math.floor(random() * offsets.length)];
    const candidate = answer + off;
    if (candidate >= 1 && candidate !== answer) {
      optionsArray.add(candidate);
    }
  }
  let extra = answer + 1;
  while (optionsArray.size < 5) {
    optionsArray.add(extra);
    extra += 1;
  }

  const shuffledOptions = shuffleQuestionValues([...optionsArray], random);
  const options: Record<string, number> = {};
  let correctLetter = "";
  shuffledOptions.forEach((opt, idx) => {
    const letter = String.fromCharCode(65 + idx);
    options[letter] = opt;
    if (opt === answer) correctLetter = letter;
  });
  return { options, correctLetter };
}

function generateRuleMatrix(patternIndex: number): MatrixQuestion {
  const pattern = BASE_OPERATIONS[patternIndex % BASE_OPERATIONS.length];
  const orientation = random() > 0.5 ? "row" : "column";
  let matrix: (number | string)[][] = [];
  let primary: number[] = [];
  let secondary: number[] = [];
  let tertiary: number[] = [];
  let valid = false;

  for (let attempt = 0; attempt < 400 && !valid; attempt += 1) {
    primary = Array.from({ length: 3 }, () => Math.floor(random() * 8) + 2);
    secondary = Array.from({ length: 3 }, () => Math.floor(random() * 8) + 2);
    tertiary = [];
    valid = true;

    for (let i = 0; i < 3; i += 1) {
      const result = pattern.op(primary[i], secondary[i]);
      if (result < 2 || result > 140 || !Number.isInteger(result)) {
        valid = false;
        break;
      }
      tertiary.push(result);
    }

    if (valid) {
      // Ensure no competing rule agrees on more than 1 triple so the 2 visible triples uniquely identify the rule.
      const ambiguous = BASE_OPERATIONS.some(
        ({ op }) =>
          op !== pattern.op &&
          primary.filter((val, idx) => op(val, secondary[idx]) === tertiary[idx]).length > 1,
      );
      if (ambiguous) valid = false;
    }
  }

  if (orientation === "column") {
    matrix = [primary, secondary, tertiary];
  } else {
    matrix = [0, 1, 2].map((i) => [primary[i], secondary[i], tertiary[i]]);
  }

  const randomIndex = Math.floor(random() * 3);
  const missingRow = orientation === "column" ? 2 : randomIndex;
  const missingCol = orientation === "row" ? 2 : randomIndex;
  const answer = matrix[missingRow][missingCol] as number;
  matrix[missingRow][missingCol] = "?";

  const { options, correctLetter } = buildOptions(answer);
  const orientationLabel = orientation === "row" ? "baris" : "kolom";
  const steps = [0, 1, 2].map(
    (idx) =>
      `${orientationLabel === "baris" ? "Baris" : "Kolom"} ${idx + 1}: ${pattern.describeStep(primary[idx], secondary[idx], tertiary[idx])}`,
  );
  const discussion = `Pola berlaku pada setiap ${orientationLabel}: ${pattern.ruleText}\n${steps.join("\n")}\nJadi angka yang menggantikan tanda tanya (?) adalah ${answer}.`;

  return {
    type: "Numerical Matrix",
    category: `Matriks Angka - ${pattern.name}`,
    question: `Pola aritmatika yang sama berlaku pada setiap ${orientationLabel}. Berapa angka yang tepat menggantikan tanda tanya (?)?`,
    matrixData: matrix,
    options,
    correct: correctLetter,
    explanation: discussion,
    discussion,
  };
}

function generateConstantSumMatrix(index: number): MatrixQuestion {
  const targetSum = 24 + (index % 6) * 3;
  const matrix: (number | string)[][] = [];
  for (let r = 0; r < 3; r += 1) {
    const a = 4 + Math.floor(random() * 9);
    const b = 4 + Math.floor(random() * 9);
    const c = targetSum - a - b;
    matrix.push([a, b, c]);
  }
  const missR = index % 3;
  const missC = (index + 1) % 3;
  const answer = matrix[missR][missC] as number;
  matrix[missR][missC] = "?";

  const { options, correctLetter } = buildOptions(answer);
  const knownVals = [0, 1, 2]
    .filter((c) => c !== missC)
    .map((c) => matrix[missR][c] as number);
  const discussion = `Setiap baris memiliki jumlah total yang sama, yaitu ${targetSum}.\nPada baris ke-${missR + 1}: ${knownVals[0]} + ${knownVals[1]} + ? = ${targetSum}, sehingga ? = ${targetSum} - ${knownVals[0] + knownVals[1]} = ${answer}.`;

  return {
    type: "Numerical Matrix",
    category: "Matriks Angka - Jumlah Konstan",
    question: "Setiap baris pada matriks berikut memiliki jumlah total yang sama. Berapa angka pada posisi tanda tanya (?)?",
    matrixData: matrix,
    options,
    correct: correctLetter,
    explanation: discussion,
    discussion,
  };
}

const NUMERIC_QUESTION_COUNT = 40;
const generatedNumericalMatrix: MatrixQuestion[] = Array.from(
  { length: NUMERIC_QUESTION_COUNT },
  (_, i) => {
    const base = i % 5 === 4 ? generateConstantSumMatrix(i) : generateRuleMatrix(i);
    return {
      ...base,
      id: `num-v3-${i}`,
    };
  },
);

export default generatedNumericalMatrix;
