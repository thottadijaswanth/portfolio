import { useState, useRef, type PointerEvent } from 'react';
import { RotateCcw, CheckCircle2, Sparkles } from 'lucide-react';

type Coord = [number, number];
type ColorId = 'amber' | 'teal' | 'coral' | 'indigo';

interface Endpoint {
  color: ColorId;
  hex: string;
  cells: [Coord, Coord];
}

// Guaranteed solvable 5x5 orthogonal full-coverage layout (distinct colors)
const GRID = 5;
const ENDPOINTS: Endpoint[] = [
  { color: 'amber', hex: '#D4B483', cells: [[0, 0], [3, 0]] },
  { color: 'teal', hex: '#5FB3A1', cells: [[0, 1], [3, 2]] },
  { color: 'coral', hex: '#D97B6C', cells: [[0, 4], [4, 2]] },
  { color: 'indigo', hex: '#8697E8', cells: [[1, 3], [4, 4]] },
];

const KEY = (r: number, c: number) => `${r},${c}`;
const isAdjacent = (a: Coord, b: Coord) =>
  Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;

function getEndpointAt(r: number, c: number): Endpoint | undefined {
  return ENDPOINTS.find(
    (ep) =>
      (ep.cells[0][0] === r && ep.cells[0][1] === c) ||
      (ep.cells[1][0] === r && ep.cells[1][1] === c)
  );
}

