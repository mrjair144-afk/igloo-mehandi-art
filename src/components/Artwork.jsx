// Original line drawings used as placeholders until real photos are added.
const spin = (count, d, key) =>
  Array.from({ length: count }, (_, i) => (
    <path key={`${key}-${i}`} d={d} transform={`rotate(${(360 / count) * i} 100 100)`} />
  ));

const PAISLEY = 'M100 40C140 50 158 95 140 130C125 160 80 165 66 138C54 114 70 90 92 94C110 98 112 122 98 126C88 128 84 118 90 112';

const MOTIFS = {
  mandala: <>{spin(8, 'M100 84C86 70 90 58 100 52C110 58 114 70 100 84Z', 'a')}{spin(16, 'M100 52C90 40 94 30 100 24C106 30 110 40 100 52Z', 'b')}<circle cx="100" cy="100" r="14" /></>,
  lotus: <>{spin(6, 'M100 100C70 76 80 46 100 30C120 46 130 76 100 100Z', 'a')}{spin(12, 'M100 34C92 24 96 18 100 14C104 18 108 24 100 34Z', 'b')}<circle cx="100" cy="100" r="9" /></>,
  paisley: <><path d={PAISLEY} /><path d={PAISLEY} transform="translate(12 13) scale(0.86)" strokeDasharray="2 4" /><circle cx="94" cy="114" r="5" /></>,
  vine: <><path d="M45 180C110 150 50 115 105 95C160 75 110 45 155 20" />{[[72, 160], [78, 118], [112, 92], [132, 62], [138, 34]].map(([x, y], i) => (
    <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((r) => <path key={r} d="M0 0C-10 -8 -8 -20 0 -22C8 -20 10 -8 0 0Z" transform={`rotate(${r})`} />)}</g>
  ))}</>,
  foot: <><path d="M78 72C74 110 92 130 86 155C82 182 120 190 126 166C134 134 140 108 132 76C122 56 84 52 78 72Z" />{[[80, 45, 11], [100, 36, 8], [115, 39, 7], [127, 46, 6], [136, 56, 5]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}<g transform="translate(106 105) scale(0.42) translate(-100 -100)">{spin(8, 'M100 84C80 64 90 44 100 36C110 44 120 64 100 84Z', 'f')}</g></>,
  ring: <><circle cx="100" cy="118" r="46" /><circle cx="100" cy="118" r="38" strokeDasharray="2 4" /><path d="M100 30L118 52L100 74L82 52Z" />{[-60, -30, 30, 60].map((r) => <path key={r} d="M100 26C94 18 96 10 100 6C104 10 106 18 100 26Z" transform={`rotate(${r} 100 56)`} />)}</>,
};

export default function Artwork({ variant = 'mandala', label }) {
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" className="size-full bg-beige/50 text-brown/60"
      fill="none" stroke="currentColor" strokeWidth="1.3" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {MOTIFS[variant] ?? MOTIFS.mandala}
    </svg>
  );
}
