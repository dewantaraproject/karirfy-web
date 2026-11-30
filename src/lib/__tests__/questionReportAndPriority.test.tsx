import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { normalizeSupabaseQuestionRow } from "../questionRows";
import { prioritizeUnseenQuestions } from "../questionService";
import { MAX_REPORT_NOTE_LENGTH, buildQuestionReportSnapshot } from "../questionReportService";
import type { QuestionItem } from "../../types";

const { rpcMock, authState } = vi.hoisted(() => ({
  rpcMock: vi.fn(),
  authState: {
    user: null as { id: string } | null,
    isGuest: true,
    exitGuestMode: vi.fn(),
  },
}));

vi.mock("../supabase", () => ({
  supabase: {
    rpc: (...args: unknown[]) => rpcMock(...args),
  },
  withTimeout: <T,>(promise: PromiseLike<T>) => Promise.resolve(promise),
}));

vi.mock("../../contexts/AuthContext", () => ({
  useAuth: () => authState,
}));

import { QuestionReportModal } from "../../components/quiz/QuestionReportModal";

function makeQuestion(id: string, verifiedAt: string | null = null): QuestionItem {
  return {
    id,
    type: "Quantitative Reasoning",
    category: "TIU",
    question: `Soal uji ${id}`,
    options: [
      { id: "a", text: "Opsi A" },
      { id: "b", text: "Opsi B" },
      { id: "c", text: "Opsi C" },
      { id: "d", text: "Opsi D" },
      { id: "e", text: "Opsi E" },
    ],
    correct: "a",
    discussion: "Pembahasan lengkap terverifikasi untuk pengujian unit.",
    verifiedAt,
  };
}

describe("Verified-first question priority & Supabase row normalization", () => {
  it("orders prioritizeUnseenQuestions strictly across all 4 tiers (unseen+verified -> unseen+unverified -> seen+verified -> seen+unverified)", () => {
    const pool: QuestionItem[] = [
      makeQuestion("seen-unverified-1", null),
      makeQuestion("seen-verified-1", "2026-11-30T10:00:00Z"),
      makeQuestion("unseen-unverified-1", null),
      makeQuestion("unseen-verified-1", "2026-11-30T10:00:00Z"),
      makeQuestion("unseen-verified-2", "2026-11-30T11:00:00Z"),
      makeQuestion("unseen-verified-2", "2026-11-30T11:00:00Z"), // duplicate id
    ];
    const seen = new Set(["seen-unverified-1", "seen-verified-1"]);

    const top2 = prioritizeUnseenQuestions(pool, 2, seen);
    expect(top2.map((q) => q.id).sort()).toEqual(["unseen-verified-1", "unseen-verified-2"]);

    const allOrdered = prioritizeUnseenQuestions(pool, 10, seen).map((q) => q.id);
    expect(allOrdered.length).toBe(5);
    expect(new Set(allOrdered.slice(0, 2))).toEqual(new Set(["unseen-verified-1", "unseen-verified-2"]));
    expect(allOrdered[2]).toBe("unseen-unverified-1");
    expect(allOrdered[3]).toBe("seen-verified-1");
    expect(allOrdered[4]).toBe("seen-unverified-1");
  });

  it("maps verified_at and visual jsonb cleanly inside normalizeSupabaseQuestionRow", () => {
    const row = normalizeSupabaseQuestionRow({
      id: "cpns26_fig_01",
      type: "TIU Figural Spasial",
      category: "TIU",
      question: "Pilih satu bangun yang berbeda.",
      options: [
        { id: "a", text: "Gambar A" },
        { id: "b", text: "Gambar B" },
      ],
      correct: "b",
      verified_at: "2026-11-30T12:00:00Z",
      visual: { kind: "figural-odd-one", caption: "Uji visual", panels: [] },
    });
    expect(row.verifiedAt).toBe("2026-11-30T12:00:00Z");
    expect(row.visual?.kind).toBe("figural-odd-one");
  });
});

