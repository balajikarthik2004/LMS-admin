interface GaugeProps {
  value: number;
  target?: number;
  size?: number;
  label: string;
  caption?: string;
}

/** Three-quarter radial dial showing progress against a target. */
export function Gauge({ value, target, size = 168, label, caption }: GaugeProps) {
  const thickness = 12;
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const track = circumference * 0.75;
  const filled = track * Math.min(Math.max(value, 0) / 100, 1);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size * 0.86 }}>
        <svg
          width={size}
          height={size}
          className="absolute left-0 top-0"
          role="img"
          aria-label={`${label}: ${value} percent`}
        >
          <g transform={`rotate(135 ${size / 2} ${size / 2})`}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#ece7e5"
              strokeWidth={thickness}
              strokeLinecap="round"
              strokeDasharray={`${track} ${circumference}`}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#d97757"
              strokeWidth={thickness}
              strokeLinecap="round"
              strokeDasharray={`${filled} ${circumference}`}
              className="transition-[stroke-dasharray] duration-1000 ease-out"
            />
            {typeof target === 'number' ? (
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="#446645"
                strokeWidth={thickness + 5}
                strokeDasharray={`2.5 ${circumference}`}
                strokeDashoffset={-track * (target / 100)}
              />
            ) : null}
          </g>
        </svg>
        <div className="absolute inset-x-0 top-[44%] -translate-y-1/2 text-center">
          <p className="tnum font-display-sm text-display-sm text-on-surface">{value}%</p>
          <p className="text-[12px] text-secondary">{label}</p>
        </div>
      </div>
      {caption ? <p className="mt-md text-center text-[12px] text-secondary">{caption}</p> : null}
    </div>
  );
}
