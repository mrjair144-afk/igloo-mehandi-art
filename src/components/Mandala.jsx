// Decorative line art only. It is not presented as customer work.
const ring = (count, path) =>
  Array.from({ length: count }, (_, i) => (
    <path key={i} d={path} transform={`rotate(${(360 / count) * i} 100 100)`} />
  ));

export default function Mandala({ className = '' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden="true">
      <circle cx="100" cy="100" r="12" />
      <circle cx="100" cy="100" r="17" />
      <circle cx="100" cy="100" r="42" />
      <circle cx="100" cy="100" r="68" strokeDasharray="1 4" strokeWidth="2" />
      {ring(8, 'M100 83 C88 72 92 62 100 58 C108 62 112 72 100 83Z')}
      {ring(16, 'M100 58 C91 48 94 40 100 34 C106 40 109 48 100 58Z')}
      {ring(24, 'M89 17 Q100 -1 111 17 Q100 26 89 17Z')}
    </svg>
  );
}
