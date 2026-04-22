import { getKPISummary } from '../../data/distributors';

export function KPIStrip() {
  const kpi = getKPISummary();

  const tiles = [
    { label: 'Healthy', value: kpi.healthy, sub: 'No action needed', valueColor: 'text-[#15803D]' },
    { label: 'Watchlist', value: kpi.watch, sub: 'Monitor closely', valueColor: 'text-[#B45309]' },
    { label: 'At Risk', value: kpi.atRisk, sub: 'Immediate action', valueColor: 'text-[#DC2626]' },
    { label: 'Overdue >30d', value: kpi.overdue, sub: 'Collection risk', valueColor: 'text-[#DC2626]' },
    { label: 'Fill Rate Critical', value: kpi.fillCritical, sub: 'Below 75%', valueColor: 'text-[#B45309]' },
    { label: 'Low Coverage', value: kpi.inactiveOutletsSpike, sub: 'Below 70%', valueColor: 'text-[#B45309]' },
  ];

  return (
    <div className="grid grid-cols-6 gap-2.5">
      {tiles.map((tile) => (
        <div
          key={tile.label}
          className="bg-white border border-[#E5E7EB] rounded px-3 py-2 flex items-center gap-3"
        >
          <div className={`text-xl font-semibold shrink-0 ${tile.valueColor}`}>{tile.value}</div>
          <div className="min-w-0">
            <div className="text-[11px] text-[#111827] font-medium leading-tight truncate">{tile.label}</div>
            <div className="text-[10px] text-[#9CA3AF] leading-tight mt-0.5">{tile.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
}