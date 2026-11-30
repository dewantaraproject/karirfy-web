import React from "react";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";

const CHUNK_RELOAD_KEY = "karirfy_chunk_reload_ts";
const CHUNK_RELOAD_COOLDOWN_MS = 15_000;

export function isChunkLoadError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error ?? "");
  return /dynamically imported module|importing a module script failed|Failed to fetch|Loading chunk|MIME type|Unable to preload CSS|error loading dynamically imported module/i.test(
    msg,
  );
}

export function triggerGuardedChunkReload(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const lastTs = Number(window.sessionStorage.getItem(CHUNK_RELOAD_KEY) || "0");
    const now = Date.now();
    if (Number.isFinite(lastTs) && now - lastTs < CHUNK_RELOAD_COOLDOWN_MS) {
      return false;
    }
    window.sessionStorage.setItem(CHUNK_RELOAD_KEY, String(now));
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function lazyWithRetry<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
): React.LazyExoticComponent<T> {
  const loadModule = async (): Promise<{ default: T }> => {
    const mod = await factory();
    if (!mod || !mod.default) {
      throw new Error("Failed to fetch dynamically imported module");
    }
    return mod;
  };

  return React.lazy(async () => {
    try {
      return await loadModule();
    } catch (firstError) {
      if (isChunkLoadError(firstError)) {
        await new Promise((resolve) => window.setTimeout(resolve, 250));
        try {
          return await loadModule();
        } catch (secondError) {
          if (triggerGuardedChunkReload()) {
            return new Promise<{ default: T }>(() => {
              // Page reload in progress
            });
          }
          throw secondError;
        }
      }
      throw firstError;
    }
  });
}

interface WorkstationErrorBoundaryProps {
  children: React.ReactNode;
  resetKey?: string;
  onResetToHome?: () => void;
}

interface WorkstationErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class WorkstationErrorBoundary extends React.Component<
  WorkstationErrorBoundaryProps,
  WorkstationErrorBoundaryState
> {
  constructor(props: WorkstationErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: unknown): WorkstationErrorBoundaryState {
    const message =
      error instanceof Error && error.message
        ? error.message
        : "Terjadi gangguan tak terduga saat memuat modul.";
    return { hasError: true, errorMessage: message };
  }

  componentDidCatch(error: unknown): void {
    if (isChunkLoadError(error)) {
      triggerGuardedChunkReload();
    }
  }

  componentDidUpdate(prevProps: WorkstationErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, errorMessage: "" });
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="floating-slab flex-1 flex items-center justify-center p-6 lg:p-10">
        <div className="apple-card max-w-[440px] w-full p-5 text-center space-y-3.5">
          <div className="w-10 h-10 rounded-xl apple-sub-box mx-auto flex items-center justify-center text-amber-500">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              Modul gagal dimuat sementara
            </h2>
            <p className="text-xs text-[var(--text-tertiary)] leading-relaxed">
              Muat ulang halaman untuk mengambil pembaruan terbaru atau kembali ke Ringkasan.
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 flex-nowrap pt-0.5">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-3 sm:px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] sm:text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Muat Ulang Halaman</span>
            </button>
            {this.props.onResetToHome && (
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, errorMessage: "" });
                  this.props.onResetToHome?.();
                }}
                className="inner-pseudo-glass px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Kembali ke Ringkasan</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
}