export function DotLinkBoard() {
  const [paths, setPaths] = useState<Record<ColorId, Coord[]>>({
    amber: [],
    teal: [],
    coral: [],
    indigo: [],
  });
  const [activeColor, setActiveColor] = useState<ColorId | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const isColorComplete = (ep: Endpoint) => {
    const p = paths[ep.color];
    if (p.length < 2) return false;
    const first = p[0];
    const last = p[p.length - 1];
    const [a, b] = ep.cells;
    return (
      (first[0] === a[0] && first[1] === a[1] && last[0] === b[0] && last[1] === b[1]) ||
      (first[0] === b[0] && first[1] === b[1] && last[0] === a[0] && last[1] === a[1])
    );
  };

  const completedCount = ENDPOINTS.filter(isColorComplete).length;
  const allSolved = completedCount === ENDPOINTS.length;

  const cellFromEvent = (e: PointerEvent<HTMLDivElement>): Coord | null => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const col = Math.floor((x / rect.width) * GRID);
    const row = Math.floor((y / rect.height) * GRID);
    if (row < 0 || row >= GRID || col < 0 || col >= GRID) return null;
    return [row, col];
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const cell = cellFromEvent(e);
    if (!cell) return;
    const [r, c] = cell;
    const ep = getEndpointAt(r, c);
    if (ep) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setActiveColor(ep.color);
      setPaths((prev) => ({ ...prev, [ep.color]: [[r, c]] }));
      return;
    }

    // Resume from tail of existing path
    for (const color of Object.keys(paths) as ColorId[]) {
      const p = paths[color];
      const idx = p.findIndex(([pr, pc]) => pr === r && pc === c);
      if (idx !== -1) {
        e.currentTarget.setPointerCapture(e.pointerId);
        setActiveColor(color);
        setPaths((prev) => ({ ...prev, [color]: p.slice(0, idx + 1) }));
        return;
      }
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!activeColor) return;
    const cell = cellFromEvent(e);
    if (!cell) return;
    const [r, c] = cell;

    setPaths((prev) => {
      const current = prev[activeColor];
      if (!current.length) return prev;
      const last = current[current.length - 1];
      if (last[0] === r && last[1] === c) return prev;
      if (!isAdjacent(last, cell)) return prev;

      // Retrace own path
      const existingIdx = current.findIndex(([pr, pc]) => pr === r && pc === c);
      if (existingIdx !== -1) {
        return { ...prev, [activeColor]: current.slice(0, existingIdx + 1) };
      }

      // Stop if already on target endpoint
      const epDef = ENDPOINTS.find((x) => x.color === activeColor)!;
      if (current.length > 1) {
        const start = current[0];
        const isOnTarget =
          epDef.cells.some(([er, ec]) => er === last[0] && ec === last[1]) &&
          !(last[0] === start[0] && last[1] === start[1]);
        if (isOnTarget) return prev;
      }

      // Block stepping on another color's endpoint
      const hitEndpoint = getEndpointAt(r, c);
      if (hitEndpoint && hitEndpoint.color !== activeColor) return prev;

      // Trim any overlapping other color's non-endpoint path
      const next = { ...prev };
      for (const otherColor of Object.keys(next) as ColorId[]) {
        if (otherColor === activeColor) continue;
        const other = next[otherColor];
        const hitIdx = other.findIndex(([or, oc]) => or === r && oc === c);
        if (hitIdx !== -1) {
          next[otherColor] = other.slice(0, hitIdx);
        }
      }

      next[activeColor] = [...current, [r, c]];
      return next;
    });
  };

  const handlePointerUp = () => setActiveColor(null);

  const reset = () => {
    setPaths({ amber: [], teal: [], coral: [], indigo: [] });
    setActiveColor(null);
  };

  const toPercent = (coord: Coord) => ({
    x: ((coord[1] + 0.5) / GRID) * 100,
    y: ((coord[0] + 0.5) / GRID) * 100,
  });

  const cellColors = new Map<string, string>();
  ENDPOINTS.forEach((ep) => {
    paths[ep.color].forEach(([r, c]) => {
      cellColors.set(KEY(r, c), ep.hex);
    });
  });

  return (
    <div className="relative flex flex-col border border-[#F4F1EA]/[0.12] bg-[#0B0D11] p-5 md:p-7">
      {/* Top label */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#D4B483] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Interactive Concept Preview
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 border border-[#F4F1EA]/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#9A9890] uppercase transition-colors hover:border-[#D4B483] hover:text-[#F4F1EA]"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* Interactive SVG/Grid Board */}
      <div className="relative mx-auto w-full max-w-[340px]">
        <div
          ref={boardRef}
          data-cursor="DRAG"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative aspect-square w-full touch-none select-none overflow-hidden border border-[#F4F1EA]/[0.12] bg-[#07080A]"
        >
          {/* Grid cells */}
          <div
            className="grid h-full w-full"
            style={{
              gridTemplateColumns: `repeat(${GRID}, 1fr)`,
              gridTemplateRows: `repeat(${GRID}, 1fr)`,
            }}
          >
            {Array.from({ length: GRID * GRID }).map((_, i) => {
              const r = Math.floor(i / GRID);
              const c = i % GRID;
              const tint = cellColors.get(KEY(r, c));
              return (
                <div
                  key={KEY(r, c)}
                  className="border-[0.5px] border-[#F4F1EA]/[0.06] transition-colors duration-150"
                  style={{
                    backgroundColor: tint ? `${tint}14` : 'transparent',
                  }}
                />
              );
            })}
          </div>

          {/* Connected path strokes */}
          <svg
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {ENDPOINTS.map((ep) => {
              const p = paths[ep.color];
              if (p.length < 2) return null;
              const d = p
                .map((coord, idx) => {
                  const pt = toPercent(coord);
                  return `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`;
                })
                .join(' ');
              return (
                <path
                  key={ep.color}
                  d={d}
                  fill="none"
                  stroke={ep.hex}
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={isColorComplete(ep) ? 0.95 : 0.72}
                />
              );
            })}

            {/* Endpoints */}
            {ENDPOINTS.map((ep) =>
              ep.cells.map((cell, ci) => {
                const pt = toPercent(cell);
                const solved = isColorComplete(ep);
                return (
                  <g key={`${ep.color}-${ci}`}>
                    {solved && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="7.4"
                        fill={ep.hex}
                        opacity="0.2"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="5.2"
                      fill={ep.hex}
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="1.9"
                      fill="#07080A"
                    />
                  </g>
                );
              })
            )}
          </svg>
        </div>
      </div>

      {/* Status Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-[#F4F1EA]/[0.08] pt-3.5 font-mono text-[10px] tracking-[0.14em] uppercase">
        <span className="text-[#9A9890]">
          {allSolved ? (
            <span className="inline-flex items-center gap-1.5 text-[#68B684]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              All Pairs Linked
            </span>
          ) : (
            `Drag to connect matching dots`
          )}
        </span>
        <span className="text-[#D4B483] tabular-nums">
          {completedCount} / {ENDPOINTS.length} Pairs
        </span>
      </div>
      <p className="mt-2 text-center text-[11px] font-light text-[#66645E]">
        Browser demo illustrating orthogonal path linking (not an app screenshot).
      </p>
    </div>
  );
}
