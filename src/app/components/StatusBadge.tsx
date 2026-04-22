import { DistributorStatus } from '../data/distributors';

const config: Record<DistributorStatus, { text: string; dot: string; label: string }> = {
  Healthy: { text: 'text-[#15803D]', dot: 'bg-[#15803D]', label: 'Healthy' },
  Watch: { text: 'text-[#B45309]', dot: 'bg-[#B45309]', label: 'Watch' },
  'At Risk': { text: 'text-[#DC2626]', dot: 'bg-[#DC2626]', label: 'At Risk' },
};

export function StatusBadge({ status, size = 'sm' }: { status: DistributorStatus; size?: 'xs' | 'sm' }) {
  const c = config[status];
  return (
    <span className={`inline-flex items-center gap-1 font-medium ${c.text} ${size === 'xs' ? 'text-[10px]' : 'text-xs'}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${c.dot}`} />
      {c.label}
    </span>
  );
}
