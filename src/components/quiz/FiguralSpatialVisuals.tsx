import React from "react";
import type {
  FiguralCubeCell,
  FiguralOddPanel,
  ThemeMode,
} from "../../types";

function getToneColors(theme: ThemeMode) {
  return {
    navy: theme === "dark" ? "#f4f4f5" : "#18181b",
    navyFill: theme === "dark" ? "rgba(244, 244, 245, 0.16)" : "rgba(24, 24, 27, 0.10)",
    red: theme === "dark" ? "#d4d4d8" : "#3f3f46",
    redFill: theme === "dark" ? "rgba(212, 212, 216, 0.14)" : "rgba(63, 63, 70, 0.12)",
    pearl: theme === "dark" ? "#a1a1aa" : "#71717a",
    pearlFill: theme === "dark" ? "rgba(161, 161, 170, 0.12)" : "rgba(113, 113, 122, 0.10)",
    gridStroke: theme === "dark" ? "rgba(255, 255, 255, 0.22)" : "rgba(24, 24, 27, 0.22)",
  };
}

function resolvePanelTone(
  tone: FiguralOddPanel["tone"],
  colors: ReturnType<typeof getToneColors>,
) {
  if (tone === "red") {
    return { primary: colors.red, fill: colors.redFill, accent: colors.navy };
  }
  if (tone === "pearl") {
    return { primary: colors.pearl, fill: colors.pearlFill, accent: colors.navy };
  }
  return { primary: colors.navy, fill: colors.navyFill, accent: colors.red };
}

