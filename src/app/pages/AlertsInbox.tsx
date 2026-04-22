import { useState } from 'react';
import { AlertType, alertTypeLabels, alerts as allAlerts } from '../data/alerts';
import { AlertsSection } from '../components/dashboard/AlertsSection';

const tabs: { key: AlertType | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'fill_rate', label: 'Fill Rate' },
  { key: 'overdue', label: 'Overdue' },
  { key: 'ps_mismatch', label: 'P/S Mismatch' },
  { key: 'inactive_outlets', label: 'Outlet Coverage' },
  { key: 'non_moving_sku', label: 'Non-Moving SKU' },
  { key: 'repeat_stockout', label: 'Stockout' },
];

export function AlertsInbox() {
  const [activeTab, setActiveTab] = useState<AlertType | 'all'>('all');
  const unread = allAlerts.filter(a => !a.is_read).length;
  const critical = allAlerts.filter(a => a.severity === 'Critical').length;
  const high = allAlerts.filter(a => a.severity === 'High').length;

  return (
    <div className="px-5 py-4">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-sm font-semibold text-[#111827]">Alerts Inbox</h1>
        <p className="text-[11px] text-[#6B7280] mt-0.5">
          {allAlerts.length} alerts total
          {' · '}
          <span className="text-[#DC2626] font-medium">{critical} critical</span>
          {' · '}
          <span className="text-[#B45309] font-medium">{high} high</span>
          {' · '}
          <span className="font-medium">{unread} unread</span>
        </p>
      </div>

      {/* Summary row */}
      <div className="flex gap-3 mb-4">
        {[
          { label: 'Critical', count: critical, color: 'text-[#DC2626]' },
          { label: 'High', count: high, color: 'text-[#B45309]' },
          { label: 'Unread', count: unread, color: 'text-[#374151]' },
        ].map(c => (
          <div key={c.label} className="bg-white border border-[#E5E7EB] rounded px-4 py-2 flex items-center gap-2.5">
            <span className={`text-lg font-semibold ${c.color}`}>{c.count}</span>
            <span className="text-[11px] text-[#6B7280]">{c.label}</span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-0 mb-3 border-b border-[#E5E7EB]">
        {tabs.map(t => {
          const count = t.key === 'all' ? allAlerts.length : allAlerts.filter(a => a.type === t.key).length;
          return (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-3 py-1.5 text-xs font-medium border-b-2 transition -mb-px ${
                activeTab === t.key
                  ? 'border-[#111827] text-[#111827]'
                  : 'border-transparent text-[#6B7280] hover:text-[#374151]'
              }`}
            >
              {t.label} <span className="text-[#9CA3AF]">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Alert groups */}
      <AlertsSection />
    </div>
  );
}