import { useState } from 'react';
import { Search, Filter, Download, X, Bell } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { territories, asms } from '../../data/distributors';
import { alerts } from '../../data/alerts';

export function TopBar() {
  const { searchQuery, setSearchQuery, filters, setFilters } = useApp();
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const unread = alerts.filter(a => !a.is_read).length;

  const today = new Date(2026, 3, 22).toLocaleDateString('en-IN', {
    weekday: 'short', day: '2-digit', month: 'short', year: 'numeric'
  });

  const handleExport = () => {
    alert('Export to XLSX — available in production build.');
  };

  const clearFilters = () => setFilters({ status: '', territory: '', owner: '', riskType: '' });
  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <header className="fixed top-0 left-[200px] right-0 h-12 bg-white border-b border-[#E5E7EB] flex items-center px-4 gap-3 z-20">
      {/* Region + Date */}
      <div className="flex items-center gap-2.5 shrink-0">
        <span className="text-[13px] font-medium text-[#111827]">West Maharashtra</span>
        <span className="text-[#D1D5DB]">|</span>
        <span className="text-[11px] text-[#6B7280]">{today}</span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      <div className="w-56 relative">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF]" />
        <input
          type="text"
          placeholder="Search distributor or territory…"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#F9FAFB] border border-[#E5E7EB] rounded text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:border-[#374151] transition"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2">
            <X className="w-3.5 h-3.5 text-[#9CA3AF]" />
          </button>
        )}
      </div>

      {/* Filter */}
      <button
        onClick={() => setShowFilterPanel(v => !v)}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded border transition ${
          activeFilterCount > 0
            ? 'border-[#111827] bg-[#111827] text-white'
            : 'border-[#E5E7EB] text-[#6B7280] hover:border-[#9CA3AF] hover:text-[#111827]'
        }`}
      >
        <Filter className="w-3.5 h-3.5" />
        <span>Filter</span>
        {activeFilterCount > 0 && (
          <span className="bg-white/20 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {activeFilterCount}
          </span>
        )}
      </button>

      {/* Export */}
      <button
        onClick={handleExport}
        className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs border border-[#E5E7EB] text-[#6B7280] rounded hover:border-[#9CA3AF] hover:text-[#111827] transition"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Export</span>
      </button>

      {/* Bell */}
      <div className="relative">
        <button className="p-1.5 rounded border border-[#E5E7EB] text-[#6B7280] hover:border-[#9CA3AF] hover:text-[#111827] transition">
          <Bell className="w-3.5 h-3.5" />
        </button>
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 bg-[#DC2626] text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
            {unread}
          </span>
        )}
      </div>

      {/* User */}
      <div className="flex items-center gap-2 shrink-0 pl-2 border-l border-[#E5E7EB]">
        <div className="w-6 h-6 rounded-full bg-[#1A2332] flex items-center justify-center text-white text-[10px] font-semibold">
          RS
        </div>
        <div className="hidden md:block">
          <div className="text-[11px] font-medium text-[#111827] leading-tight">Rajesh Sinha</div>
          <div className="text-[10px] text-[#6B7280] leading-tight">RSM · West Maharashtra</div>
        </div>
      </div>

      {/* Filter Dropdown Panel */}
      {showFilterPanel && (
        <div className="absolute top-14 right-20 w-64 bg-white border border-[#E5E7EB] rounded shadow-lg p-4 z-50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-[#111827]">Filter</span>
            <button onClick={clearFilters} className="text-xs text-[#6B7280] hover:text-[#111827]">Clear</button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-[#6B7280] mb-1 block">Status</label>
              <select
                value={filters.status}
                onChange={e => setFilters({ ...filters, status: e.target.value })}
                className="w-full text-sm border border-[#E5E7EB] rounded px-2 py-1.5 bg-white text-[#111827] outline-none"
              >
                <option value="">All statuses</option>
                <option value="Healthy">Healthy</option>
                <option value="Watch">Watch</option>
                <option value="At Risk">At Risk</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-[#6B7280] mb-1 block">Territory</label>
              <select
                value={filters.territory}
                onChange={e => setFilters({ ...filters, territory: e.target.value })}
                className="w-full text-sm border border-[#E5E7EB] rounded px-2 py-1.5 bg-white text-[#111827] outline-none"
              >
                <option value="">All territories</option>
                {territories.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-[#6B7280] mb-1 block">ASM</label>
              <select
                value={filters.owner}
                onChange={e => setFilters({ ...filters, owner: e.target.value })}
                className="w-full text-sm border border-[#E5E7EB] rounded px-2 py-1.5 bg-white text-[#111827] outline-none"
              >
                <option value="">All ASMs</option>
                {asms.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
          </div>
          <button
            onClick={() => setShowFilterPanel(false)}
            className="mt-4 w-full py-2 bg-[#111827] text-white text-sm rounded hover:bg-[#1F2937] transition"
          >
            Apply
          </button>
        </div>
      )}
    </header>
  );
}