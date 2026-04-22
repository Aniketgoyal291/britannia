// 30-day trend data for region-wide charts

function dayLabel(daysAgo: number): string {
  const d = new Date(2026, 3, 21);
  d.setDate(d.getDate() - daysAgo);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
}

// Generate 30 data points from 30 days ago to today
const days = Array.from({ length: 30 }, (_, i) => dayLabel(29 - i));

export const healthScoreTrend = days.map((day, i) => ({
  day,
  avgScore: Math.round(64 + i * 0.15 + Math.sin(i * 0.5) * 2),
}));

export const atRiskTrend = days.map((day, i) => ({
  day,
  count: Math.max(5, Math.round(12 - i * 0.15 + Math.sin(i * 0.7) * 1.5)),
}));

export const fillRateTrend = days.map((day, i) => ({
  day,
  critical: Math.max(3, Math.round(10 - i * 0.2 + Math.sin(i * 0.6) * 1)),
  watch: Math.round(28 + Math.sin(i * 0.4) * 3),
}));

export const outletActivationTrend = days.map((day, i) => ({
  day,
  activationPct: Math.round(72 + i * 0.25 + Math.sin(i * 0.3) * 1.5),
}));

export const overdueBucketTrend = days.map((day, i) => ({
  day,
  under30: Math.round(38 + i * 0.1),
  thirtyToSixty: Math.round(22 - i * 0.05 + Math.sin(i * 0.4) * 1),
  over60: Math.max(3, Math.round(9 - i * 0.1 + Math.sin(i * 0.5) * 0.5)),
}));

// Weekly aggregated data for bar charts (last 8 weeks)
export const weeklyHealthByTerritory = [
  { territory: 'Mumbai Urban', score: 67 },
  { territory: 'Mumbai Suburban', score: 78 },
  { territory: 'Thane', score: 64 },
  { territory: 'Navi Mumbai', score: 62 },
  { territory: 'Pune', score: 66 },
  { territory: 'Nashik', score: 61 },
  { territory: 'Solapur', score: 58 },
  { territory: 'Kolhapur', score: 63 },
  { territory: 'Sangli', score: 60 },
  { territory: 'Goa-adjacent belt', score: 56 },
  { territory: 'Rural MMR', score: 55 },
];

export const actionQueueItems = [
  { id: 1, priority: 'Critical', distributor: 'Konkan Traders Ltd', territory: 'Goa-adjacent belt', action: 'ASM visit within 48h + finance credit review', owner: 'Amol Sawant', due: '23 Apr 2026', status: 'Pending', kpi_impact: 'Prevent credit block; recover fill rate to 75%+' },
  { id: 2, priority: 'Critical', distributor: 'Vita Commercial Traders', territory: 'Sangli', action: 'Collection call + distributor engagement meeting', owner: 'Rajan Nair', due: '22 Apr 2026', status: 'In Progress', kpi_impact: 'Reduce overdue from 58 to under 30 days in 2 weeks' },
  { id: 3, priority: 'Critical', distributor: 'Jawhar Agro Agencies', territory: 'Rural MMR', action: 'ASM visit + outlet activation verification', owner: 'Santosh More', due: '23 Apr 2026', status: 'Pending', kpi_impact: 'Recover 38 inactive outlets; improve fill rate to 75%' },
  { id: 4, priority: 'High', distributor: 'Pandharpur Distributors', territory: 'Solapur', action: 'Supply escalation + credit review', owner: 'Kedar Bhosale', due: '25 Apr 2026', status: 'Pending', kpi_impact: 'Stabilize fill rate; reduce overdue below 30 days' },
  { id: 5, priority: 'High', distributor: 'Ozar Valley Agencies', territory: 'Nashik', action: 'Finance review + secondary sales push', owner: 'Deepak Kulkarni', due: '25 Apr 2026', status: 'Pending', kpi_impact: 'Close P/S gap from 17% to under 10%' },
  { id: 6, priority: 'High', distributor: 'Bhiwandi Logistics Traders', territory: 'Thane', action: 'Supply gap escalation + beat plan review', owner: 'Sunil Mehta', due: '26 Apr 2026', status: 'Pending', kpi_impact: 'Improve fill rate by 8–10 points' },
  { id: 7, priority: 'High', distributor: 'Dharavi Enterprises', territory: 'Mumbai Urban', action: 'Premium SKU competitive check + outlet visit', owner: 'Priya Sharma', due: '26 Apr 2026', status: 'Pending', kpi_impact: 'Recover urban fill rate to 85%' },
  { id: 8, priority: 'High', distributor: 'Hadapsar Enterprises', territory: 'Pune', action: 'Fill rate escalation + secondary audit', owner: 'Anita Desai', due: '27 Apr 2026', status: 'In Progress', kpi_impact: 'Stabilize fill rate above 80%' },
  { id: 9, priority: 'High', distributor: 'Kolhapur Central Agencies', territory: 'Kolhapur', action: 'P/S mismatch review + scheme activation', owner: 'Rajan Nair', due: '28 Apr 2026', status: 'Pending', kpi_impact: 'Close P/S gap from 13% to 8%' },
  { id: 10, priority: 'Medium', distributor: 'Barshi Enterprises', territory: 'Solapur', action: 'SKU push campaign alignment', owner: 'Kedar Bhosale', due: '30 Apr 2026', status: 'Pending', kpi_impact: 'Improve health score from 47 to 55+' },
  { id: 11, priority: 'Medium', distributor: 'Andheri Agencies', territory: 'Mumbai Urban', action: 'GT outlet coverage review', owner: 'Priya Sharma', due: '30 Apr 2026', status: 'Pending', kpi_impact: 'Activate 40+ dormant GT outlets' },
  { id: 12, priority: 'Medium', distributor: 'Turbhe Distributors', territory: 'Navi Mumbai', action: 'Order frequency increase + stockout prevention', owner: 'Vikram Joshi', due: '29 Apr 2026', status: 'Pending', kpi_impact: 'Reduce stockout incidents from 4 to under 2/month' },
];
