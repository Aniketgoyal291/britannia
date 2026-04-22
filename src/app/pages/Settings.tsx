import { useState } from 'react';
import { Bell, Shield, Database, Moon, BarChart2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`w-9 h-5 rounded-full transition-colors relative ${on ? 'bg-[#1A2332]' : 'bg-[#D1D5DB]'}`}
    >
      <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${on ? 'translate-x-4' : 'translate-x-0.5'}`} />
    </button>
  );
}

function SettingRow({ label, description, on, onToggle }: { label: string; description?: string; on: boolean; onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#F3F4F6] last:border-0">
      <div>
        <div className="text-sm font-medium text-[#111827]">{label}</div>
        {description && <div className="text-xs text-[#6B7280] mt-0.5">{description}</div>}
      </div>
      <Toggle on={on} onToggle={onToggle} />
    </div>
  );
}

function Section({ title, icon: Icon, children }: { title: string; icon: typeof Bell; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded border border-[#E5E7EB] overflow-hidden">
      <div className="px-5 py-3 border-b border-[#E5E7EB] flex items-center gap-2 bg-[#F9FAFB]">
        <Icon className="w-3.5 h-3.5 text-[#6B7280]" />
        <span className="text-xs font-semibold text-[#374151] uppercase tracking-wide">{title}</span>
      </div>
      <div className="px-5">{children}</div>
    </div>
  );
}

export function Settings() {
  const { darkMode, toggleDarkMode } = useApp();
  const [s, setS] = useState({
    alertSound: true, emailAlerts: false, criticalPush: true, weeklyDigest: true,
    autoRanking: true, autoEscalate: false,
    fillRateThreshold: 75, dsoThreshold: 30, psGapThreshold: 10,
  });
  const toggle = (k: keyof typeof s) => setS(prev => ({ ...prev, [k]: !prev[k] }));
  const [saved, setSaved] = useState(false);

  return (
    <div className="px-5 py-4 max-w-2xl">
      <div className="mb-4">
        <h1 className="text-sm font-semibold text-[#111827]">Settings</h1>
        <p className="text-[11px] text-[#6B7280] mt-0.5">Alerts, thresholds, and preferences</p>
      </div>

      <div className="space-y-3">
        <Section title="Notifications" icon={Bell}>
          <SettingRow label="Alert Sound" description="Play sound for critical alerts" on={s.alertSound} onToggle={() => toggle('alertSound')} />
          <SettingRow label="Email Digest" description="Daily alert summary to registered email" on={s.emailAlerts} onToggle={() => toggle('emailAlerts')} />
          <SettingRow label="Critical Push" description="Instant push notification for Critical severity" on={s.criticalPush} onToggle={() => toggle('criticalPush')} />
          <SettingRow label="Weekly Performance Digest" description="Weekly summary every Monday 8 AM" on={s.weeklyDigest} onToggle={() => toggle('weeklyDigest')} />
        </Section>

        <Section title="Scoring & Ranking" icon={BarChart2}>
          <SettingRow label="Automated Distributor Ranking" description="Rank distributors by risk score daily at 7 AM" on={s.autoRanking} onToggle={() => toggle('autoRanking')} />
          <SettingRow label="Auto-Escalate Critical" description="Escalate At Risk distributors after 48 hours with no action" on={s.autoEscalate} onToggle={() => toggle('autoEscalate')} />
        </Section>

        <Section title="Alert Thresholds" icon={Shield}>
          <div className="py-3 border-b border-[#F3F4F6]">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="text-sm font-medium text-[#111827]">Fill Rate Critical Threshold</div>
                <div className="text-xs text-[#6B7280]">Flag when fill rate drops below this %</div>
              </div>
              <span className="text-sm font-semibold text-[#DC2626]">{s.fillRateThreshold}%</span>
            </div>
            <input type="range" min={60} max={90} value={s.fillRateThreshold} onChange={e => setS(p => ({ ...p, fillRateThreshold: +e.target.value }))}
              className="w-full accent-[#1A2332]" />
          </div>
          <div className="py-3 border-b border-[#F3F4F6]">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="text-sm font-medium text-[#111827]">DSO Alert Threshold</div>
                <div className="text-xs text-[#6B7280]">Flag when overdue exceeds this many days</div>
              </div>
              <span className="text-sm font-semibold text-[#B45309]">{s.dsoThreshold}d</span>
            </div>
            <input type="range" min={15} max={60} value={s.dsoThreshold} onChange={e => setS(p => ({ ...p, dsoThreshold: +e.target.value }))}
              className="w-full accent-[#1A2332]" />
          </div>
          <div className="py-3">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="text-sm font-medium text-[#111827]">P/S Gap Alert Threshold</div>
                <div className="text-xs text-[#6B7280]">Flag when primary–secondary sales gap exceeds this %</div>
              </div>
              <span className="text-sm font-semibold text-[#374151]">{s.psGapThreshold}%</span>
            </div>
            <input type="range" min={5} max={25} value={s.psGapThreshold} onChange={e => setS(p => ({ ...p, psGapThreshold: +e.target.value }))}
              className="w-full accent-[#1A2332]" />
          </div>
        </Section>

        <Section title="Region & Data" icon={Database}>
          <div className="py-3 border-b border-[#F3F4F6]">
            <div className="text-sm font-medium text-[#111827] mb-1">Active Region</div>
            <select className="text-sm border border-[#E5E7EB] rounded px-3 py-1.5 bg-white text-[#111827] outline-none focus:border-[#9CA3AF]">
              <option>West Maharashtra</option>
              <option>North Maharashtra</option>
              <option>South Maharashtra</option>
            </select>
          </div>
          <div className="py-3">
            <div className="text-sm font-medium text-[#111827] mb-1">Data Refresh</div>
            <select className="text-sm border border-[#E5E7EB] rounded px-3 py-1.5 bg-white text-[#111827] outline-none focus:border-[#9CA3AF]">
              <option>Daily at 7:00 AM</option>
              <option>Twice daily (7 AM + 2 PM)</option>
              <option>Every 4 hours</option>
            </select>
          </div>
        </Section>

        <button
          onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}
          className="w-full py-2 bg-[#111827] hover:bg-[#1F2937] text-white text-sm font-medium rounded transition"
        >
          {saved ? 'Settings Saved' : 'Save Settings'}
        </button>

        <p className="text-center text-[10px] text-[#D1D5DB] pb-2">
          Britannia Distributor Console v1.0 · West Maharashtra Region
        </p>
      </div>
    </div>
  );
}