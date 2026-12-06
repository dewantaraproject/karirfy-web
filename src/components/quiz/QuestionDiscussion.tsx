import { useMemo, useState } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { resolveQuestionPhaseTone } from "../../lib/questionVisualParser";
import { areAnswersEqual } from "../../lib/quizGrading";
import { getDiscussionForOptions, optionLabel } from "../../lib/questionOptions";
import { themeQuestionSvg } from "../../lib/questionSvg";
import { RichMathText } from "./RichMathText";
import type { QuestionItem, ThemeMode } from "../../types";

function readOptionScore(scores: Record<string, number>, id: string): number | undefined {
  const raw = scores[id];
  if (raw !== undefined) return Number(raw);
  const lower = scores[id.toLowerCase()];
  if (lower !== undefined) return Number(lower);
  const upper = scores[id.toUpperCase()];
  if (upper !== undefined) return Number(upper);
  return undefined;
}

export function QuestionDiscussion({
  question,
  userAnswer,
  theme: themeProp,
}: {
  question: QuestionItem;
  userAnswer: string | null;
  theme?: ThemeMode;
}) {
  const { theme: contextTheme } = useTheme();
  const activeTheme = themeProp ?? contextTheme;
  const [failedUrl, setFailedUrl] = useState<string>();
  const rawImage = question.explanationUrl !== failedUrl ? question.explanationUrl : undefined;
  const image = useMemo(
    () => (rawImage ? themeQuestionSvg(rawImage, activeTheme) : undefined),
    [rawImage, activeTheme],
  );
  const phaseTone = useMemo(() => resolveQuestionPhaseTone(question), [question]);
  const { text, sourceLabels } = getDiscussionForOptions(question);
  const blocks = text ? text.split(/\n\s*\n/) : [];
  const scores = question.scores ?? {};
  const bestScore = Math.max(0, ...Object.values(scores).map((v) => Number(v) || 0));
  const weighted = bestScore > 1;
  const chosen = question.options.find(({ id }) => areAnswersEqual(id, userAnswer));
  const key = question.options.find(({ id }) => areAnswersEqual(id, question.correct));
  const points = chosen && weighted ? readOptionScore(scores, chosen.id) : undefined;
  const bestOptions = weighted
    ? question.options.filter(({ id }) => readOptionScore(scores, id) === bestScore)
    : [];
  const best = weighted ? bestOptions : key ? [key] : [];
  const rankedOptions = weighted
    ? question.options
        .map((option, idx) => ({
          option,
          label: optionLabel(idx),
          pts: readOptionScore(scores, option.id) ?? 0,
          isChosen: areAnswersEqual(option.id, userAnswer),
        }))
        .sort((a, b) => b.pts - a.pts)
    : [];

  const subTopicLabel =
    question.category &&
    question.category.trim() &&
    question.category.trim().toLowerCase() !== (question.type || "").trim().toLowerCase()
      ? question.category.trim()
      : null;

  return (
    <section
      className="expl question-discussion"
      data-phase-tone={phaseTone}
      aria-label="Pembahasan"
    >
      <div className="question-discussion-heading">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <h3>Pembahasan</h3>
          {subTopicLabel && (
            <span className="!bg-transparent !font-medium !text-[var(--text-tertiary)]">
              Sub-topik: {subTopicLabel}
            </span>
          )}
        </div>
        {best.length > 0 && <span>{weighted ? "Poin tertinggi" : "Kunci"} · {best.map((option) => optionLabel(question.options.indexOf(option))).join(", ")}</span>}
      </div>
      {typeof points === "number" && (
        <p className="mut">
          Pilihan Anda mendapat <strong>{points} dari {bestScore} poin</strong>.
        </p>
      )}
      {weighted && rankedOptions.length > 0 && (
        <div className="q-tkp-rank" aria-label="Peringkat bobot opsi">
          <div className="q-tkp-rank-title">Urutan Bobot Opsi (Skala 5 ke 1)</div>
          <ul>
            {rankedOptions.map((row) => (
              <li key={row.option.id} className={row.isChosen ? "is-chosen" : undefined}>
                <span className={`q-tkp-pts q-tkp-pts-${row.pts}`}>{row.pts} pt</span>
                <span className="q-tkp-opt-letter">{row.label}</span>
                <span className="q-tkp-opt-text">
                  <RichMathText text={row.option.text} allowRoutePills />
                </span>
                {row.isChosen && <span className="q-tkp-chosen-tag">Pilihanmu</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {!weighted && question.options.length > 0 && (
        <div className="q-bin-options" aria-label="Ringkasan opsi jawaban">
          <ul>
            {question.options.map((option, idx) => {
              const isCorrectOpt = areAnswersEqual(option.id, question.correct);
              const isChosenOpt = areAnswersEqual(option.id, userAnswer);
              const statusClass = isCorrectOpt
                ? "is-correct"
                : isChosenOpt
                  ? "is-wrong"
                  : undefined;
              return (
                <li key={option.id} className={statusClass}>
                  <span className="q-tkp-opt-letter">{optionLabel(idx)}</span>
                  <span className="q-tkp-opt-text">
                    <RichMathText text={option.text} allowRoutePills />
                  </span>
                  {(isCorrectOpt || isChosenOpt) && (
                    <span className="q-bin-tags">
                      {isCorrectOpt && <span className="q-bin-tag is-correct">Kunci</span>}
                      {isChosenOpt && (
                        <span className={`q-bin-tag ${isCorrectOpt ? "is-chosen-ok" : "is-wrong"}`}>
                          Pilihanmu
                        </span>
                      )}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {sourceLabels.length > 0 && <p className="mut">
        Padanan huruf pembahasan ke opsi soal · {sourceLabels.map(([original, label]) => `${original} → ${label}`).join(" · ")}
      </p>}
      {blocks.map((block, index) => {
        const rows = block.split(/\r?\n/);
        return rows.length > 1 && rows.every((row) => /^\d+[.)]\s/.test(row)) ? (
          <ol key={index}>
            {rows.map((row, step) => (
              <li key={step}>
                <RichMathText text={row.replace(/^\d+[.)]\s+/, "")} />
              </li>
            ))}
          </ol>
        ) : (
          <p key={index}>
            <RichMathText text={block} />
          </p>
        );
      })}
      {image && <img src={image} alt="Ilustrasi pembahasan soal" loading="lazy" onError={() => setFailedUrl(rawImage)} />}
      {!blocks.length && !image && <p className="mut">Pembahasan belum tersedia untuk soal ini.</p>}
    </section>
  );
}
