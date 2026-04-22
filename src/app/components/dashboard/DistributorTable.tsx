import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';

type SortKey = 'health_score' | 'distributor_name' | 'fill_rate_percent' | 'overdue_days' | 'open_alerts_count';

export function DistributorTable({ compact = false }: { compact?: boolean }) {
  const { filteredDistributors, selectedDistributor, setSelectedDistributor } = useApp();
  const [sortKey, setSortKey] = useState<SortKey>('health_score');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const cols = '28px 36px 1fr 40px 32px 28px';
  const rightInset = 14; // leave room for overlay scrollbars (macOS)

  const sorted = [...filteredDistributors].sort((a, b) => {
    const av = a[sortKey] as string | number;
    const bv = b[sortKey] as string | number;
    const mul = sortDir === 'asc' ? 1 : -1;
    return (av < bv ? -1 : av > bv ? 1 : 0) * mul;
  });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const SortIcon = ({ k }: { k: SortKey }) => (
    <span className="inline-flex flex-col ml-1">
      <ChevronUp className={`w-2.5 h-2.5 -mb-0.5 ${sortKey === k && sortDir === 'asc' ? 'text-[#111827]' : 'text-[#D1D5DB]'}`} />
      <ChevronDown className={`w-2.5 h-2.5 ${sortKey === k && sortDir === 'desc' ? 'text-[#111827]' : 'text-[#D1D5DB]'}`} />
    </span>
  );

  const scoreColor = (s: number) => s >= 75 ? 'text-[#15803D]' : s >= 45 ? 'text-[#B45309]' : 'text-[#DC2626]';
  const fillColor = (f: number) => f < 75 ? 'text-[#DC2626]' : f < 85 ? 'text-[#B45309]' : 'text-[#374151]';
  const dsoColor = (d: number) => d > 45 ? 'text-[#DC2626]' : d > 30 ? 'text-[#B45309]' : 'text-[#374151]';

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#E5E7EB] shrink-0 bg-[#F9FAFB]">
        <span className="text-[11px] font-semibold text-[#6B7280] uppercase tracking-wide">
          Distributors ({sorted.length})
        </span>
      </div>

      {/* Table header */}
      <div className="grid border-b border-[#E5E7EB] shrink-0 bg-[#F9FAFB]"
           style={{ gridTemplateColumns: cols, paddingRight: rightInset }}>
        <div className="px-2 py-1.5 text-[10px] font-semibold text-[#9CA3AF] uppercase">#</div>
        <button className="px-1 py-1.5 text-left text-[10px] font-semibold text-[#9CA3AF] uppercase flex items-center hover:text-[#111827]" onClick={() => toggleSort('health_score')}>
          Sc<SortIcon k="health_score" />
        </button>
        <button className="px-2 py-1.5 text-left text-[10px] font-semibold text-[#9CA3AF] uppercase flex items-center hover:text-[#111827]" onClick={() => toggleSort('distributor_name')}>
          Name<SortIcon k="distributor_name" />
        </button>
        <button className="px-1 py-1.5 text-left text-[10px] font-semibold text-[#9CA3AF] uppercase flex items-center hover:text-[#111827]" onClick={() => toggleSort('fill_rate_percent')}>
          Fill<SortIcon k="fill_rate_percent" />
        </button>
        <button className="px-1 py-1.5 text-left text-[10px] font-semibold text-[#9CA3AF] uppercase flex items-center hover:text-[#111827]" onClick={() => toggleSort('overdue_days')}>
          DSO<SortIcon k="overdue_days" />
        </button>
        <div className="px-1 py-1.5" />
      </div>

      {/* Rows */}
      <div
        className="flex-1 overflow-y-auto"
        style={{
          scrollbarGutter: 'stable',
          paddingRight: rightInset,
        }}
      >
        {sorted.map((d, idx) => {
          const isSelected = selectedDistributor?.id === d.id;

          return (
            <button
              key={d.id}
              onClick={() => setSelectedDistributor(d)}
              className={`w-full text-left grid items-center border-b border-[#F3F4F6] hover:bg-[#F9FAFB] transition-colors ${
                isSelected ? 'bg-[#F3F4F6] border-l-2 border-l-[#1A2332]' : 'border-l-2 border-l-transparent'
              }`}
              style={{ gridTemplateColumns: cols, paddingRight: rightInset }}
            >
              <div className="px-2 py-2 text-[10px] text-[#9CA3AF]">{idx + 1}</div>

              <div className="px-1 py-2">
                <span className={`text-[11px] font-semibold ${scoreColor(d.health_score)}`}>
                  {d.health_score}
                </span>
              </div>

              <div className="px-2 py-2 min-w-0">
                <div className={`text-xs font-medium truncate ${isSelected ? 'text-[#111827]' : 'text-[#374151]'}`}>
                  {d.distributor_name}
                </div>
                <div className="text-[10px] text-[#9CA3AF] truncate">{d.territory}</div>
              </div>

              <div className={`px-1 py-2 text-[11px] font-medium ${fillColor(d.fill_rate_percent)}`}>
                {d.fill_rate_percent}%
              </div>

              <div className={`px-1 py-2 text-[11px] font-medium ${dsoColor(d.overdue_days)}`}>
                {d.overdue_days}d
              </div>

              <div className="px-1 py-2 flex justify-end pr-1 mr-1">
                {d.open_alerts_count > 0 && (
                  <span className={`text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center ${
                    d.status === 'At Risk' ? 'bg-[#DC2626] text-white' : 'bg-[#B45309] text-white'
                  }`}>
                    {d.open_alerts_count}
                  </span>
                )}
              </div>
            </button>
          );
        })}

        {sorted.length === 0 && (
          <div className="py-12 text-center text-sm text-[#9CA3AF]">No distributors match filters</div>
        )}
      </div>
    </div>
  );
}
