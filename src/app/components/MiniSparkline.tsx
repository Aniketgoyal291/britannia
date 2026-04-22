import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { TrendDirection } from '../data/distributors';

interface Props {
  data: number[];
  trend: TrendDirection;
  height?: number;
}

const trendColor: Record<TrendDirection, string> = {
  declining: '#DC2626',
  stable: '#9CA3AF',
  improving: '#374151',
};

export function MiniSparkline({ data, trend, height = 30 }: Props) {
  const chartData = data.map((v, i) => ({ v, i }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={chartData} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
        <Line
          type="monotone"
          dataKey="v"
          stroke={trendColor[trend]}
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}