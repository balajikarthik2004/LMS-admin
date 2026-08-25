import { heatColor } from './palette';

interface HeatmapProps {
  data: number[][];
  rowLabels: string[];
  colLabels: string[];
  title?: string;
}

/** Session intensity by weekday and hour bucket. */
export function Heatmap({ data, rowLabels, colLabels }: HeatmapProps) {
  const max = Math.max(...data.flat(), 1);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[560px]">
        <div className="grid grid-cols-[36px_repeat(12,1fr)] gap-1">
          <span />
          {colLabels.map((label) => (
            <span key={label} className="pb-1 text-center text-[10px] text-secondary">
              {label}
            </span>
          ))}
          {data.map((row, rowIndex) => (
            <Row
              key={rowLabels[rowIndex]}
              label={rowLabels[rowIndex]}
              row={row}
              colLabels={colLabels}
              max={max}
            />
          ))}
        </div>

        <div className="mt-lg flex items-center justify-end gap-sm">
          <span className="text-[11px] text-secondary">Fewer sessions</span>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((step) => (
            <span
              key={step}
              className="h-3 w-5 rounded-sm"
              style={{ backgroundColor: heatColor((step + 0.5) * (max / 8), max) }}
            />
          ))}
          <span className="text-[11px] text-secondary">More</span>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  row,
  colLabels,
  max,
}: {
  label: string;
  row: number[];
  colLabels: string[];
  max: number;
}) {
  return (
    <>
      <span className="flex items-center pr-sm text-[11px] font-medium text-secondary">{label}</span>
      {row.map((value, colIndex) => (
        <div
          key={colLabels[colIndex]}
          className="h-7 rounded-sm transition-transform duration-150 hover:scale-110 hover:ring-2 hover:ring-primary-container"
          style={{ backgroundColor: heatColor(value, max) }}
          title={`${label} ${colLabels[colIndex]} — ${value}% of peak`}
        />
      ))}
    </>
  );
}
