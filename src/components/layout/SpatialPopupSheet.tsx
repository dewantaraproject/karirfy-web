import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/utils";

interface SpatialPopupSheetProps {
  ariaLabel: string;
  header: React.ReactNode;
  children: React.ReactNode;
  onBackdropClick?: () => void;
  outerClassName?: string;
  wellClassName?: string;
  progressPct?: number;
  overlayChildren?: React.ReactNode;
}

/**
 * Wide Opsi B Spatial Liquid Glass Split-Sheet Pop-up Container.
 * Portaled to document.body so ancestor GPU transforms (translateZ) never clip
 * or trap the near full-viewport floating overlay.
 */
export const SpatialPopupSheet: React.FC<SpatialPopupSheetProps> = ({
  ariaLabel,
  header,
  children,
  onBackdropClick,
  outerClassName,
  wellClassName,
  progressPct,
  overlayChildren,
}) => {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const content = (
    <div
      className="spatial-popup-backdrop fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-3 lg:p-4"
      onClick={onBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
    >
      <div
        className={cn(
          "spatial-popup-outer relative w-full h-full max-w-[1760px] rounded-[24px] lg:rounded-[28px] p-2.5 sm:p-3.5 flex flex-col gap-2.5 overflow-hidden",
          outerClassName,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dynamic-island-specular-rim" />

        {/* Unified Slim Outer Glass Header */}
        <header className="shrink-0 px-1.5 sm:px-2 flex items-center justify-between gap-2.5 min-h-[38px]">
          {header}
        </header>

        {/* Recessed Inner Reading / Exam Well */}
        <div
          className={cn(
            "spatial-popup-well relative flex-1 min-h-0 rounded-[18px] lg:rounded-[22px] overflow-hidden flex flex-col",
            wellClassName,
          )}
        >
          {typeof progressPct === "number" && (
            <div className="h-[2px] w-full bg-[var(--glass-border)] shrink-0">
              <div
                className="h-full bg-[var(--accent)] transition-all duration-200"
                style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
              />
            </div>
          )}
          {children}
        </div>
      </div>

      {overlayChildren}
    </div>
  );

  if (typeof document === "undefined") return content;
  return createPortal(content, document.body);
};
