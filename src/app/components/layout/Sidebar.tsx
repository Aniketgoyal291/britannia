import { NavLink, useLocation } from 'react-router';
import {
  LayoutDashboard, Users, Bell, ListChecks, TrendingUp, Settings
} from 'lucide-react';
import { alerts } from '../../data/alerts';

const unreadAlerts = alerts.filter(a => !a.is_read).length;
const pendingActions = 9;

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/distributors', label: 'Distributor List', icon: Users },
  { to: '/alerts', label: 'Alerts', icon: Bell, badge: unreadAlerts },
  { to: '/actions', label: 'Action Queue', icon: ListChecks, badge: pendingActions },
  { to: '/trends', label: 'Performance Trends', icon: TrendingUp },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-full w-[200px] bg-[#1A2332] flex flex-col z-30">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 bg-white/90 rounded flex items-center justify-center shrink-0">
            <span className="text-[#1A2332] text-xs font-bold">B</span>
          </div>
          <div>
            <div className="text-white text-[11px] font-semibold tracking-wide leading-tight">BRITANNIA</div>
            <div className="text-white/40 text-[9px] tracking-wider leading-tight uppercase">Distributor Console</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon, badge }) => {
          const isActive = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex items-center justify-between px-3 py-2 rounded text-[13px] transition-all ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-white/50 hover:bg-white/5 hover:text-white/80'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className={isActive ? 'font-medium' : ''}>{label}</span>
              </div>
              {badge !== undefined && badge > 0 && (
                <span className="text-[10px] font-semibold bg-white/15 text-white/80 px-1.5 py-0.5 rounded">
                  {badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-white/10">
        <p className="text-[10px] text-white/30 leading-relaxed">
          West Maharashtra · FY26 Q1
        </p>
      </div>
    </aside>
  );
}
