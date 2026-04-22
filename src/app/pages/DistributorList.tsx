import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Distributor } from '../data/distributors';
import { StatusBadge } from '../components/StatusBadge';
import { MiniSparkline } from '../components/MiniSparkline';
import { DeepDivePanel } from '../components/dashboard/DeepDivePanel';
import { ActionPanel } from '../components/dashboard/ActionPanel';

type SortKey = keyof Pick<Distributor, 'health_score' | 'distributor_name' | 'territory' | 'fill_rate_percent' | 'overdue_days' | 'ps_gap_percent' | 'strike_rate_percent' | 'open_alerts_count'>;

export function DistributorList() {
  const { filteredDistributors, selectedDistributor, setSelectedDistributor } = useApp();
  const [sortKey, setSortKey] = useState<SortKey>('health_score');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [showDetail, setShowDetail] = useState(false);

  const sorted = [...filteredDistributors].sort((a, b) => {
    const av = a[sortKey] as string | number;
    const bv = b[sortKey] as string | number;
    return (av < bv ? -1 : av > bv ? 1 : 0) * (sortDir === 'asc' ? 1 : -1);
  });

  const toggleSort = (k: SortKey) => {
    if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(k); setSortDir('asc'); }
  };

  const SortBtn = ({ k, label }: { k: SortKey; label: string }) => (
    <button
      onClick={() => toggleSort(k)}
      className="flex items-center gap-0.5 hover:text-[#111827] transition text-left"
    >
      {label}
      <span className="flex flex-col ml-0.5">
        <ChevronUp className={`w-2.5 h-2.5 -mb-0.5 ${sortKey === k && sortDir === 'asc' ? 'text-[#374151]' : 'text-[#D1D5DB]'}`} />
        <ChevronDown className={`w-2.5 h-2.5 ${sortKey === k && sortDir === 'desc' ? 'text-[#374151]' : 'text-[#D1D5DB]'}`} />
      </span>
    </button>
  );

  const handleRowClick = (d: Distributor) => {
    setSelectedDistributor(d);
    setShowDetail(true);
  };

  return (
    <div className="px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h1 className="text-sm font-semibold text-[#111827]">Distributor List</h1>
          <p className="text-[11px] text-[#6B7280] mt-0.5">{sorted.length} distributors · West Maharashtra</p>
        </div>
        {showDetail && (
          <button onClick={() => setShowDetail(false)} className="text-xs text-[#6B7280] hover:text-[#111827]">← Back to list</button>
        )}
      </div>

      {showDetail && selectedDistributor ? (
        <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 280px' }}>
          <div className="bg-white rounded border border-[#E5E7EB] overflow-hidden" style={{ height: 'calc(100vh - 168px)' }}>
            <DeepDivePanel distributor={selectedDistributor} />
          </div>
          <div className="bg-white rounded border border-[#E5E7EB] overflow-hidden" style={{ height: 'calc(100vh - 168px)' }}>
            <ActionPanel distributor={selectedDistributor} />
          </div>
        </div>
      ) : (
        <div className="bg-white rounded border border-[#E5E7EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                  <th className="px-3 py-2 text-left text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide w-10">#</th>
                  <th className="px-3 py-2 text-left text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">
                    <SortBtn k="distributor_name" label="Distributor" />
                  </th>
                  <th className="px-3 py-2 text-left text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">
                    <SortBtn k="territory" label="Territory" />
                  </th>
                  <th className="px-3 py-2 text-center text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">
                    <SortBtn k="health_score" label="Score" />
                  </th>
                  <th className="px-3 py-2 text-left text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">Status</th>
                  <th className="px-3 py-2 text-right text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">
                    <SortBtn k="fill_rate_percent" label="Fill Rate" />
                  </th>
                  <th className="px-3 py-2 text-right text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">
                    <SortBtn k="overdue_days" label="DSO" />
                  </th>
                  <th className="px-3 py-2 text-right text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">
                    <SortBtn k="ps_gap_percent" label="P/S Gap" />
                  </th>
                  <th className="px-3 py-2 text-right text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">Primary ₹L</th>
                  <th className="px-3 py-2 text-left text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">Trend</th>
                  <th className="px-3 py-2 text-left text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">Owner</th>
                  <th className="px-3 py-2 text-center text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">
                    <SortBtn k="open_alerts_count" label="Alerts" />
                  </th>
                  <th className="px-3 py-2 text-left text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wide">Last Flagged</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((d, idx) => {
                  const scoreColor = d.health_score >= 75 ? '#15803D' : d.health_score >= 45 ? '#B45309' : '#DC2626';
                  return (
                    <tr
                      key={d.id}
                      onClick={() => handleRowClick(d)}
                      className={`border-b border-[#F3F4F6] cursor-pointer hover:bg-[#F9FAFB] transition-colors ${
                        selectedDistributor?.id === d.id ? 'bg-[#F9FAFB]' : ''
                      }`}
                    >
                      <td className="px-3 py-2 text-[10px] text-[#9CA3AF]">{idx + 1}</td>
                      <td className="px-3 py-2">
                        <div className="text-[11px] font-medium text-[#111827]">{d.distributor_name}</div>
                        <div className="text-[10px] text-[#9CA3AF]">{d.city_cluster}</div>
                      </td>
                      <td className="px-3 py-2 text-[11px] text-[#6B7280]">{d.territory}</td>
                      <td className="px-3 py-2 text-center">
                        <span className="text-[11px] font-semibold" style={{ color: scoreColor }}>
                          {d.health_score}
                        </span>
                      </td>
                      <td className="px-3 py-2"><StatusBadge status={d.status} size="xs" /></td>
                      <td className={`px-3 py-2 text-right text-[11px] font-medium ${d.fill_rate_percent < 75 ? 'text-[#DC2626]' : d.fill_rate_percent < 85 ? 'text-[#B45309]' : 'text-[#374151]'}`}>
                        {d.fill_rate_percent}%
                      </td>
                      <td className={`px-3 py-2 text-right text-[11px] font-medium ${d.overdue_days > 45 ? 'text-[#DC2626]' : d.overdue_days > 30 ? 'text-[#B45309]' : 'text-[#6B7280]'}`}>
                        {d.overdue_days}d
                      </td>
                      <td className={`px-3 py-2 text-right text-[11px] font-medium ${d.ps_gap_percent > 15 ? 'text-[#DC2626]' : d.ps_gap_percent > 8 ? 'text-[#B45309]' : 'text-[#6B7280]'}`}>
                        {d.ps_gap_percent}%
                      </td>
                      <td className="px-3 py-2 text-right text-[11px] text-[#6B7280]">₹{d.primary_sales_mtd.toFixed(1)}L</td>
                      <td className="px-3 py-2 w-20">
                        <MiniSparkline data={d.trend_30d} trend={d.trend_direction} height={24} />
                      </td>
                      <td className="px-3 py-2 text-[11px] text-[#6B7280]">{d.recommended_owner}</td>
                      <td className="px-3 py-2 text-center">
                        {d.open_alerts_count > 0 ? (
                          <span className={`text-[10px] font-semibold ${d.status === 'At Risk' ? 'text-[#DC2626]' : 'text-[#B45309]'}`}>
                            {d.open_alerts_count}
                          </span>
                        ) : <span className="text-[#D1D5DB] text-xs">—</span>}
                      </td>
                      <td className="px-3 py-2 text-[10px] text-[#9CA3AF]">{d.last_issue_date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}