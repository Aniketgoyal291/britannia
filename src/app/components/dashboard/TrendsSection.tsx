import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, Area, AreaChart
} from 'recharts';
import { healthScoreTrend, atRiskTrend, fillRateTrend, outletActivationTrend, overdueBucketTrend } from '../../data/chartData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#111827] text-white text-xs px-2.5 py-2 rounded shadow-xl">
      <p className="text-[#9CA3AF] mb-1">{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span>{p.name}: <strong>{typeof p.value === 'number' ? p.value.toFixed(0) : p.value}</strong></span>
        </div>
      ))}
    </div>
  );
};

const xTickFormatter = (val: string, idx: number) => idx % 5 === 0 ? val : '';

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded border border-[#E5E7EB] p-4">
      <p className="text-xs font-semibold text-[#374151] mb-4">{title}</p>
      {children}
    </div>
  );
}

export function TrendsSection() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <ChartCard title="Avg Health Score — 30-Day">
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={healthScoreTrend} margin={{ top: 0, right: 4, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="healthGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#374151" stopOpacity={0.1} />
                <stop offset="100%" stopColor="#374151" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9CA3AF' }} tickFormatter={xTickFormatter} />
            <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} domain={[55, 80]} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="avgScore" name="Avg Score" stroke="#374151" fill="url(#healthGrad)" strokeWidth={1.5} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="At-Risk Distributor Count — 30-Day">
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={atRiskTrend} margin={{ top: 0, right: 4, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DC2626" stopOpacity={0.1} />
                <stop offset="100%" stopColor="#DC2626" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9CA3AF' }} tickFormatter={xTickFormatter} />
            <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} domain={[0, 20]} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="count" name="At Risk" stroke="#DC2626" fill="url(#riskGrad)" strokeWidth={1.5} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Fill Rate Issues — 30 Days">
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={fillRateTrend} margin={{ top: 0, right: 4, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9CA3AF' }} tickFormatter={xTickFormatter} />
            <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 10, color: '#9CA3AF' }} />
            <Line type="monotone" dataKey="critical" name="Critical (<75%)" stroke="#DC2626" strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="watch" name="Watch (75–85%)" stroke="#9CA3AF" strokeWidth={1.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Outlet Activation % — 30-Day">
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={outletActivationTrend} margin={{ top: 0, right: 4, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="outletGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#374151" stopOpacity={0.1} />
                <stop offset="100%" stopColor="#374151" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9CA3AF' }} tickFormatter={xTickFormatter} />
            <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} domain={[65, 90]} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="activationPct" name="Activation %" stroke="#374151" fill="url(#outletGrad)" strokeWidth={1.5} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="col-span-2">
        <ChartCard title="Overdue Bucket Distribution — 30-Day">
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={overdueBucketTrend} margin={{ top: 0, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9CA3AF' }} tickFormatter={xTickFormatter} />
              <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 10, color: '#9CA3AF' }} />
              <Area type="monotone" dataKey="under30" name="<30 days" stroke="#374151" fill="#F3F4F6" strokeWidth={1.5} dot={false} fillOpacity={0.5} />
              <Area type="monotone" dataKey="thirtyToSixty" name="30–60 days" stroke="#B45309" fill="#FEF3C7" strokeWidth={1.5} dot={false} fillOpacity={0.3} />
              <Area type="monotone" dataKey="over60" name=">60 days" stroke="#DC2626" fill="#FEE2E2" strokeWidth={1.5} dot={false} fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
