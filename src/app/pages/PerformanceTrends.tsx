import { TrendsSection } from '../components/dashboard/TrendsSection';
import { weeklyHealthByTerritory } from '../data/chartData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#111827] text-white text-xs px-2.5 py-2 rounded shadow-xl">
      <p className="text-[#9CA3AF] mb-1">{label}</p>
      <p>Health Score: <strong>{payload[0].value}</strong></p>
    </div>
  );
};

export function PerformanceTrends() {
  return (
    <div className="px-5 py-4">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-sm font-semibold text-[#111827]">Performance Trends</h1>
        <p className="text-[11px] text-[#6B7280] mt-0.5">West Maharashtra · 30-day view · Data as of 22 Apr 2026</p>
      </div>

      {/* Territory Health Comparison */}
      <div className="bg-white border border-[#E5E7EB] rounded p-4 mb-3">
        <h3 className="text-[11px] font-semibold text-[#374151] mb-3">Health Score by Territory — Current</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyHealthByTerritory} margin={{ top: 0, right: 10, bottom: 40, left: -15 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis
              dataKey="territory"
              tick={{ fontSize: 10, fill: '#9CA3AF' }}
              angle={-30}
              textAnchor="end"
              interval={0}
            />
            <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} domain={[40, 90]} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="score" name="Health Score" radius={[2, 2, 0, 0]}>
              {weeklyHealthByTerritory.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.score >= 75 ? '#374151' : entry.score >= 60 ? '#9CA3AF' : '#DC2626'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex gap-4 mt-1 justify-center">
          {[
            { color: '#374151', label: '75+ Healthy' },
            { color: '#9CA3AF', label: '60–74 Watch' },
            { color: '#DC2626', label: '<60 At Risk' },
          ].map(l => (
            <div key={l.label} className="flex items-center gap-1.5">
              <span className="w-3 h-2 inline-block" style={{ background: l.color }} />
              <span className="text-[10px] text-[#6B7280]">{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Trend charts */}
      <TrendsSection />
    </div>
  );
}