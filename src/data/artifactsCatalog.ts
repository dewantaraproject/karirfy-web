import { supabase, withTimeout } from "../lib/supabase";
import { KIPRAH_STORAGE_KEYS } from "../lib/sessionCleanup";
import type { ArtifactItem } from "../types";

export const DEFAULT_ARTIFACTS: ArtifactItem[] = [
  {
    id: 1,
    title: "Animal Farm dan Pola Kekuasaan yang Berulang",
    summary:
      "Alegori politik George Orwell tentang revolusi yang berubah menjadi tirani, serta cara propaganda membelokkan bahasa politik hingga hari ini.",
    categories: ["Indie"],
    readTime: 14,
    depth: "reflektif",
    contentBlocks: [
      {
        type: "heading",
        level: 2,
        text: "Siklus Kekuasaan dari Revolusi ke Tirani",
      },
      {
        type: "paragraph",
        text: "Alegori George Orwell memperlihatkan cara bahasa, propaganda, dan ketakutan bersama membelokkan cita-cita kesetaraan menjadi dominasi baru.",
      },
    ],
  },
  {
    id: 2,
    title: "Penalaran Bayesian: Memperbarui Keyakinan dengan Bukti",
    summary:
      "Cara berpikir rasional untuk merevisi dugaan awal saat data atau bukti baru muncul di tengah ketidakpastian.",
    categories: ["Cognitive Tools", "Mindset"],
    readTime: 9,
    depth: "analitis",
    contentBlocks: [
      {
        type: "heading",
        level: 2,
        text: "Dari Dugaan Awal ke Pembaruan Berbasis Bukti",
      },
      {
        type: "paragraph",
        text: "Penalaran Bayesian memisahkan tingkat keyakinan awal (prior) dari bobot bukti baru (likelihood) sebelum menarik kesimpulan akhir (posterior).",
      },
    ],
  },
  {
    id: 3,
    title: "Ekonomi Perilaku dan Batas Rasionalitas Manusia",
    summary:
      "Pengaruh bias psikologis terhadap keputusan ekonomi sehari-hari, kritik terhadap asumsi rasionalitas sempurna, dan penerapannya dalam kebijakan publik.",
    categories: ["Ekonomi", "Psikologi"],
    readTime: 10,
    depth: "reflektif",
    contentBlocks: [
      {
        type: "heading",
        level: 2,
        text: "Heuristik, Bias, dan Pilihan Kebijakan",
      },
      {
        type: "paragraph",
        text: "Keputusan manusia kerap dipengaruhi cara informasi dibingkai (framing), keengganan merugi (loss aversion), serta keterbatasan perhatian saat menilai risiko.",
      },
    ],
  },
  {
    id: 4,
    title: "Mengelola Keuangan Pribadi agar Berkelanjutan",
    summary:
      "Langkah beralih dari pengelolaan uang yang sekadar menutup kebutuhan harian ke perencanaan arus kas dan dana darurat jangka panjang.",
    categories: ["Fundamental", "Mindset", "Ekonomi"],
    readTime: 8,
    depth: "analitis",
    contentBlocks: [
      {
        type: "heading",
        level: 2,
        text: "Menata Keuangan Pribadi untuk Jangka Panjang",
      },
      {
        type: "paragraph",
        text: "Ketahanan keuangan bergantung pada pengaturan arus kas, dana darurat, dan perlindungan risiko agar keputusan karier maupun hidup tetap leluasa.",
      },
    ],
  },
  {
    id: 5,
    title: "Manajemen Beban Kognitif saat Menghadapi Ujian",
    summary:
      "Cara menjaga fokus dan kapasitas memori kerja ketika mengerjakan soal panjang di bawah batas waktu.",
    categories: ["Strategi Tes", "Cognitive Tools"],
    readTime: 9,
    depth: "analitis",
    contentBlocks: [
      {
        type: "heading",
        level: 2,
        text: "Menjaga Memori Kerja Tetap Efisien di Ruang Ujian",
      },
      {
        type: "paragraph",
        text: "Memecah informasi rumit menjadi poin singkat dan menghindari pembacaan berulang tanpa arah membantu menjaga fokus hingga soal terakhir.",
      },
    ],
  },
];

function normalizeSupabaseArtifact(row: any): ArtifactItem {
  return {
    id: row.id,
    title: String(row.title ?? "Bacaan Konseptual"),
    summary: String(row.summary ?? ""),
    image: row.image || undefined,
    categories: Array.isArray(row.categories) ? row.categories : [],
    readTime: Number(row.read_time ?? row.readTime) || 5,
    depth: String(row.depth ?? "analitis"),
    contentBlocks: Array.isArray(row.content_blocks ?? row.contentBlocks)
      ? (row.content_blocks ?? row.contentBlocks)
      : [],
  };
}

export function loadLocalReadArtifactIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KIPRAH_STORAGE_KEYS.readArtifacts);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function saveLocalReadArtifactId(artifactId: string | number): string[] {
  const existing = new Set(loadLocalReadArtifactIds());
  existing.add(String(artifactId));
  const list = Array.from(existing);
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(KIPRAH_STORAGE_KEYS.readArtifacts, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
  }
  return list;
}

export async function fetchArtifactsCatalog(userId?: string | null): Promise<{
  artifacts: ArtifactItem[];
  readIds: string[];
}> {
  let artifacts = DEFAULT_ARTIFACTS;
  let readIds = loadLocalReadArtifactIds();
  if (typeof navigator !== "undefined" && navigator.onLine === false) return { artifacts, readIds };

  try {
    const { data, error } = await withTimeout(
      supabase.from("artifacts").select("*").order("id", { ascending: true }),
      3000,
    );
    if (!error && data && data.length > 0) {
      artifacts = data.map(normalizeSupabaseArtifact);
    }

    if (userId && userId !== "guest") {
      const { data: readRows } = await withTimeout(
        supabase
          .from("user_read_artifacts")
          .select("artifact_id")
          .eq("user_id", userId),
        3000,
      );
      if (readRows && readRows.length > 0) {
        const merged = new Set([
          ...readIds,
          ...readRows.map((r: { artifact_id: string | number }) =>
            String(r.artifact_id),
          ),
        ]);
        readIds = Array.from(merged);
      }
    }
  } catch {
    // fallback gracefully to local defaults
  }

  return { artifacts, readIds };
}

export async function markArtifactAsRead(
  artifactId: string | number,
  userId?: string | null,
): Promise<string[]> {
  const updated = saveLocalReadArtifactId(artifactId);
  if (userId && userId !== "guest") {
    try {
      await supabase
        .from("user_read_artifacts")
        .upsert(
          { user_id: userId, artifact_id: artifactId },
          { onConflict: "user_id,artifact_id" },
        );
    } catch {
      // ignore remote sync error when offline
    }
  }
  return updated;
}
