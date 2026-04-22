export type DistributorStatus = 'Healthy' | 'Watch' | 'At Risk';
export type TrendDirection = 'declining' | 'stable' | 'improving';

export interface Distributor {
  id: number;
  distributor_name: string;
  territory: string;
  city_cluster: string;
  health_score: number;
  status: DistributorStatus;
  primary_sales_mtd: number;
  secondary_sales_mtd: number;
  ps_gap_percent: number;
  fill_rate_percent: number;
  overdue_days: number;
  active_outlets: number;
  target_outlets: number;
  strike_rate_percent: number;
  non_moving_sku_count: number;
  stockout_incidents_30d: number;
  last_order_days_ago: number;
  last_action: string;
  recommended_owner: string;
  recommended_action: string;
  confidence: number;
  open_alerts_count: number;
  last_issue_date: string;
  trend_30d: number[];
  flag_reason: string;
  score_change_reason: string;
  action_today: string;
  action_consequence: string;
  trend_direction: TrendDirection;
}

function makeTrend(id: number, health: number, direction: TrendDirection): number[] {
  const result: number[] = [];
  const offset = direction === 'declining' ? 14 : direction === 'improving' ? -10 : 0;
  for (let i = 0; i < 30; i++) {
    const base = health + offset * (1 - i / 29);
    const noise = (((id * 17 + i * 13) % 11) - 5) * 0.5;
    result.push(Math.round(Math.min(99, Math.max(5, base + noise))));
  }
  return result;
}

