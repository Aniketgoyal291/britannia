import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Alert, AlertType, alertTypeLabels, alerts as allAlerts } from '../../data/alerts';

const severityColor: Record<string, string> = {
  Critical: 'text-[#DC2626]',
  High: 'text-[#B45309]',
  Medium: 'text-[#374151]',
};

function AlertCard({ alert: a }: { alert: Alert }) {
  return (
    <div className={`flex gap-3 py-2 border-b border-[#F3F4F6] last:border-0 ${a.is_read ? 'opacity-50' : ''}`}>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-0.5">
          <span className="text-[11px] font-medium text-[#111827] truncate">{a.distributor_name}</span>
          <span className={`text-[10px] font-semibold shrink-0 ${severityColor[a.severity]}`}>{a.severity}</span>
        </div>
        <p className="text-[11px] text-[#374151] leading-snug mb-1">{a.trigger}</p>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#9CA3AF]">{a.territory}</span>
          <span className="text-[10px] text-[#D1D5DB]">·</span>
          <span className="text-[10px] text-[#9CA3AF]">{a.created_date}</span>
          <span className="text-[10px] text-[#D1D5DB]">·</span>
          <span className="text-[10px] text-[#9CA3AF]">ETA: {a.eta_to_resolve}</span>
        </div>
      </div>
    </div>
  );
}

function AlertGroup({ type, alerts }: { type: AlertType; alerts: Alert[] }) {
  const [open, setOpen] = useState(type === 'fill_rate' || type === 'overdue');
  const critical = alerts.filter(a => a.severity === 'Critical').length;

  return (
    <div className="border border-[#E5E7EB] rounded overflow-hidden mb-1.5">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-3 py-2 bg-white hover:bg-[#F9FAFB] transition text-left"
      >
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-medium text-[#374151]">{alertTypeLabels[type]}</span>
          <span className="text-[10px] text-[#9CA3AF]">({alerts.length})</span>
          {critical > 0 && (
            <span className="text-[10px] font-semibold text-[#DC2626]">{critical} critical</span>
          )}
        </div>
        {open ? <ChevronUp className="w-3 h-3 text-[#9CA3AF]" /> : <ChevronDown className="w-3 h-3 text-[#9CA3AF]" />}
      </button>
      {open && (
        <div className="px-3 bg-[#F9FAFB] border-t border-[#E5E7EB]">
          {alerts.map(a => <AlertCard key={a.id} alert={a} />)}
        </div>
      )}
    </div>
  );
}

export function AlertsSection({ maxItems }: { maxItems?: number }) {
  const types: AlertType[] = ['fill_rate', 'overdue', 'ps_mismatch', 'inactive_outlets', 'non_moving_sku', 'repeat_stockout'];

  return (
    <div>
      {types.map(type => {
        const group = allAlerts.filter(a => a.type === type).slice(0, maxItems);
        if (group.length === 0) return null;
        return <AlertGroup key={type} type={type} alerts={group} />;
      })}
    </div>
  );
}