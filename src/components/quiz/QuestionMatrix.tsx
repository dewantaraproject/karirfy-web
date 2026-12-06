import {
  resolveQuestionPhaseTone,
  type QuestionPhaseTone,
} from "../../lib/questionVisualParser";
import type { QuestionItem } from "../../types";

export function QuestionMatrix({
  rows,
  question,
  phaseTone,
}: {
  rows: NonNullable<QuestionItem["matrixData"]>;
  question?: Pick<QuestionItem, "type" | "category" | "question" | "matrixData">;
  phaseTone?: QuestionPhaseTone;
}) {
  const resolvedTone =
    phaseTone ?? resolveQuestionPhaseTone(question ?? { matrixData: rows });

  return (
    <div className="qv-matrix-wrap" data-phase-tone={resolvedTone}>
      <table
        className="glass matrix-grid"
        aria-label={`Matriks angka ${rows.length} × ${rows[0]?.length ?? 0}`}
      >
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((value, cell) => (
                <td key={cell} className={value === "?" ? "matrix-cell qmark" : "matrix-cell"}>
                  {value === "?" ? <span aria-label="Angka yang hilang">?</span> : value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
