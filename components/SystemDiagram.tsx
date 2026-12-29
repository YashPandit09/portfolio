import type { Diagram, DiagramNode } from '@/data/diagrams';

// Renders a data/diagrams.ts spec as an SVG. Colours come from CSS (see .diagram in
// globals.css), so it follows the theme. Arrows run between node edges: same column
// goes straight up or down, otherwise horizontally with one elbow between the columns.

const W = 320;
const H = 180;
const NODE_H = 20;
const CHAR_W = 5.1; // Geist Mono at the 8.5px label size
const PAD_X = 6;

type Placed = DiagramNode & { w: number };

const widthOf = (label: string) => Math.max(56, label.length * CHAR_W + PAD_X * 2);

function route(a: Placed, b: Placed) {
  const half = NODE_H / 2;
  const s = 3.5; // arrowhead size
  if (a.x === b.x) {
    const down = b.y > a.y;
    const y1 = a.y + (down ? half : -half);
    const y2 = b.y + (down ? -half : half);
    const tip = down ? -s : s;
    return { d: `M${a.x} ${y1}V${y2}`, arrow: `M${b.x - s} ${y2 + tip}L${b.x} ${y2}L${b.x + s} ${y2 + tip}` };
  }
  const right = b.x > a.x;
  const x1 = a.x + (right ? a.w / 2 : -a.w / 2);
  const x2 = b.x + (right ? -b.w / 2 : b.w / 2);
  const mid = (a.x + b.x) / 2;
  const d = a.y === b.y ? `M${x1} ${a.y}H${x2}` : `M${x1} ${a.y}H${mid}V${b.y}H${x2}`;
  const tip = right ? -s : s;
  return { d, arrow: `M${x2 + tip} ${b.y - s}L${x2} ${b.y}L${x2 + tip} ${b.y + s}` };
}

/** Plain-language summary of the arrows, for screen readers. */
export function describe(diagram: Diagram) {
  const label = new Map(diagram.nodes.map((n) => [n.id, n.label]));
  return diagram.edges.map(([from, to]) => `${label.get(from)} to ${label.get(to)}`).join('; ');
}

export default function SystemDiagram({ diagram, label }: { diagram: Diagram; label?: string }) {
  const nodes = new Map<string, Placed>(diagram.nodes.map((n) => [n.id, { ...n, w: widthOf(n.label) }]));

  return (
    <svg
      className="diagram"
      viewBox={`0 0 ${W} ${H}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <g>
        {diagram.edges.map(([from, to], i) => {
          const { d, arrow } = route(nodes.get(from)!, nodes.get(to)!);
          return (
            <g key={`${from}-${to}`} style={{ '--i': i } as React.CSSProperties}>
              <path className="edge" d={d} />
              <path className="edge-flow" d={d} />
              <path className="edge-arrow" d={arrow} />
            </g>
          );
        })}
      </g>
      {[...nodes.values()].map((n) => {
        const x = n.x - n.w / 2;
        const y = n.y - NODE_H / 2;
        return (
          <g key={n.id} className={`node node-${n.kind ?? 'plain'}`}>
            {n.stacked && (
              <>
                <rect className="node-ghost" x={x + 6} y={y - 6} width={n.w} height={NODE_H} rx={4} />
                <rect className="node-ghost" x={x + 3} y={y - 3} width={n.w} height={NODE_H} rx={4} />
              </>
            )}
            <rect x={x} y={y} width={n.w} height={NODE_H} rx={4} />
            {n.kind === 'store' && <path className="node-rule" d={`M${x} ${y + 5}H${x + n.w}`} />}
            <text x={n.x} y={n.kind === 'store' ? n.y + 2 : n.y}>{n.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
