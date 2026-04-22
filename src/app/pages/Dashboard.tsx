import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { KPIStrip } from '../components/dashboard/KPIStrip';
import { DistributorTable } from '../components/dashboard/DistributorTable';
import { DeepDivePanel } from '../components/dashboard/DeepDivePanel';
import { ActionPanel } from '../components/dashboard/ActionPanel';
import { AlertsSection } from '../components/dashboard/AlertsSection';
import { TrendsSection } from '../components/dashboard/TrendsSection';
import { distributors } from '../data/distributors';
import { alerts } from '../data/alerts';

export function Dashboard() {
  const { selectedDistributor } = useApp();
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [trendsOpen, setTrendsOpen] = useState(false);

  const atRisk = distributors.filter(d => d.status === 'At Risk').length;
  const needAction = distributors.filter(d => d.status !== 'Healthy').length;
  const unreadAlerts = alerts.filter(a => !a.is_read).length;

  return (
    <div className="flex flex-col">

      {/* Page header */}
      <div className="px-5 py-2.5 bg-white border-b border-[#E5E7EB]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-sm font-semibold text-[#111827]">Distributor Action Console</h1>
            <p className="text-[11px] text-[#6B7280] mt-0.5">
              {distributors.length} distributors monitored
              {' · '}
              <span className="text-[#B45309] font-medium">{needAction} need action</span>
              {' · '}
              <span className="text-[#DC2626] font-medium">{atRisk} critical</span>
            </p>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-[#9CA3AF]">Data as of</div>
            <div className="text-[11px] font-medium text-[#374151]">22 Apr 2026, 08:15</div>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="px-5 py-2 bg-white border-b border-[#E5E7EB]">
        <KPIStrip />
      </div>

      {/* 3-column layout */}
      <div className="px-4 py-2.5 bg-[#F5F6F7]">
        <div
          className="grid gap-2.5 min-w-0"
          style={{
            gridTemplateColumns: '264px minmax(0, 1fr) 248px',
            height: 'calc(100vh - 278px)',
            minHeight: '380px',
          }}
        >
          {/* Left: Distributor Table */}
          <div className="bg-white rounded border border-[#E5E7EB] overflow-hidden flex flex-col min-w-0">
            <DistributorTable />
          </div>

          {/* Center: Deep Dive */}
          <div className="bg-white rounded border border-[#E5E7EB] overflow-hidden min-w-0">
            <DeepDivePanel distributor={selectedDistributor} />
          </div>

          {/* Right: Action Panel */}
          <div className="bg-white rounded border border-[#E5E7EB] overflow-hidden min-w-0">
            <ActionPanel distributor={selectedDistributor} />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-5 bg-white border-t border-[#E5E7EB]">
        <div className="flex items-center gap-4 h-8">
          {/* Alerts toggle */}
          <button
            onClick={() => { setAlertsOpen(v => !v); if (!alertsOpen) setTrendsOpen(false); }}
            className="flex items-center gap-1.5 h-full border-b-2 transition-colors text-xs"
            style={{ borderBottomColor: alertsOpen ? '#111827' : 'transparent' }}
          >
            <span className={`font-medium ${alertsOpen ? 'text-[#111827]' : 'text-[#6B7280]'}`}>Active Alerts</span>
            {unreadAlerts > 0 && (
              <span className="text-[10px] font-semibold text-[#DC2626]">{unreadAlerts} unread</span>
            )}
            <span className="text-[10px] text-[#9CA3AF]">· {alerts.length} total</span>
            {alertsOpen
              ? <ChevronUp className="w-3 h-3 text-[#9CA3AF]" />
              : <ChevronDown className="w-3 h-3 text-[#9CA3AF]" />}
          </button>

          <span className="text-[#E5E7EB] select-none">|</span>

          {/* Trends toggle */}
          <button
            onClick={() => { setTrendsOpen(v => !v); if (!trendsOpen) setAlertsOpen(false); }}
            className="flex items-center gap-1.5 h-full border-b-2 transition-colors text-xs"
            style={{ borderBottomColor: trendsOpen ? '#111827' : 'transparent' }}
          >
            <span className={`font-medium ${trendsOpen ? 'text-[#111827]' : 'text-[#6B7280]'}`}>Performance Trends</span>
            <span className="text-[10px] text-[#9CA3AF]">· 30-day view</span>
            {trendsOpen
              ? <ChevronUp className="w-3 h-3 text-[#9CA3AF]" />
              : <ChevronDown className="w-3 h-3 text-[#9CA3AF]" />}
          </button>

          <span className="ml-auto text-[10px] text-[#D1D5DB]">Britannia Industries · West Maharashtra · FY26 Q1</span>
        </div>
      </div>

      {/* Expandable panel */}
      {(alertsOpen || trendsOpen) && (
        <div className="border-t border-[#E5E7EB] bg-white overflow-y-auto" style={{ maxHeight: '260px' }}>
          <div className="px-5 py-3">
            {alertsOpen && <AlertsSection maxItems={3} />}
            {trendsOpen && <TrendsSection />}
          </div>
        </div>
      )}
    </div>
  );
}