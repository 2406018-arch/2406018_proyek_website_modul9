// Garis kontur ala peta topografi (dekorasi latar)
export function Contours({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 800"
      fill="none"
      aria-hidden
      className={className}
    >
      {Array.from({ length: 11 }).map((_, i) => (
        <ellipse
          key={i}
          cx="400"
          cy="400"
          rx={50 + i * 36}
          ry={34 + i * 30}
          transform={`rotate(${-24 + i * 5} 400 400)`}
          stroke="currentColor"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}
