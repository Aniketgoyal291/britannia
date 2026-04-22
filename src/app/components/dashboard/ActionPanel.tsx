import { useState } from 'react';
import { UserCheck, CheckSquare, ArrowUpCircle, DollarSign, MessageSquare, FileText, X } from 'lucide-react';
import { Distributor } from '../../data/distributors';

interface Props {
  distributor: Distributor | null;
}

const priorityLabel = { 'At Risk': 'Critical', Watch: 'High', Healthy: 'Routine' };
const priorityColor = { 'At Risk': 'text-[#DC2626]', Watch: 'text-[#B45309]', Healthy: 'text-[#374151]' };

const sampleNotes = [
  'Follow up on delayed order cycle.',
  'Check GT beat schedule for low-velocity outlets.',
  'Review pending credit block with Finance.',
  'Push top 20 SKUs before scheme close date.',
  'Liquidate tail SKUs via targeted outlet activation.',
];

export function ActionPanel({ distributor: d }: Props) {
  const [noteText, setNoteText] = useState('');
  const [showNoteBox, setShowNoteBox] = useState(false);
  const [reviewedActions, setReviewedActions] = useState<Set<string>>(new Set());
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  const handleAction = (action: string) => {
    setReviewedActions(prev => new Set([...prev, action]));
    showToast(`${action} — recorded`);
  };

  if (!d) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-sm text-[#9CA3AF] text-center px-4">Select a distributor to view recommended actions</p>
      </div>
    );
  }

  const dueDate = d.status === 'At Risk' ? '23 Apr 2026' : d.status === 'Watch' ? '28 Apr 2026' : '05 May 2026';
  const kpiImpact = d.status === 'At Risk'
    ? 'Prevent credit block; bring fill rate above 75%; reduce overdue below 30 days'
    : d.status === 'Watch'
    ? 'Stabilise health score; close P/S gap; improve outlet activation by 8%'
    : 'Sustain performance; explore outlet expansion opportunity';

  return (
    <div className="h-full overflow-y-auto relative">
      {/* Toast */}
      {toastMsg && (
        <div className="absolute top-3 left-3 right-3 bg-[#111827] text-white text-xs px-3 py-2 rounded z-50 shadow-lg">
          {toastMsg}
        </div>
      )}

      {/* Header */}
      <div className="px-3 py-2.5 border-b border-[#E5E7EB] bg-white sticky top-0 z-10">
        <span className="text-[11px] font-semibold text-[#111827] uppercase tracking-wide">Recommended Actions</span>
      </div>

      <div className="px-3 py-2.5 space-y-2.5">
        {/* Metadata */}
        <div className="bg-white border border-[#E5E7EB] rounded px-3 py-2 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-[#9CA3AF] uppercase tracking-wide">Priority</span>
            <span className={`text-[11px] font-semibold ${priorityColor[d.status]}`}>{priorityLabel[d.status]}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-[#9CA3AF] uppercase tracking-wide">Assigned To</span>
            <span className="text-[11px] font-medium text-[#374151]">{d.recommended_owner}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-[#9CA3AF] uppercase tracking-wide">Due By</span>
            <span className="text-[11px] font-medium text-[#374151]">{dueDate}</span>
          </div>
        </div>

        {/* Recommended Action */}
        <div className="bg-white border border-[#E5E7EB] rounded px-3 py-2">
          <p className="text-[9px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1">Recommended Action</p>
          <p className="text-[11px] text-[#374151] leading-relaxed">{d.recommended_action}</p>
        </div>

        {/* Expected KPI Impact */}
        <div className="bg-white border border-[#E5E7EB] rounded px-3 py-2">
          <p className="text-[9px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1">Expected Outcome</p>
          <p className="text-[11px] text-[#374151] leading-relaxed">{kpiImpact}</p>
        </div>

        {/* What to do today */}
        <div className="bg-white border-l-4 border-l-[#B45309] border border-[#E5E7EB] rounded px-3 py-2">
          <p className="text-[9px] font-semibold text-[#B45309] uppercase tracking-wide mb-1">Action Today</p>
          <p className="text-[11px] text-[#374151] leading-relaxed">{d.action_today}</p>
        </div>

        {/* Quick Actions */}
        <div>
          <p className="text-[9px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1.5">Quick Actions</p>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { label: 'Assign to ASM', icon: UserCheck, key: 'assign' },
              { label: 'Mark Reviewed', icon: CheckSquare, key: 'review' },
              { label: 'Escalate: Supply', icon: ArrowUpCircle, key: 'supply' },
              { label: 'Escalate: Finance', icon: DollarSign, key: 'finance' },
              { label: 'Send Follow-up', icon: MessageSquare, key: 'followup' },
              { label: 'Add Field Note', icon: FileText, key: 'note', onClick: () => setShowNoteBox(v => !v) },
            ].map(({ label, icon: Icon, key, onClick }) => (
              <button
                key={key}
                onClick={onClick || (() => handleAction(label))}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] rounded border transition text-left ${
                  reviewedActions.has(label)
                    ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]'
                    : 'bg-white border-[#E5E7EB] text-[#374151] hover:border-[#9CA3AF] hover:text-[#111827]'
                }`}
              >
                <Icon className="w-3 h-3 shrink-0" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Note Box */}
        {showNoteBox && (
          <div className="bg-white border border-[#E5E7EB] rounded p-2.5">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[11px] font-semibold text-[#111827]">Field Note</p>
              <button onClick={() => setShowNoteBox(false)}><X className="w-3.5 h-3.5 text-[#9CA3AF]" /></button>
            </div>
            <div className="flex flex-wrap gap-1 mb-1.5">
              {sampleNotes.map(n => (
                <button key={n} onClick={() => setNoteText(n)} className="text-[10px] bg-[#F3F4F6] text-[#6B7280] px-2 py-0.5 rounded hover:bg-[#E5E7EB] hover:text-[#111827] transition">
                  {n.length > 35 ? n.slice(0, 35) + '…' : n}
                </button>
              ))}
            </div>
            <textarea
              value={noteText}
              onChange={e => setNoteText(e.target.value)}
              placeholder="Enter field note…"
              rows={2}
              className="w-full text-xs border border-[#E5E7EB] rounded px-2 py-1.5 bg-[#F9FAFB] text-[#111827] placeholder:text-[#9CA3AF] outline-none resize-none focus:border-[#9CA3AF]"
            />
            <button
              onClick={() => { if (noteText.trim()) { showToast('Field note saved'); setNoteText(''); setShowNoteBox(false); } }}
              className="mt-1.5 w-full py-1.5 bg-[#111827] text-white text-xs rounded hover:bg-[#1F2937] transition"
            >
              Save Note
            </button>
          </div>
        )}

        {/* Last Issue Date */}
        <div className="text-[10px] text-[#9CA3AF] text-right pt-0.5 pb-2">
          Last flagged: {d.last_issue_date}
        </div>
      </div>
    </div>
  );
}