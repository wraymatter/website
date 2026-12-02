// Hand-drawn line icons for WrayMatter. Diagram icons animate their strokes when revealed.

const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

export const STEP_ICONS: Record<string, string> = {
  search: `<svg ${S}><circle cx="10.5" cy="10.5" r="7"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6"/></svg>`,
  clipboard: `<svg ${S}><rect x="5.5" y="4.5" width="13" height="16.5" rx="2"/><rect x="9" y="2.5" width="6" height="3.5" rx="1"/><path d="M9 11h6M9 14.5h6M9 18h3.5"/></svg>`,
  layers: `<svg ${S}><path d="M12 3 3 7.5l9 4.5 9-4.5L12 3z"/><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5"/></svg>`,
  chart: `<svg ${S}><path d="M3.5 3.5v17h17"/><path d="m7.5 15 3.5-3.5 3 3 5-5.5"/><path d="M16 9h3v3"/></svg>`,
};

// Diagram icons: 88 wide. Paths use pathLength=100 so the draw animation is consistent.
const d = (w: number, h: number, body: string) => `<svg viewBox="0 0 ${w} ${h}" fill="none" aria-hidden="true">${body}</svg>`;
const p = (path: string) => `<path class="diagram-draw" pathLength="100" d="${path}"/>`;
const n = (cx: number, cy: number, r = 3, pulse = false) =>
  `<circle class="diagram-node${pulse ? ' diagram-pulse' : ''}" cx="${cx}" cy="${cy}" r="${r}"/>`;

export const DIAGRAMS: Record<string, string> = {
  radar: d(88, 48, p('M24 44a20 20 0 1 1 0-40 20 20 0 0 1 0 40z') + p('M24 34a10 10 0 1 1 0-20 10 10 0 0 1 0 20z') + p('M24 24 40 10') + n(24, 24) + n(36, 16, 3, true)),
  shield: d(88, 48, p('M24 3 42 9v13c0 11-8 19-18 23C14 41 6 33 6 22V9z') + p('M16 24l6 6 11-12') + n(24, 3, 2.5)),
  doc: d(88, 48, p('M10 3h20l10 10v32H10z') + p('M30 3v10h10M17 24h16M17 31h16M17 38h10') + n(46, 38, 3, true)),
  exit: d(88, 48, p('M6 6h24v36H6z') + p('M20 24h44M54 14l10 10-10 10') + n(20, 24) + n(64, 24, 3, true)),
  chip: d(88, 48, p('M14 10h24v28H14z') + p('M20 4v6M26 4v6M32 4v6M20 38v6M26 38v6M32 38v6M8 18h6M8 30h6M38 18h6M38 30h6') + n(26, 24, 4, true)),
  check: d(88, 48, p('M4 24h18l8-16 10 32 8-16h36') + n(4, 24) + n(84, 24, 3, true)),
  flow: d(88, 48, p('M6 10 62 24M6 38l56-14') + n(6, 10) + n(6, 38) + n(62, 24, 4, true)),
  grid: d(88, 64, p('M4 4h26v26H4zM38 4h26v26H38zM4 38h26v26H4zM38 38h26v26H38z') + n(51, 51, 4, true)),
  spark: d(88, 48, p('M24 2v16M24 30v16M2 24h16M30 24h16M9 9l9 9M30 30l9 9M39 9l-9 9M18 30l-9 9') + n(24, 24, 3, true)),
  cloud: d(88, 48, p('M18 40h40a12 12 0 0 0 0-24 18 18 0 0 0-34-2A13 13 0 0 0 18 40z') + n(30, 30) + n(44, 30) + n(58, 30, 3, true)),
  lines: d(88, 30, p('M4 6h56M4 15h56M4 24h56')),
  arrow: d(88, 24, p('M4 12h66M60 4l10 8-10 8') + n(6, 12) + n(32, 12) + n(66, 12, 3, true)),
  fan: d(88, 40, p('M8 20 62 6M8 20h54M8 20l54 14') + n(8, 20, 4) + n(62, 6) + n(62, 20) + n(62, 34, 3, true)),
  trend: d(88, 40, p('M6 34 26 22l14 6 28-22') + n(6, 34) + n(26, 22) + n(40, 28) + n(68, 6, 4, true)),
  funnel: d(88, 52, p('M4 4h60L42 48H26z') + n(34, 14) + n(34, 26) + n(34, 38, 3, true)),
  link: d(88, 20, p('M6 10h20M42 10h20M26 10l8-8 8 8-8 8z') + n(6, 10) + n(62, 10, 3, true)),
  cycle: d(88, 52, p('M50 12A20 20 0 1 0 54 30') + p('M40 6l10 6-8 9') + n(14, 28, 3, true)),
  dash: d(88, 16, p('M6 8h42')),
};