function regularPolygonPoints(sides: number, cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i += 1) {
    const angle = -Math.PI / 2 + (2 * Math.PI * i) / sides;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

function getDotCoords(count: number): Array<[number, number]> {
  switch (count) {
    case 1:
      return [[50, 50]];
    case 2:
      return [
        [40, 50],
        [60, 50],
      ];
    case 3:
      return [
        [50, 39],
        [40, 57],
        [60, 57],
      ];
    case 4:
      return [
        [41, 41],
        [59, 41],
        [41, 59],
        [59, 59],
      ];
    case 5:
      return [
        [39, 39],
        [61, 39],
        [50, 50],
        [39, 61],
        [61, 61],
      ];
    default:
      return [
        [37, 42],
        [50, 42],
        [63, 42],
        [37, 58],
        [50, 58],
        [63, 58],
      ];
  }
}

const CARDINAL_STATIONS: Record<0 | 1 | 2 | 3, [number, number]> = {
  0: [50, 17],
  1: [83, 50],
  2: [50, 83],
  3: [17, 50],
};

function OddPanelSvg({ panel, theme }: { panel: FiguralOddPanel; theme: ThemeMode }) {
  const colors = getToneColors(theme);
  const tone = resolvePanelTone(panel.tone, colors);
  const transform = `rotate(${panel.rotation} 50 50)${
    panel.mirrored ? " translate(100 0) scale(-1 1)" : ""
  }`;

  if (panel.motif === "l-hook") {
    return (
      <svg viewBox="0 0 100 100" className="q-fig-svg" aria-hidden="true">
        <g transform={transform}>
          <path
            d="M36 22 L36 74 L72 74"
            fill="none"
            stroke={tone.primary}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="29"
            y="14"
            width="14"
            height="12"
            rx="3"
            fill={colors.pearl}
          />
          <circle cx="53" cy="57" r="7.5" fill={tone.accent} />
        </g>
      </svg>
    );
  }

  if (panel.motif === "flag-arrow") {
    return (
      <svg viewBox="0 0 100 100" className="q-fig-svg" aria-hidden="true">
        <g transform={transform}>
          <line
            x1="50"
            y1="82"
            x2="50"
            y2="28"
            stroke={tone.primary}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <polygon points="50,13 36,33 64,33" fill={tone.primary} />
          <polygon points="54,37 83,47 54,58" fill={tone.accent} />
          <circle cx="34" cy="70" r="6.5" fill={colors.pearl} />
        </g>
      </svg>
    );
  }

  if (panel.motif === "t-notch") {
    return (
      <svg viewBox="0 0 100 100" className="q-fig-svg" aria-hidden="true">
        <g transform={transform}>
          <line
            x1="50"
            y1="82"
            x2="50"
            y2="30"
            stroke={tone.primary}
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <line
            x1="22"
            y1="30"
            x2="78"
            y2="30"
            stroke={tone.primary}
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <polygon points="54,34 75,34 54,55" fill={tone.accent} />
          <rect
            x="14"
            y="23"
            width="13"
            height="14"
            rx="3"
            fill={tone.primary}
            stroke={colors.pearl}
            strokeWidth="2"
          />
        </g>
      </svg>
    );
  }

  if (panel.motif === "polygon-dots") {
    const sides = panel.sides ?? 4;
    const dots = getDotCoords(panel.dots ?? 2);
    return (
      <svg viewBox="0 0 100 100" className="q-fig-svg" aria-hidden="true">
        <g transform={transform}>
          <polygon
            points={regularPolygonPoints(sides, 50, 50, 38)}
            fill={tone.fill}
            stroke={tone.primary}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {dots.map(([dx, dy], idx) => (
            <circle key={idx} cx={dx} cy={dy} r="5.2" fill={tone.accent} />
          ))}
        </g>
      </svg>
    );
  }

  // dual-markers
  const pPos = CARDINAL_STATIONS[panel.primaryPos ?? 0];
  const sPos = CARDINAL_STATIONS[panel.secondaryPos ?? 1];
  const triPoints = `${sPos[0]},${sPos[1] - 9} ${sPos[0] + 8.5},${sPos[1] + 7} ${sPos[0] - 8.5},${sPos[1] + 7}`;

  return (
    <svg viewBox="0 0 100 100" className="q-fig-svg" aria-hidden="true">
      <g transform={transform}>
        <circle
          cx="50"
          cy="50"
          r="33"
          fill="none"
          stroke={colors.gridStroke}
          strokeWidth="3"
        />
        <line x1="50" y1="22" x2="50" y2="78" stroke={colors.gridStroke} strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="22" y1="50" x2="78" y2="50" stroke={colors.gridStroke} strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx={pPos[0]} cy={pPos[1]} r="8.5" fill={tone.primary} />
        <polygon points={triPoints} fill="none" stroke={tone.accent} strokeWidth="3" />
      </g>
    </svg>
  );
}

function CubeSymbolIcon({
  symbol,
  color,
}: {
  symbol?: FiguralCubeCell["symbol"];
  color: string;
}) {
  if (!symbol) return null;
  return (
    <svg viewBox="0 0 24 24" className="q-cube-icon" aria-hidden="true">
      {symbol === "circle" && <circle cx="12" cy="12" r="6.5" fill={color} />}
      {symbol === "triangle" && <polygon points="12,4 20,19 4,19" fill={color} />}
      {symbol === "square" && <rect x="5.5" y="5.5" width="13" height="13" rx="2" fill={color} />}
      {symbol === "diamond" && <polygon points="12,3.5 20.5,12 12,20.5 3.5,12" fill={color} />}
      {symbol === "star" && (
        <polygon
          points="12,3 14.7,8.8 21,9.6 16.3,14 17.5,20.3 12,17.2 6.5,20.3 7.7,14 3,9.6 9.3,8.8"
          fill={color}
        />
      )}
      {symbol === "cross" && (
        <path
          d="M9.5 4.5 H14.5 V9.5 H19.5 V14.5 H14.5 V19.5 H9.5 V14.5 H4.5 V9.5 H9.5 Z"
          fill={color}
        />
      )}
    </svg>
  );
}

export const FiguralOddOneVisual: React.FC<{
  caption: string;
  panels: FiguralOddPanel[];
  theme: ThemeMode;
  selected?: string | null;
  onSelect?: (id: string) => void;
}> = ({ caption: _caption, panels, theme, selected, onSelect }) => {
  return (
    <figure className="glass q-visual q-fig-odd-card">
      <div className="q-fig-odd-grid" role="group" aria-label="Lima panel gambar pilihan">
        {panels.map((panel) => {
          const optId = panel.label.toLowerCase();
          const isSelected = selected?.toLowerCase() === optId;
          const Tag = onSelect ? "button" : "div";
          return (
            <Tag
              key={panel.label}
              {...(onSelect
                ? {
                    type: "button" as const,
                    onClick: () => onSelect(optId),
                    "aria-pressed": isSelected,
                    "aria-label": `Pilih Gambar ${panel.label}`,
                  }
                : {})}
              className={`q-fig-panel${isSelected ? " is-selected" : ""}`}
            >
              <span className="q-fig-badge">{panel.label}</span>
              <OddPanelSvg panel={panel} theme={theme} />
            </Tag>
          );
        })}
      </div>
    </figure>
  );
};

export const FiguralCubeNetVisual: React.FC<{
  caption: string;
  cells: FiguralCubeCell[];
  highlightFace?: string;
  theme: ThemeMode;
}> = ({ caption: _caption, cells, highlightFace, theme }) => {
  const colors = getToneColors(theme);
  const minRow = Math.min(...cells.map((c) => c.row));
  const maxRow = Math.max(...cells.map((c) => c.row));
  const minCol = Math.min(...cells.map((c) => c.col));
  const maxCol = Math.max(...cells.map((c) => c.col));
  const rowCount = maxRow - minRow + 1;
  const colCount = maxCol - minCol + 1;

  return (
    <figure className="glass q-visual q-cube-card">
      {highlightFace ? (
        <figcaption>{`Fokus Sisi ${highlightFace}`}</figcaption>
      ) : null}
      <div
        className="q-cube-grid"
        role="img"
        aria-label={`Jaring-jaring kubus dengan ${cells.length} sisi`}
        style={{
          gridTemplateColumns: `repeat(${colCount}, minmax(50px, 68px))`,
          gridTemplateRows: `repeat(${rowCount}, minmax(50px, 68px))`,
        }}
      >
        {cells.map((cell) => {
          const isTarget = Boolean(highlightFace && cell.faceLabel === highlightFace);
          const tone = cell.tone ?? "navy";
          const iconColor =
            tone === "red" ? colors.red : tone === "pearl" ? colors.pearl : colors.navy;
          const bgFill =
            tone === "red" ? colors.redFill : tone === "pearl" ? colors.pearlFill : colors.navyFill;
          return (
            <div
              key={`${cell.row}-${cell.col}`}
              className={`q-cube-cell${isTarget ? " is-target" : ""}`}
              style={{
                gridRow: cell.row - minRow + 1,
                gridColumn: cell.col - minCol + 1,
                background: bgFill,
              }}
            >
              <CubeSymbolIcon symbol={cell.symbol} color={iconColor} />
              <strong className="q-cube-label">{cell.faceLabel}</strong>
              {isTarget && <span className="q-cube-target-dot">Fokus</span>}
            </div>
          );
        })}
      </div>
    </figure>
  );
};
