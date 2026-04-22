import { useState } from 'react';
import { CheckSquare, Clock } from 'lucide-react';
import { actionQueueItems } from '../data/chartData';

type Priority = 'Critical' | 'High' | 'Medium';
type Filter = 'All' | Priority | 'Pending' | 'In Progress';

const priorityColor: Record<Priority, string> = {
  Critical: 'text-[#DC2626]',
  High: 'text-[#B45309]',
  Medium: 'text-[#374151]',
};

const priorityBorderLeft: Record<Priority, string> = {
  Critical: 'border-l-[#DC2626]',
  High: 'border-l-[#B45309]',
  Medium: 'border-l-[#9CA3AF]',
};

export function ActionQueue() {
  const [filter, setFilter] = useState<Filter>('All');
  const [completed, setCompleted] = useState<Set<number>>(new Set());

  const filtered = actionQueueItems.filter(item => {
    if (filter === 'All') return true;
    if (filter === 'Pending' || filter === 'In Progress') return item.status === filter;
    return item.priority === filter;
  });

  const stats = {
    total: actionQueueItems.length,
    critical: actionQueueItems.filter(i => i.priority === 'Critical').length,
    pending: actionQueueItems.filter(i => i.status === 'Pending').length,
    inProgress: actionQueueItems.filter(i => i.status === 'In Progress').length,
  };

  const filters: Filter[] = ['All', 'Critical', 'High', 'Medium', 'Pending', 'In Progress'];

  return (
    <div className="px-5 py-4">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-sm font-semibold text-[#111827]">Action Queue</h1>
        <p className="text-[11px] text-[#6B7280] mt-0.5">
          {stats.total} actions
          {' · '}
          <span className="text-[#DC2626] font-medium">{stats.critical} critical</span>
          {' · '}
          {stats.pending} pending
          {' · '}
          {stats.inProgress} in progress
        </p>
      </div>

      {/* Summary row */}
      <div className="flex gap-3 mb-4">
        {[
          { label: 'Total', value: stats.total, color: 'text-[#374151]' },
          { label: 'Critical', value: stats.critical, color: 'text-[#DC2626]' },
          { label: 'Pending', value: stats.pending, color: 'text-[#B45309]' },
          { label: 'In Progress', value: stats.inProgress, color: 'text-[#374151]' },
        ].map(c => (
          <div key={c.label} className="bg-white border border-[#E5E7EB] rounded px-4 py-2 flex items-center gap-2.5">
            <span className={`text-lg font-semibold ${c.color}`}>{c.value}</span>
            <span className="text-[11px] text-[#6B7280]">{c.label}</span>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-0 mb-3 flex-wrap border-b border-[#E5E7EB]">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-xs font-medium border-b-2 transition -mb-px ${
              filter === f
                ? 'border-[#111827] text-[#111827]'
                : 'border-transparent text-[#6B7280] hover:text-[#374151]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Actions list */}
      <div className="space-y-1.5">
        {filtered.map(item => {
          const p = item.priority as Priority;
          const isDone = completed.has(item.id);
          return (
            <div
              key={item.id}
              className={`bg-white rounded border border-[#E5E7EB] border-l-4 ${priorityBorderLeft[p]} px-4 py-2.5 flex items-start gap-4 ${isDone ? 'opacity-40' : ''}`}
            >
              {/* Priority */}
              <div className="shrink-0 pt-0.5 w-14">
                <span className={`text-[10px] font-semibold ${priorityColor[p]}`}>{item.priority}</span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-[#111827]">{item.distributor}</div>
                    <div className="text-[10px] text-[#9CA3AF]">{item.territory}</div>
                    <p className="text-[11px] text-[#374151] leading-relaxed mt-0.5">{item.action}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1 text-[10px] text-[#9CA3AF] mb-0.5">
                      <Clock className="w-3 h-3" />
                      {item.due}
                    </div>
                    <div className="text-[10px] text-[#9CA3AF] mb-1">{item.owner}</div>
                    <span className={`text-[10px] font-medium ${
                      item.status === 'In Progress' ? 'text-[#374151]' : 'text-[#9CA3AF]'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
                {item.kpi_impact && (
                  <div className="mt-1 text-[10px] text-[#6B7280]">
                    Expected: {item.kpi_impact}
                  </div>
                )}
              </div>

              {/* Done button */}
              <button
                onClick={() => setCompleted(prev => {
                  const n = new Set(prev);
                  if (n.has(item.id)) n.delete(item.id); else n.add(item.id);
                  return n;
                })}
                className={`shrink-0 p-1.5 rounded border transition ${
                  isDone
                    ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]'
                    : 'border-[#E5E7EB] text-[#D1D5DB] hover:border-[#9CA3AF] hover:text-[#374151]'
                }`}
              >
                <CheckSquare className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}