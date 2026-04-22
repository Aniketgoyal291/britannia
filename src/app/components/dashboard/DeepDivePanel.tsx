import { MapPin, TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';
import { Distributor } from '../../data/distributors';
import { MiniSparkline } from '../MiniSparkline';
import { StatusBadge } from '../StatusBadge';

interface MetricRowProps {
  label: string;
  value: string | number;
  unit?: string;
  status?: 'good' | 'warn' | 'bad' | 'neutral';
}

function MetricRow({ label, value, unit, status = 'neutral' }: MetricRowProps) {
  const color = {
    good: 'text-[#15803D]',
    warn: 'text-[#B45309]',
    bad: 'text-[#DC2626]',
    neutral: 'text-[#111827]',
  }[status];
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-[#F3F4F6] last:border-0">
      <span className="text-[11px] text-[#6B7280]">{label}</span>
      <span className={`text-[11px] font-semibold ${color}`}>{value}{unit}</span>
    </div>
  );
}

function SectionLabel({ label }: { label: string }) {
  return (
    <div className="text-[9px] font-semibold text-[#9CA3AF] uppercase tracking-wide pt-2 pb-0.5">{label}</div>
  );
}

interface Props {
  distributor: Distributor | null;
}

export function DeepDivePanel({ distributor: d }: Props) {
  if (!d) {
    return (
      <div className="h-full flex items-center justify-center text-sm text-[#9CA3AF]">
        <div className="text-center">
          <div className="w-10 h-10 rounded-full bg-[#F3F4F6] flex items-center justify-center mx-auto mb-3">
            <Info className="w-4 h-4 text-[#D1D5DB]" />
          </div>
          <p>Select a distributor to view details</p>
        </div>
      </div>
    );
  }

  const fillStatus = d.fill_rate_percent < 75 ? 'bad' : d.fill_rate_percent < 85 ? 'warn' : 'good';
  const overdueStatus = d.overdue_days > 45 ? 'bad' : d.overdue_days > 30 ? 'warn' : 'good';
  const psStatus = d.ps_gap_percent > 15 ? 'bad' : d.ps_gap_percent > 8 ? 'warn' : 'good';
  const outletPct = Math.round((d.active_outlets / d.target_outlets) * 100);
  const outletStatus = outletPct < 70 ? 'bad' : outletPct < 85 ? 'warn' : 'good';

  const TrendIcon = d.trend_direction === 'declining' ? TrendingDown : d.trend_direction === 'improving' ? TrendingUp : Minus;
  const trendColor = d.trend_direction === 'declining' ? 'text-[#DC2626]' : d.trend_direction === 'improving' ? 'text-[#15803D]' : 'text-[#B45309]';
  const trendLabel = d.trend_direction === 'declining' ? 'Declining' : d.trend_direction === 'improving' ? 'Improving' : 'Stable';

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="px-3 py-2.5 border-b border-[#E5E7EB] bg-white sticky top-0 z-10">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-[#111827] leading-tight truncate">{d.distributor_name}</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3 h-3 text-[#9CA3AF] shrink-0" />
              <span className="text-[11px] text-[#6B7280] truncate">{d.territory} · {d.city_cluster}</span>
            </div>
          </div>
          <StatusBadge status={d.status} size="xs" />
        </div>
      </div>

      <div className="px-3 py-2.5 space-y-3">
        {/* Trend row */}
        <div className="flex items-center gap-3 border border-[#E5E7EB] rounded p-2.5 bg-[#F9FAFB]">
          <div className="shrink-0 text-center">
            <div className={`text-xl font-semibold ${d.health_score >= 75 ? 'text-[#15803D]' : d.health_score >= 45 ? 'text-[#B45309]' : 'text-[#DC2626]'}`}>
              {d.health_score}
            </div>
            <p className="text-[9px] text-[#9CA3AF] mt-0.5">Health</p>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1 mb-1">
              <TrendIcon className={`w-3 h-3 ${trendColor}`} />
              <span className={`text-[11px] font-medium ${trendColor}`}>{trendLabel}</span>
              <span className="text-[10px] text-[#9CA3AF]">— 30-day</span>
            </div>
            <div className="h-[36px]">
              <MiniSparkline data={d.trend_30d} trend={d.trend_direction} height={36} />
            </div>
            <p className="text-[10px] text-[#6B7280] mt-1 leading-relaxed">{d.score_change_reason}</p>
          </div>
        </div>

        {/* Metrics */}
        <div className="bg-white border border-[#E5E7EB] rounded px-3">
          <SectionLabel label="Sales Performance" />
          <MetricRow label="Primary Sales MTD" value={`₹${d.primary_sales_mtd.toFixed(1)}L`} />
          <MetricRow label="Secondary Sales MTD" value={`₹${d.secondary_sales_mtd.toFixed(1)}L`} />
          <MetricRow label="P/S Gap" value={d.ps_gap_percent} unit="%" status={psStatus} />
          <MetricRow label="Fill Rate" value={d.fill_rate_percent} unit="%" status={fillStatus} />
          <SectionLabel label="Collections" />
          <MetricRow label="Overdue / DSO" value={d.overdue_days} unit=" days" status={overdueStatus} />
          <SectionLabel label="Outlet Coverage" />
          <MetricRow label="Active Outlets" value={`${d.active_outlets} / ${d.target_outlets}`} status={outletStatus} />
          <MetricRow label="Coverage" value={outletPct} unit="%" status={outletStatus} />
          <MetricRow label="Strike Rate" value={d.strike_rate_percent} unit="%" status={d.strike_rate_percent < 55 ? 'bad' : d.strike_rate_percent < 70 ? 'warn' : 'good'} />
          <SectionLabel label="SKU Health" />
          <MetricRow label="Non-Moving SKUs" value={d.non_moving_sku_count} status={d.non_moving_sku_count > 12 ? 'bad' : d.non_moving_sku_count > 6 ? 'warn' : 'good'} />
          <MetricRow label="Stockout (30d)" value={d.stockout_incidents_30d} status={d.stockout_incidents_30d > 5 ? 'bad' : d.stockout_incidents_30d > 2 ? 'warn' : 'good'} />
          <MetricRow label="Last Order" value={`${d.last_order_days_ago}d ago`} status={d.last_order_days_ago > 7 ? 'bad' : d.last_order_days_ago > 4 ? 'warn' : 'good'} />
          <div className="pb-1">
            <MetricRow label="Last Action" value={d.last_action} />
          </div>
        </div>

        {/* Why Flagged */}
        {d.status !== 'Healthy' && (
          <div className="bg-white border border-[#E5E7EB] rounded px-3 py-2.5">
            <p className="text-[9px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Reason Flagged</p>
            <p className="text-[11px] text-[#374151] leading-relaxed">{d.flag_reason}</p>
          </div>
        )}

        {/* What if no action */}
        {d.status !== 'Healthy' && (
          <div className="bg-white border-l-4 border-l-[#DC2626] border border-[#E5E7EB] rounded px-3 py-2.5">
            <p className="text-[9px] font-semibold text-[#DC2626] uppercase tracking-wide mb-1">Risk if no action in 7 days</p>
            <p className="text-[11px] text-[#374151] leading-relaxed">{d.action_consequence}</p>
          </div>
        )}
      </div>
    </div>
  );
}