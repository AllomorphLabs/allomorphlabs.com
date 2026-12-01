/**
 * The main conditions' base world (research repo: sim/worlds.py, ring()), drawn by hand:
 * four places on a ring with feeding at the well, two interchangeable agents, and four objects,
 * two of which (the bead and the pin) have identical roles. The dashed line is the mirror through
 * the well and the ford, which swaps the meadow and the tower.
 */
const CX = 220
const CY = 156
const R = 92
const PLACES = [
  { name: 'well', x: CX, y: CY - R, note: 'agents eat here', dx: -16, anchor: 'end' },
  { name: 'meadow', x: CX + R, y: CY, dx: 14, anchor: 'start' },
  { name: 'ford', x: CX, y: CY + R, dy: 26 },
  { name: 'tower', x: CX - R, y: CY, dx: -14, anchor: 'end' },
]

function Pill({ x, y, label, twin }) {
  const w = label.length * 7.4 + 22
  return (
    <g className={twin ? 'world__object ring__twin-object' : 'world__object'}>
      <rect x={x - w / 2} y={y - 10} width={w} height="20" rx="10" />
      <text x={x} y={y + 4} textAnchor="middle">{label}</text>
    </g>
  )
}

export function RingWorld() {
  return (
    <figure className="world ring">
      <svg viewBox="0 0 440 300" className="world__svg" role="img"
        aria-label="Four places on a ring: the well, the meadow, the ford and the tower. Agents eat at the well. A mirror line through the well and the ford swaps the meadow and the tower. Two twin agents, A and B. Four objects: a jar that breaks when dropped, a pear that can be eaten, and a bead and a pin with identical roles.">
        <circle cx={CX} cy={CY} r={R} className="ring__path" />
        <line x1={CX} x2={CX} y1={CY - R - 34} y2={CY + R + 34} className="ring__mirror" />
        <text x={CX} y={CY - R - 40} textAnchor="middle" className="ring__mirror-label">mirror</text>
        {PLACES.map((p) => (
          <g key={p.name}>
            <circle cx={p.x} cy={p.y} r="8" className={p.note ? 'world__place ring__feed' : 'world__place'} />
            <text x={p.x + (p.dx ?? 0)} y={p.y + (p.dy ?? 5)} textAnchor={p.anchor ?? 'middle'}
              className="world__label">{p.name}</text>
            {p.note && (
              <text x={p.x + 16} y={p.y + 4} className="ring__note">{p.note}</text>
            )}
          </g>
        ))}
        <g className="world__agent world__agent--a">
          <rect x={CX + 34} y={CY - 62} width="40" height="22" rx="5" />
          <text x={CX + 54} y={CY - 47} textAnchor="middle" className="world__agent-name">A</text>
        </g>
        <g className="world__agent world__agent--b">
          <rect x={CX - 74} y={CY - 62} width="40" height="22" rx="5" />
          <text x={CX - 54} y={CY - 47} textAnchor="middle" className="world__agent-name">B</text>
        </g>
        <Pill x={CX} y={CY - 18} label="jar · breaks" />
        <Pill x={CX} y={CY + 12} label="pear · edible" />
        <Pill x={CX + 44} y={CY + 50} label="bead" twin />
        <Pill x={CX - 44} y={CY + 50} label="pin" twin />
      </svg>
    </figure>
  )
}