function issueDate(daysAgo: number): string {
  const d = new Date(2026, 3, 21); // April 21, 2026
  d.setDate(d.getDate() - daysAgo);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

const raw: Array<{
  id: number; name: string; territory: string; cluster: string; fill: number;
  overdue: number; psgap: number; active: number; target: number; strike: number;
  nm: number; stockout: number; lastOrder: number; asm: string; conf: number;
  tdir: TrendDirection; lastAction: string; lastIssueDaysAgo: number;
  primarySales: number; healthOverride: number;
}> = [
  // AT RISK (7)
  { id:1, name:'Konkan Traders Ltd', territory:'Goa-adjacent belt', cluster:'Sawantwadi', fill:62, overdue:67, psgap:24, active:89, target:145, strike:41, nm:18, stockout:8, lastOrder:8, asm:'Amol Sawant', conf:92, tdir:'declining', lastAction:'Credit block review pending', lastIssueDaysAgo:2, primarySales:14.2, healthOverride:28 },
  { id:2, name:'Jawhar Agro Agencies', territory:'Rural MMR', cluster:'Jawhar Cluster', fill:65, overdue:54, psgap:21, active:67, target:105, strike:45, nm:15, stockout:7, lastOrder:7, asm:'Santosh More', conf:89, tdir:'declining', lastAction:'ASM visit scheduled', lastIssueDaysAgo:1, primarySales:9.6, healthOverride:32 },
  { id:3, name:'Pandharpur Distributors', territory:'Solapur', cluster:'Pandharpur Cluster', fill:68, overdue:48, psgap:19, active:112, target:168, strike:48, nm:13, stockout:6, lastOrder:5, asm:'Kedar Bhosale', conf:87, tdir:'declining', lastAction:'Supply escalation raised', lastIssueDaysAgo:3, primarySales:11.8, healthOverride:35 },
  { id:4, name:'Ozar Valley Agencies', territory:'Nashik', cluster:'Ozar Cluster', fill:70, overdue:44, psgap:17, active:78, target:121, strike:51, nm:11, stockout:6, lastOrder:4, asm:'Deepak Kulkarni', conf:84, tdir:'declining', lastAction:'Finance review initiated', lastIssueDaysAgo:4, primarySales:10.4, healthOverride:38 },
  { id:5, name:'Vita Commercial Traders', territory:'Sangli', cluster:'Vita Cluster', fill:63, overdue:58, psgap:22, active:94, target:142, strike:43, nm:17, stockout:7, lastOrder:9, asm:'Rajan Nair', conf:91, tdir:'declining', lastAction:'Follow-up call with distributor', lastIssueDaysAgo:2, primarySales:12.1, healthOverride:31 },
  { id:6, name:'Talasari Rural Agencies', territory:'Rural MMR', cluster:'Talasari Cluster', fill:71, overdue:41, psgap:16, active:54, target:89, strike:52, nm:10, stockout:5, lastOrder:6, asm:'Santosh More', conf:83, tdir:'declining', lastAction:'Outlet activation plan sent', lastIssueDaysAgo:5, primarySales:8.3, healthOverride:40 },
  { id:7, name:'Mhasla Coastal Traders', territory:'Rural MMR', cluster:'Mhasla Cluster', fill:72, overdue:39, psgap:15, active:71, target:113, strike:53, nm:10, stockout:5, lastOrder:5, asm:'Santosh More', conf:81, tdir:'declining', lastAction:'Beat optimization review', lastIssueDaysAgo:6, primarySales:9.1, healthOverride:42 },

  // WATCH (48) — IDs 8–55
  { id:8, name:'Barshi Enterprises', territory:'Solapur', cluster:'Barshi Cluster', fill:74, overdue:33, psgap:14, active:134, target:180, strike:54, nm:9, stockout:4, lastOrder:3, asm:'Kedar Bhosale', conf:76, tdir:'declining', lastAction:'SKU push campaign', lastIssueDaysAgo:9, primarySales:13.5, healthOverride:47 },
  { id:9, name:'Akkalkot Agencies', territory:'Solapur', cluster:'Akkalkot Cluster', fill:75, overdue:35, psgap:13, active:98, target:145, strike:56, nm:9, stockout:4, lastOrder:4, asm:'Kedar Bhosale', conf:74, tdir:'stable', lastAction:'Secondary sales review', lastIssueDaysAgo:11, primarySales:11.2, healthOverride:50 },
  { id:10, name:'Ichalkaranji Traders', territory:'Kolhapur', cluster:'Ichalkaranji', fill:76, overdue:31, psgap:13, active:167, target:220, strike:58, nm:8, stockout:4, lastOrder:4, asm:'Rajan Nair', conf:73, tdir:'stable', lastAction:'Scheme activation', lastIssueDaysAgo:10, primarySales:18.7, healthOverride:52 },
  { id:11, name:'Miraj Commercial Agencies', territory:'Sangli', cluster:'Miraj Cluster', fill:77, overdue:29, psgap:12, active:145, target:195, strike:59, nm:8, stockout:4, lastOrder:3, asm:'Rajan Nair', conf:75, tdir:'stable', lastAction:'Outlet expansion drive', lastIssueDaysAgo:8, primarySales:16.3, healthOverride:55 },
  { id:12, name:'Sawantwadi Enterprises', territory:'Goa-adjacent belt', cluster:'Sawantwadi Rural', fill:77, overdue:30, psgap:12, active:89, target:125, strike:60, nm:7, stockout:3, lastOrder:3, asm:'Amol Sawant', conf:73, tdir:'stable', lastAction:'GT beat review', lastIssueDaysAgo:12, primarySales:12.6, healthOverride:55 },
  { id:13, name:'Kudal Trading Co', territory:'Goa-adjacent belt', cluster:'Kudal Cluster', fill:78, overdue:27, psgap:11, active:112, target:155, strike:62, nm:7, stockout:3, lastOrder:4, asm:'Amol Sawant', conf:72, tdir:'declining', lastAction:'Non-moving SKU liquidation', lastIssueDaysAgo:10, primarySales:14.1, healthOverride:57 },
  { id:14, name:'Vengurla Agencies', territory:'Goa-adjacent belt', cluster:'Vengurla Cluster', fill:79, overdue:25, psgap:11, active:98, target:138, strike:63, nm:7, stockout:3, lastOrder:3, asm:'Amol Sawant', conf:74, tdir:'stable', lastAction:'Order cycle check', lastIssueDaysAgo:14, primarySales:13.4, healthOverride:59 },
  { id:15, name:'Malvan Distributors', territory:'Goa-adjacent belt', cluster:'Malvan Cluster', fill:80, overdue:24, psgap:10, active:134, target:178, strike:65, nm:6, stockout:3, lastOrder:2, asm:'Amol Sawant', conf:72, tdir:'stable', lastAction:'Scheme performance review', lastIssueDaysAgo:15, primarySales:15.8, healthOverride:61 },
  { id:16, name:'Palghar Enterprises', territory:'Rural MMR', cluster:'Palghar Cluster', fill:78, overdue:28, psgap:12, active:145, target:200, strike:61, nm:8, stockout:3, lastOrder:3, asm:'Santosh More', conf:71, tdir:'declining', lastAction:'Fill rate escalation', lastIssueDaysAgo:9, primarySales:16.5, healthOverride:55 },
  { id:17, name:'Dahanu Traders', territory:'Rural MMR', cluster:'Dahanu Cluster', fill:79, overdue:27, psgap:11, active:123, target:170, strike:62, nm:7, stockout:3, lastOrder:4, asm:'Santosh More', conf:73, tdir:'stable', lastAction:'Credit review', lastIssueDaysAgo:11, primarySales:14.2, healthOverride:57 },
  { id:18, name:'Vasai Commercial Agencies', territory:'Rural MMR', cluster:'Vasai Cluster', fill:80, overdue:25, psgap:10, active:167, target:225, strike:64, nm:7, stockout:2, lastOrder:3, asm:'Santosh More', conf:74, tdir:'stable', lastAction:'Outlet visit', lastIssueDaysAgo:13, primarySales:19.1, healthOverride:62 },
  { id:19, name:'Virar Distributors', territory:'Rural MMR', cluster:'Virar Cluster', fill:78, overdue:29, psgap:12, active:145, target:195, strike:61, nm:8, stockout:3, lastOrder:4, asm:'Santosh More', conf:72, tdir:'declining', lastAction:'Beat plan review', lastIssueDaysAgo:8, primarySales:16.8, healthOverride:55 },
  { id:20, name:'Boisar Trading Co', territory:'Rural MMR', cluster:'Boisar Cluster', fill:79, overdue:27, psgap:11, active:112, target:155, strike:62, nm:7, stockout:3, lastOrder:3, asm:'Santosh More', conf:71, tdir:'stable', lastAction:'Tail SKU activation', lastIssueDaysAgo:12, primarySales:13.6, healthOverride:58 },
  { id:21, name:'Nashik Central Agencies', territory:'Nashik', cluster:'Nashik Central', fill:76, overdue:32, psgap:13, active:234, target:310, strike:57, nm:9, stockout:4, lastOrder:3, asm:'Deepak Kulkarni', conf:75, tdir:'declining', lastAction:'Supply chain review', lastIssueDaysAgo:9, primarySales:28.4, healthOverride:51 },
  { id:22, name:'Gangapur Road Traders', territory:'Nashik', cluster:'Gangapur Road', fill:77, overdue:30, psgap:12, active:198, target:265, strike:59, nm:8, stockout:4, lastOrder:3, asm:'Deepak Kulkarni', conf:73, tdir:'stable', lastAction:'Outlet activation plan', lastIssueDaysAgo:11, primarySales:24.6, healthOverride:55 },
  { id:23, name:'Satpur Distributors', territory:'Nashik', cluster:'Satpur Cluster', fill:78, overdue:28, psgap:11, active:210, target:280, strike:61, nm:7, stockout:3, lastOrder:3, asm:'Deepak Kulkarni', conf:74, tdir:'stable', lastAction:'SKU range check', lastIssueDaysAgo:10, primarySales:26.2, healthOverride:58 },
  { id:24, name:'Sinnar Enterprises', territory:'Nashik', cluster:'Sinnar Cluster', fill:79, overdue:26, psgap:11, active:145, target:195, strike:62, nm:7, stockout:3, lastOrder:2, asm:'Deepak Kulkarni', conf:75, tdir:'stable', lastAction:'Performance review', lastIssueDaysAgo:13, primarySales:18.8, healthOverride:61 },
  { id:25, name:'Igatpuri Mountain Traders', territory:'Nashik', cluster:'Igatpuri Cluster', fill:77, overdue:31, psgap:12, active:123, target:168, strike:60, nm:8, stockout:4, lastOrder:4, asm:'Deepak Kulkarni', conf:72, tdir:'declining', lastAction:'Credit block follow-up', lastIssueDaysAgo:9, primarySales:15.5, healthOverride:53 },
  { id:26, name:'Kolhapur Central Agencies', territory:'Kolhapur', cluster:'Kolhapur Central', fill:75, overdue:34, psgap:13, active:312, target:415, strike:58, nm:9, stockout:4, lastOrder:3, asm:'Rajan Nair', conf:71, tdir:'declining', lastAction:'Fill rate review', lastIssueDaysAgo:8, primarySales:34.6, healthOverride:49 },
  { id:27, name:'Ratnagiri Distributors', territory:'Kolhapur', cluster:'Ratnagiri Cluster', fill:76, overdue:31, psgap:12, active:189, target:255, strike:59, nm:8, stockout:4, lastOrder:4, asm:'Rajan Nair', conf:73, tdir:'stable', lastAction:'Outlet expansion', lastIssueDaysAgo:12, primarySales:21.4, healthOverride:53 },
  { id:28, name:'Sangli Central Traders', territory:'Sangli', cluster:'Sangli Central', fill:77, overdue:29, psgap:12, active:234, target:315, strike:61, nm:8, stockout:3, lastOrder:3, asm:'Rajan Nair', conf:74, tdir:'stable', lastAction:'Secondary sales push', lastIssueDaysAgo:11, primarySales:26.8, healthOverride:57 },
  { id:29, name:'Kupwad Industrial Agencies', territory:'Sangli', cluster:'Kupwad Cluster', fill:78, overdue:27, psgap:11, active:178, target:240, strike:62, nm:7, stockout:3, lastOrder:3, asm:'Rajan Nair', conf:72, tdir:'stable', lastAction:'Non-moving review', lastIssueDaysAgo:14, primarySales:20.5, healthOverride:60 },
  { id:30, name:'Hadapsar Enterprises', territory:'Pune', cluster:'Hadapsar Cluster', fill:75, overdue:34, psgap:13, active:312, target:415, strike:57, nm:9, stockout:4, lastOrder:3, asm:'Anita Desai', conf:74, tdir:'declining', lastAction:'Fill rate escalation', lastIssueDaysAgo:8, primarySales:35.2, healthOverride:49 },
  { id:31, name:'Kothrud Trading Co', territory:'Pune', cluster:'Kothrud Cluster', fill:76, overdue:32, psgap:12, active:289, target:380, strike:59, nm:8, stockout:4, lastOrder:4, asm:'Anita Desai', conf:73, tdir:'stable', lastAction:'Scheme activation', lastIssueDaysAgo:10, primarySales:32.4, healthOverride:53 },
  { id:32, name:'Wakad Agencies', territory:'Pune', cluster:'Wakad Cluster', fill:77, overdue:30, psgap:12, active:267, target:350, strike:60, nm:8, stockout:3, lastOrder:3, asm:'Anita Desai', conf:74, tdir:'stable', lastAction:'Outlet visit', lastIssueDaysAgo:12, primarySales:30.1, healthOverride:56 },
  { id:33, name:'Bavdhan Distributors', territory:'Pune', cluster:'Bavdhan Cluster', fill:78, overdue:28, psgap:11, active:245, target:320, strike:62, nm:7, stockout:3, lastOrder:3, asm:'Anita Desai', conf:75, tdir:'stable', lastAction:'SKU push', lastIssueDaysAgo:13, primarySales:27.8, healthOverride:60 },
  { id:34, name:'Hinjewadi Tech Traders', territory:'Pune', cluster:'Hinjewadi Cluster', fill:79, overdue:25, psgap:10, active:223, target:295, strike:63, nm:7, stockout:2, lastOrder:2, asm:'Anita Desai', conf:76, tdir:'improving', lastAction:'Performance on track', lastIssueDaysAgo:18, primarySales:25.3, healthOverride:63 },
  { id:35, name:'Deccan Commercial Agencies', territory:'Pune', cluster:'Deccan Cluster', fill:76, overdue:31, psgap:12, active:334, target:440, strike:59, nm:8, stockout:4, lastOrder:3, asm:'Anita Desai', conf:73, tdir:'declining', lastAction:'Credit exposure review', lastIssueDaysAgo:9, primarySales:37.8, healthOverride:51 },
  { id:36, name:'Pimpri Enterprises', territory:'Pune', cluster:'Pimpri Cluster', fill:77, overdue:30, psgap:12, active:312, target:410, strike:60, nm:8, stockout:3, lastOrder:3, asm:'Anita Desai', conf:74, tdir:'stable', lastAction:'Outlet activation', lastIssueDaysAgo:11, primarySales:34.5, healthOverride:54 },
  { id:37, name:'Chinchwad Industrial Traders', territory:'Pune', cluster:'Chinchwad Cluster', fill:78, overdue:27, psgap:11, active:289, target:380, strike:62, nm:7, stockout:3, lastOrder:2, asm:'Anita Desai', conf:75, tdir:'stable', lastAction:'Non-moving SKU review', lastIssueDaysAgo:14, primarySales:31.6, healthOverride:58 },
  { id:38, name:'Kalyan Distributors', territory:'Thane', cluster:'Kalyan Cluster', fill:75, overdue:34, psgap:13, active:267, target:355, strike:57, nm:9, stockout:4, lastOrder:3, asm:'Sunil Mehta', conf:72, tdir:'declining', lastAction:'Fill rate follow-up', lastIssueDaysAgo:8, primarySales:29.8, healthOverride:49 },
  { id:39, name:'Dombivli Agencies', territory:'Thane', cluster:'Dombivli Cluster', fill:76, overdue:31, psgap:12, active:245, target:325, strike:59, nm:8, stockout:4, lastOrder:3, asm:'Sunil Mehta', conf:73, tdir:'stable', lastAction:'Beat plan review', lastIssueDaysAgo:10, primarySales:27.2, healthOverride:53 },
  { id:40, name:'Ulhasnagar Trading Co', territory:'Thane', cluster:'Ulhasnagar Cluster', fill:77, overdue:28, psgap:11, active:223, target:295, strike:61, nm:7, stockout:3, lastOrder:3, asm:'Sunil Mehta', conf:74, tdir:'stable', lastAction:'Secondary sales review', lastIssueDaysAgo:12, primarySales:24.8, healthOverride:57 },
  { id:41, name:'Ambernath Enterprises', territory:'Thane', cluster:'Ambernath Cluster', fill:78, overdue:25, psgap:10, active:201, target:265, strike:63, nm:7, stockout:2, lastOrder:2, asm:'Sunil Mehta', conf:76, tdir:'improving', lastAction:'Scheme performance check', lastIssueDaysAgo:16, primarySales:22.4, healthOverride:61 },
  { id:42, name:'Bhiwandi Logistics Traders', territory:'Thane', cluster:'Bhiwandi Cluster', fill:74, overdue:35, psgap:14, active:289, target:385, strike:55, nm:10, stockout:5, lastOrder:4, asm:'Sunil Mehta', conf:71, tdir:'declining', lastAction:'Supply gap escalation', lastIssueDaysAgo:7, primarySales:32.1, healthOverride:46 },
  { id:43, name:'Thane West Agencies', territory:'Thane', cluster:'Thane West', fill:76, overdue:30, psgap:12, active:312, target:415, strike:60, nm:8, stockout:3, lastOrder:3, asm:'Sunil Mehta', conf:73, tdir:'stable', lastAction:'Outlet expansion drive', lastIssueDaysAgo:11, primarySales:34.6, healthOverride:54 },
  { id:44, name:'Thane East Distributors', territory:'Thane', cluster:'Thane East', fill:77, overdue:28, psgap:11, active:289, target:380, strike:61, nm:7, stockout:3, lastOrder:3, asm:'Sunil Mehta', conf:74, tdir:'stable', lastAction:'Non-moving SKU review', lastIssueDaysAgo:13, primarySales:31.8, healthOverride:58 },
  { id:45, name:'Vashi Enterprises', territory:'Navi Mumbai', cluster:'Vashi Cluster', fill:76, overdue:31, psgap:12, active:312, target:415, strike:59, nm:8, stockout:4, lastOrder:3, asm:'Vikram Joshi', conf:73, tdir:'stable', lastAction:'Scheme activation review', lastIssueDaysAgo:10, primarySales:34.8, healthOverride:53 },
  { id:46, name:'Panvel Trading Co', territory:'Navi Mumbai', cluster:'Panvel Cluster', fill:75, overdue:33, psgap:13, active:267, target:355, strike:58, nm:9, stockout:4, lastOrder:4, asm:'Vikram Joshi', conf:72, tdir:'declining', lastAction:'Fill rate review', lastIssueDaysAgo:8, primarySales:29.6, healthOverride:50 },
  { id:47, name:'Kharghar Distributors', territory:'Navi Mumbai', cluster:'Kharghar Cluster', fill:77, overdue:28, psgap:11, active:245, target:325, strike:61, nm:7, stockout:3, lastOrder:3, asm:'Vikram Joshi', conf:74, tdir:'stable', lastAction:'Outlet visit', lastIssueDaysAgo:12, primarySales:27.1, healthOverride:57 },
  { id:48, name:'Belapur Agencies', territory:'Navi Mumbai', cluster:'Belapur Cluster', fill:78, overdue:26, psgap:10, active:289, target:380, strike:63, nm:7, stockout:2, lastOrder:2, asm:'Vikram Joshi', conf:75, tdir:'stable', lastAction:'Performance review', lastIssueDaysAgo:15, primarySales:31.4, healthOverride:61 },
  { id:49, name:'Airoli Commercial Traders', territory:'Navi Mumbai', cluster:'Airoli Cluster', fill:76, overdue:30, psgap:12, active:223, target:295, strike:60, nm:8, stockout:3, lastOrder:3, asm:'Vikram Joshi', conf:73, tdir:'stable', lastAction:'Secondary sales push', lastIssueDaysAgo:11, primarySales:24.5, healthOverride:54 },
  { id:50, name:'Turbhe Distributors', territory:'Navi Mumbai', cluster:'Turbhe Cluster', fill:74, overdue:34, psgap:13, active:201, target:270, strike:57, nm:9, stockout:4, lastOrder:4, asm:'Vikram Joshi', conf:71, tdir:'declining', lastAction:'Supply chain review', lastIssueDaysAgo:8, primarySales:22.3, healthOverride:47 },
  { id:51, name:'Andheri Agencies', territory:'Mumbai Urban', cluster:'Andheri Cluster', fill:75, overdue:32, psgap:12, active:445, target:590, strike:58, nm:9, stockout:4, lastOrder:3, asm:'Priya Sharma', conf:73, tdir:'declining', lastAction:'GT outlet review', lastIssueDaysAgo:9, primarySales:48.2, healthOverride:51 },
  { id:52, name:'Bandra Trading Co', territory:'Mumbai Urban', cluster:'Bandra Cluster', fill:76, overdue:30, psgap:12, active:412, target:545, strike:59, nm:8, stockout:3, lastOrder:3, asm:'Priya Sharma', conf:74, tdir:'stable', lastAction:'Premium SKU push', lastIssueDaysAgo:11, primarySales:44.8, healthOverride:54 },
  { id:53, name:'Kurla Distributors', territory:'Mumbai Urban', cluster:'Kurla Cluster', fill:74, overdue:35, psgap:14, active:389, target:520, strike:56, nm:10, stockout:4, lastOrder:4, asm:'Priya Sharma', conf:72, tdir:'declining', lastAction:'Fill rate escalation', lastIssueDaysAgo:7, primarySales:41.5, healthOverride:47 },
  { id:54, name:'Dharavi Enterprises', territory:'Mumbai Urban', cluster:'Dharavi Cluster', fill:73, overdue:37, psgap:14, active:356, target:480, strike:54, nm:10, stockout:5, lastOrder:5, asm:'Priya Sharma', conf:70, tdir:'declining', lastAction:'Collection review', lastIssueDaysAgo:6, primarySales:38.2, healthOverride:45 },
  { id:55, name:'Ghatkopar Agencies', territory:'Mumbai Urban', cluster:'Ghatkopar Cluster', fill:77, overdue:27, psgap:11, active:423, target:560, strike:62, nm:7, stockout:3, lastOrder:2, asm:'Priya Sharma', conf:75, tdir:'stable', lastAction:'Scheme activation', lastIssueDaysAgo:13, primarySales:45.8, healthOverride:61 },

  // HEALTHY (20) — IDs 56–75
  { id:56, name:'Dadar Prime Traders', territory:'Mumbai Urban', cluster:'Dadar Cluster', fill:91, overdue:7, psgap:3, active:512, target:620, strike:82, nm:3, stockout:1, lastOrder:1, asm:'Priya Sharma', conf:95, tdir:'stable', lastAction:'Top performer — routine check', lastIssueDaysAgo:28, primarySales:58.6, healthOverride:88 },
  { id:57, name:'Chembur Commercial Agencies', territory:'Mumbai Urban', cluster:'Chembur Cluster', fill:89, overdue:9, psgap:4, active:467, target:565, strike:80, nm:4, stockout:1, lastOrder:1, asm:'Priya Sharma', conf:93, tdir:'stable', lastAction:'SKU range expansion', lastIssueDaysAgo:25, primarySales:53.4, healthOverride:84 },
  { id:58, name:'Malad Distributors', territory:'Mumbai Urban', cluster:'Malad Cluster', fill:87, overdue:11, psgap:4, active:445, target:540, strike:79, nm:4, stockout:1, lastOrder:2, asm:'Priya Sharma', conf:91, tdir:'stable', lastAction:'Outlet expansion plan', lastIssueDaysAgo:22, primarySales:50.8, healthOverride:81 },
  { id:59, name:'Borivali Trading Co', territory:'Mumbai Suburban', cluster:'Borivali Cluster', fill:88, overdue:10, psgap:4, active:412, target:500, strike:80, nm:3, stockout:1, lastOrder:1, asm:'Rohit Patil', conf:92, tdir:'stable', lastAction:'Top 20 SKU push', lastIssueDaysAgo:27, primarySales:47.2, healthOverride:83 },
  { id:60, name:'Kandivali Agencies', territory:'Mumbai Suburban', cluster:'Kandivali Cluster', fill:86, overdue:12, psgap:4, active:389, target:475, strike:79, nm:4, stockout:1, lastOrder:2, asm:'Rohit Patil', conf:90, tdir:'stable', lastAction:'Scheme on track', lastIssueDaysAgo:24, primarySales:44.6, healthOverride:80 },
  { id:61, name:'Goregaon Enterprises', territory:'Mumbai Suburban', cluster:'Goregaon Cluster', fill:85, overdue:13, psgap:5, active:367, target:450, strike:78, nm:4, stockout:1, lastOrder:2, asm:'Rohit Patil', conf:89, tdir:'stable', lastAction:'Monthly review done', lastIssueDaysAgo:21, primarySales:41.8, healthOverride:78 },
  { id:62, name:'Jogeshwari Distributors', territory:'Mumbai Suburban', cluster:'Jogeshwari Cluster', fill:84, overdue:14, psgap:5, active:345, target:425, strike:77, nm:5, stockout:1, lastOrder:2, asm:'Rohit Patil', conf:88, tdir:'stable', lastAction:'Performance stable', lastIssueDaysAgo:20, primarySales:39.5, healthOverride:76 },
  { id:63, name:'Santacruz Trading Co', territory:'Mumbai Suburban', cluster:'Santacruz Cluster', fill:83, overdue:14, psgap:5, active:334, target:415, strike:77, nm:5, stockout:2, lastOrder:1, asm:'Rohit Patil', conf:87, tdir:'stable', lastAction:'Routine review', lastIssueDaysAgo:19, primarySales:38.1, healthOverride:75 },
  { id:64, name:'Mulund Agencies', territory:'Mumbai Suburban', cluster:'Mulund Cluster', fill:82, overdue:15, psgap:5, active:312, target:390, strike:76, nm:5, stockout:2, lastOrder:2, asm:'Rohit Patil', conf:86, tdir:'stable', lastAction:'SKU range review', lastIssueDaysAgo:18, primarySales:35.6, healthOverride:77 },
  { id:65, name:'Powai Distributors', territory:'Mumbai Suburban', cluster:'Powai Cluster', fill:81, overdue:16, psgap:5, active:289, target:365, strike:76, nm:5, stockout:2, lastOrder:2, asm:'Rohit Patil', conf:85, tdir:'stable', lastAction:'Outlet activation', lastIssueDaysAgo:17, primarySales:33.2, healthOverride:76 },
  { id:66, name:'Pune City Agencies', territory:'Pune', cluster:'Pune Central', fill:90, overdue:8, psgap:3, active:534, target:645, strike:83, nm:3, stockout:1, lastOrder:1, asm:'Anita Desai', conf:94, tdir:'improving', lastAction:'Flagship distributor', lastIssueDaysAgo:28, primarySales:61.2, healthOverride:89 },
  { id:67, name:'Koregaon Park Traders', territory:'Pune', cluster:'Koregaon Park', fill:88, overdue:9, psgap:3, active:489, target:590, strike:81, nm:3, stockout:1, lastOrder:1, asm:'Anita Desai', conf:93, tdir:'stable', lastAction:'Top performer', lastIssueDaysAgo:25, primarySales:56.4, healthOverride:86 },
  { id:68, name:'Baner Enterprises', territory:'Pune', cluster:'Baner Cluster', fill:86, overdue:11, psgap:4, active:467, target:565, strike:80, nm:4, stockout:1, lastOrder:2, asm:'Anita Desai', conf:91, tdir:'stable', lastAction:'Scheme push on track', lastIssueDaysAgo:22, primarySales:53.2, healthOverride:82 },
  { id:69, name:'Nashik Road Distributors', territory:'Nashik', cluster:'Nashik Road', fill:85, overdue:12, psgap:4, active:312, target:380, strike:79, nm:4, stockout:1, lastOrder:2, asm:'Deepak Kulkarni', conf:89, tdir:'stable', lastAction:'Monthly review done', lastIssueDaysAgo:21, primarySales:36.2, healthOverride:80 },
  { id:70, name:'Nashik East Trading Co', territory:'Nashik', cluster:'Nashik East', fill:83, overdue:14, psgap:5, active:289, target:355, strike:77, nm:5, stockout:2, lastOrder:2, asm:'Deepak Kulkarni', conf:87, tdir:'stable', lastAction:'Routine check', lastIssueDaysAgo:18, primarySales:33.4, healthOverride:77 },
  { id:71, name:'Kolhapur Premium Agencies', territory:'Kolhapur', cluster:'Kolhapur Premium', fill:87, overdue:10, psgap:3, active:445, target:535, strike:80, nm:3, stockout:1, lastOrder:1, asm:'Rajan Nair', conf:92, tdir:'stable', lastAction:'Top performer review', lastIssueDaysAgo:24, primarySales:51.2, healthOverride:84 },
  { id:72, name:'Sangli North Traders', territory:'Sangli', cluster:'Sangli North', fill:84, overdue:13, psgap:4, active:312, target:385, strike:78, nm:4, stockout:2, lastOrder:2, asm:'Rajan Nair', conf:88, tdir:'stable', lastAction:'Performance stable', lastIssueDaysAgo:20, primarySales:36.4, healthOverride:79 },
  { id:73, name:'Thane Premium Distributors', territory:'Thane', cluster:'Thane Premium', fill:86, overdue:11, psgap:4, active:467, target:565, strike:80, nm:4, stockout:1, lastOrder:1, asm:'Sunil Mehta', conf:91, tdir:'stable', lastAction:'Flagship account', lastIssueDaysAgo:23, primarySales:53.6, healthOverride:82 },
  { id:74, name:'Navi Mumbai Central Agencies', territory:'Navi Mumbai', cluster:'CBD Belapur', fill:85, overdue:12, psgap:4, active:412, target:505, strike:79, nm:4, stockout:1, lastOrder:2, asm:'Vikram Joshi', conf:90, tdir:'stable', lastAction:'Scheme on track', lastIssueDaysAgo:22, primarySales:47.8, healthOverride:81 },
  { id:75, name:'Solapur Central Trading Co', territory:'Solapur', cluster:'Solapur Central', fill:83, overdue:14, psgap:5, active:267, target:335, strike:77, nm:5, stockout:2, lastOrder:2, asm:'Kedar Bhosale', conf:87, tdir:'stable', lastAction:'Monthly review done', lastIssueDaysAgo:19, primarySales:31.2, healthOverride:78 },
];

const flagReasonTemplates: Record<DistributorStatus, (d: typeof raw[0]) => string> = {
  'At Risk': (d) => `Flagged because fill rate dropped to ${d.fill}% (from ~${d.fill + 16}% three weeks ago), overdue is ${d.overdue} days, and secondary sales are lagging primary billed stock by ${d.psgap}%. Active outlet coverage at ${Math.round((d.active/d.target)*100)}% of target.`,
  'Watch': (d) => `Under watch — fill rate at ${d.fill}% (target 85%+), overdue at ${d.overdue} days. P/S gap of ${d.psgap}% indicates secondary pull is weaker than primary billing. ${d.nm} non-moving SKUs identified.`,
  'Healthy': (_d) => 'No active flags. Distributor is performing within healthy parameters across all key metrics.',
};

const actionTodayTemplates: Record<DistributorStatus, string> = {
  'At Risk': 'Assign ASM visit within 48 hours. Escalate fill-rate gap to supply planner. Review outstanding credit with finance. Push top 20 SKUs before scheme closure.',
  'Watch': 'Schedule call with distributor to review secondary sales pull. Check whether GT beat was dropped in low-velocity outlets. Review pending credit block if any.',
  'Healthy': 'Routine monthly performance review. Explore scope to increase outlet activation target. Discuss upcoming scheme roll-out plan.',
};

const consequenceTemplates: Record<DistributorStatus, string> = {
  'At Risk': 'If unaddressed in 7 days: overdue likely to cross 75 days triggering credit block, fill rate may fall below 60% causing stockouts in 25–30 outlets, and P/S gap will widen — risking primary billing cut next month.',
  'Watch': 'If unaddressed in 7 days: distributor may slip to At Risk status. Secondary sales will continue to lag, non-moving SKU burden will increase, and outlet activation could drop by 8–12%.',
  'Healthy': 'No immediate risk. Continue monitoring. Sustained performance qualifies for quarterly incentive scheme.',
};

const recommendedActionTemplates: Record<DistributorStatus, string> = {
  'At Risk': 'Assign ASM visit within 48h; escalate fill-rate issue to supply planner; review credit exposure with finance; push top 20 SKUs before scheme close.',
  'Watch': 'Schedule distributor review call; check GT beat plan; review non-moving SKU liquidation options; monitor secondary vs primary gap weekly.',
  'Healthy': 'Routine performance review; explore outlet expansion opportunity; align on next month\'s scheme targets.',
};

function getStatus(health: number): DistributorStatus {
  if (health >= 75) return 'Healthy';
  if (health >= 45) return 'Watch';
  return 'At Risk';
}

export const distributors: Distributor[] = raw.map((d) => {
  const status = getStatus(d.healthOverride);
  const secondary = parseFloat((d.primarySales * (1 - d.psgap / 100)).toFixed(1));
  const openAlerts = status === 'At Risk' ? Math.floor(d.nm / 2) + 3 :
                     status === 'Watch' ? Math.floor(d.nm / 3) + 1 : 0;

  return {
    id: d.id,
    distributor_name: d.name,
    territory: d.territory,
    city_cluster: d.cluster,
    health_score: d.healthOverride,
    status,
    primary_sales_mtd: d.primarySales,
    secondary_sales_mtd: secondary,
    ps_gap_percent: d.psgap,
    fill_rate_percent: d.fill,
    overdue_days: d.overdue,
    active_outlets: d.active,
    target_outlets: d.target,
    strike_rate_percent: d.strike,
    non_moving_sku_count: d.nm,
    stockout_incidents_30d: d.stockout,
    last_order_days_ago: d.lastOrder,
    last_action: d.lastAction,
    recommended_owner: d.asm,
    recommended_action: recommendedActionTemplates[status],
    confidence: d.conf,
    open_alerts_count: openAlerts,
    last_issue_date: issueDate(d.lastIssueDaysAgo),
    trend_30d: makeTrend(d.id, d.healthOverride, d.tdir),
    flag_reason: flagReasonTemplates[status](d),
    score_change_reason: d.tdir === 'declining'
      ? `Score declined by ~${Math.round(Math.random() * 5 + 4)} points in last 14 days driven by fill rate drop and widening P/S gap.`
      : d.tdir === 'improving'
      ? `Score improved by ~${Math.round(Math.random() * 4 + 3)} points over last 14 days; fill rate recovery and outlet activation gain.`
      : 'Score is stable. No significant change in last 14 days.',
    action_today: actionTodayTemplates[status],
    action_consequence: consequenceTemplates[status],
    trend_direction: d.tdir,
  };
});

export const territories = [...new Set(distributors.map(d => d.territory))].sort();
export const asms = [...new Set(distributors.map(d => d.recommended_owner))].sort();

export function getDistributorById(id: number): Distributor | undefined {
  return distributors.find(d => d.id === id);
}

export function getKPISummary() {
  const healthy = distributors.filter(d => d.status === 'Healthy').length;
  const watch = distributors.filter(d => d.status === 'Watch').length;
  const atRisk = distributors.filter(d => d.status === 'At Risk').length;
  const overdue = distributors.filter(d => d.overdue_days > 30).length;
  const fillCritical = distributors.filter(d => d.fill_rate_percent < 75).length;
  const inactiveOutletsSpike = distributors.filter(d => (d.active_outlets / d.target_outlets) < 0.70).length;
  return { healthy, watch, atRisk, overdue, fillCritical, inactiveOutletsSpike };
}