describe("QuestionReportModal & report_karirfy_question RPC integration", () => {
  afterEach(() => {
    rpcMock.mockReset();
    authState.exitGuestMode.mockReset();
    document.body.innerHTML = "";
  });

  it("prompts guest users to sign in and triggers login callback without invoking RPC", async () => {
    authState.user = null;
    authState.isGuest = true;
    const onClose = vi.fn();
    const onNavigateLogin = vi.fn();

    (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);

    await act(async () => {
      root.render(
        <QuestionReportModal
          question={makeQuestion("q_guest_1", "2026-11-30T10:00:00Z")}
          onClose={onClose}
          onNavigateLogin={onNavigateLogin}
        />,
      );
    });

    expect(host.textContent).toContain("Pelaporan soal memerlukan akun Karirfy");
    const loginBtn = Array.from(host.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Masuk Akun"),
    );
    expect(loginBtn).toBeDefined();
    await act(async () => {
      loginBtn!.click();
    });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onNavigateLogin).toHaveBeenCalledTimes(1);
    expect(rpcMock).not.toHaveBeenCalled();

    await act(async () => {
      root.unmount();
    });
  });

  it("submits authenticated report with p_reason, bounded p_note, and p_client_snapshot, and handles error retries", async () => {
    authState.user = { id: "user-123" };
    authState.isGuest = false;
    rpcMock.mockResolvedValueOnce({ data: true, error: null });

    const sample = makeQuestion("local_aljabar_01", null);
    const onClose = vi.fn();

    (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);

    await act(async () => {
      root.render(
        <QuestionReportModal
          question={sample}
          eventId="evt-99"
          onClose={onClose}
        />,
      );
    });

    const explanationRadio = host.querySelector<HTMLInputElement>('input[value="explanation"]');
    const textarea = host.querySelector<HTMLTextAreaElement>("#question-report-note");
    const submitBtn = host.querySelector<HTMLButtonElement>('button[type="submit"]');
    expect(explanationRadio).not.toBeNull();
    expect(textarea).not.toBeNull();
    expect(submitBtn).not.toBeNull();

    const longNote = `   ${"x".repeat(MAX_REPORT_NOTE_LENGTH + 40)}   `;
    await act(async () => {
      explanationRadio!.click();
      const setter = Object.getOwnPropertyDescriptor(
        window.HTMLTextAreaElement.prototype,
        "value",
      )?.set;
      setter?.call(textarea, longNote);
      textarea!.dispatchEvent(new Event("input", { bubbles: true }));
    });

    await act(async () => {
      submitBtn!.click();
    });

    expect(rpcMock).toHaveBeenCalledTimes(1);
    const [rpcName, payload] = rpcMock.mock.calls[0];
    expect(rpcName).toBe("report_karirfy_question");
    expect(payload.p_question_id).toBe("local_aljabar_01");
    expect(payload.p_reason).toBe("explanation");
    expect(payload.p_event_id).toBe("evt-99");
    expect(typeof payload.p_note).toBe("string");
    expect(payload.p_note.length).toBeLessThanOrEqual(MAX_REPORT_NOTE_LENGTH);
    expect(payload.p_client_snapshot).toEqual(buildQuestionReportSnapshot(sample));
    expect(host.textContent).toContain("Laporan berhasil dikirim");

    // Re-open with a new question and verify error state
    rpcMock.mockResolvedValueOnce({ data: null, error: { message: "network" } });
    await act(async () => {
      root.render(
        <QuestionReportModal
          question={makeQuestion("local_aljabar_02", null)}
          onClose={onClose}
        />,
      );
    });
    const submitBtn2 = host.querySelector<HTMLButtonElement>('button[type="submit"]');
    await act(async () => {
      submitBtn2!.click();
    });
    expect(host.textContent).toContain("Laporan belum terkirim");

    await act(async () => {
      root.unmount();
    });
  });
});
