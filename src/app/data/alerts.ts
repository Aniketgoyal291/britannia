export type AlertType = 'fill_rate' | 'overdue' | 'ps_mismatch' | 'inactive_outlets' | 'non_moving_sku' | 'repeat_stockout';
export type AlertSeverity = 'Critical' | 'High' | 'Medium';

export interface Alert {
  id: number;
  type: AlertType;
  distributor_id: number;
  distributor_name: string;
  territory: string;
  trigger: string;
  severity: AlertSeverity;
  suggested_action: string;
  eta_to_resolve: string;
  created_date: string;
  is_read: boolean;
}

export const alerts: Alert[] = [
  // Fill Rate Risk
  { id:1, type:'fill_rate', distributor_id:1, distributor_name:'Konkan Traders Ltd', territory:'Goa-adjacent belt', trigger:'Fill rate dropped from 78% to 62% in 7 days — below critical threshold of 70%', severity:'Critical', suggested_action:'Escalate to supply planner; ASM to visit and verify order placement process', eta_to_resolve:'48 hours', created_date:'19 Apr 2026', is_read:false },
  { id:2, type:'fill_rate', distributor_id:5, distributor_name:'Vita Commercial Traders', territory:'Sangli', trigger:'Fill rate at 63% — 3rd consecutive week below 70%. No order placed in last 9 days', severity:'Critical', suggested_action:'ASM to call distributor owner today; check pending credit block', eta_to_resolve:'48 hours', created_date:'20 Apr 2026', is_read:false },
  { id:3, type:'fill_rate', distributor_id:2, distributor_name:'Jawhar Agro Agencies', territory:'Rural MMR', trigger:'Fill rate at 65% vs. 84% 30 days ago. Last order 7 days ago — unusual for this account', severity:'High', suggested_action:'Verify warehouse stock levels; check if seasonal demand drop is real or systemic', eta_to_resolve:'72 hours', created_date:'19 Apr 2026', is_read:false },
  { id:4, type:'fill_rate', distributor_id:42, distributor_name:'Bhiwandi Logistics Traders', territory:'Thane', trigger:'Fill rate at 74% and declining. P/S gap widening to 14%', severity:'High', suggested_action:'Review secondary sales data; push for outlet beat coverage check', eta_to_resolve:'5 days', created_date:'18 Apr 2026', is_read:true },
  { id:5, type:'fill_rate', distributor_id:54, distributor_name:'Dharavi Enterprises', territory:'Mumbai Urban', trigger:'Fill rate at 73%. Urban account — typically above 85%. Decline started 18 days ago', severity:'High', suggested_action:'Premium ASM review needed; check if competition SKUs are displacing Britannia', eta_to_resolve:'5 days', created_date:'17 Apr 2026', is_read:false },

  // Overdue / Collection Risk
  { id:6, type:'overdue', distributor_id:1, distributor_name:'Konkan Traders Ltd', territory:'Goa-adjacent belt', trigger:'Overdue at 67 days — highest in region. Credit limit likely to trigger block within 5 days', severity:'Critical', suggested_action:'Finance team to call distributor MD; field rep to visit and collect post-dated cheques', eta_to_resolve:'5 days', created_date:'20 Apr 2026', is_read:false },
  { id:7, type:'overdue', distributor_id:5, distributor_name:'Vita Commercial Traders', territory:'Sangli', trigger:'Overdue at 58 days and increasing. No partial payment in last 21 days', severity:'Critical', suggested_action:'Escalate to finance; RSM to get involved in negotiation; review credit limit', eta_to_resolve:'7 days', created_date:'19 Apr 2026', is_read:false },
  { id:8, type:'overdue', distributor_id:2, distributor_name:'Jawhar Agro Agencies', territory:'Rural MMR', trigger:'Overdue at 54 days. Rural account — seasonal cashflow constraint possible', severity:'High', suggested_action:'ASM to visit; discuss payment plan; check if scheme benefit can offset overdue', eta_to_resolve:'10 days', created_date:'18 Apr 2026', is_read:true },
  { id:9, type:'overdue', distributor_id:3, distributor_name:'Pandharpur Distributors', territory:'Solapur', trigger:'Overdue at 48 days. Historically never crossed 30 days — investigate trigger event', severity:'High', suggested_action:'Check if any supply-side issue led to unsold stock; coordinate with finance on repayment schedule', eta_to_resolve:'7 days', created_date:'17 Apr 2026', is_read:false },
  { id:10, type:'overdue', distributor_id:4, distributor_name:'Ozar Valley Agencies', territory:'Nashik', trigger:'Overdue at 44 days. Finance flagged for review. Credit limit nearly exhausted', severity:'High', suggested_action:'Finance to put account on watch; ASM to confirm order pipeline is clean', eta_to_resolve:'7 days', created_date:'18 Apr 2026', is_read:true },

  // P/S Mismatch
  { id:11, type:'ps_mismatch', distributor_id:1, distributor_name:'Konkan Traders Ltd', territory:'Goa-adjacent belt', trigger:'P/S gap at 24% — billed stock significantly exceeds secondary sales. Unsold inventory risk high', severity:'Critical', suggested_action:'Verify outlet-level offtake; check if stock is stuck in distributor warehouse; push activation drive', eta_to_resolve:'7 days', created_date:'18 Apr 2026', is_read:false },
  { id:12, type:'ps_mismatch', distributor_id:5, distributor_name:'Vita Commercial Traders', territory:'Sangli', trigger:'P/S gap at 22% for 2 consecutive months. Secondary sales not recovering despite scheme push', severity:'High', suggested_action:'Review outlet-wise secondary data; identify which SKUs have zero offtake; targeted liquidation drive', eta_to_resolve:'10 days', created_date:'17 Apr 2026', is_read:false },
  { id:13, type:'ps_mismatch', distributor_id:53, distributor_name:'Kurla Distributors', territory:'Mumbai Urban', trigger:'P/S gap at 14% — unusual for high-velocity Mumbai urban account. Check GT beat coverage', severity:'High', suggested_action:'ASM to verify beat schedule and outlet coverage; check whether competitor promotions are active', eta_to_resolve:'5 days', created_date:'19 Apr 2026', is_read:false },
  { id:14, type:'ps_mismatch', distributor_id:26, distributor_name:'Kolhapur Central Agencies', territory:'Kolhapur', trigger:'P/S gap widening to 13% in current month vs 8% last month. 3-week trend of decline', severity:'High', suggested_action:'Review scheme uptake by SKU; push distributor to increase secondary push to GT outlets', eta_to_resolve:'7 days', created_date:'16 Apr 2026', is_read:true },

  // Inactive Outlet Spike
  { id:15, type:'inactive_outlets', distributor_id:2, distributor_name:'Jawhar Agro Agencies', territory:'Rural MMR', trigger:'Active outlets at 64% of target. 38 outlets marked inactive vs 12 last month — sudden spike', severity:'Critical', suggested_action:'ASM to physically verify 10 sample inactive outlets; check if beat plan was modified', eta_to_resolve:'48 hours', created_date:'20 Apr 2026', is_read:false },
  { id:16, type:'inactive_outlets', distributor_id:6, distributor_name:'Talasari Rural Agencies', territory:'Rural MMR', trigger:'Active outlets at 61% of target. Rural cluster — seasonal migration of outlet owners possible', severity:'High', suggested_action:'Verify seasonality factor; reassign beats if required; review low-velocity outlet list', eta_to_resolve:'5 days', created_date:'19 Apr 2026', is_read:false },
  { id:17, type:'inactive_outlets', distributor_id:54, distributor_name:'Dharavi Enterprises', territory:'Mumbai Urban', trigger:'74% active outlet coverage in dense urban area. Below expected 90%+ for this cluster', severity:'High', suggested_action:'Urban beat review with ASM; check if outlet was shut down or switched to competitor', eta_to_resolve:'5 days', created_date:'17 Apr 2026', is_read:true },

  // Non-Moving SKU Issue
  { id:18, type:'non_moving_sku', distributor_id:1, distributor_name:'Konkan Traders Ltd', territory:'Goa-adjacent belt', trigger:'18 non-moving SKUs in inventory. Stock aging beyond 45 days — expiry risk on 3 SKUs', severity:'Critical', suggested_action:'Liquidate tail SKUs via targeted outlet activation drive; check expiry dates; initiate returns if needed', eta_to_resolve:'7 days', created_date:'16 Apr 2026', is_read:false },
  { id:19, type:'non_moving_sku', distributor_id:5, distributor_name:'Vita Commercial Traders', territory:'Sangli', trigger:'17 non-moving SKUs. Same SKUs have been non-moving for 3 months — systematic issue', severity:'High', suggested_action:'Review if these SKUs have any local market fit; discuss with brand team on promotions; push for returns', eta_to_resolve:'10 days', created_date:'15 Apr 2026', is_read:true },
  { id:20, type:'non_moving_sku', distributor_id:42, distributor_name:'Bhiwandi Logistics Traders', territory:'Thane', trigger:'10 non-moving SKUs. New launches from last quarter not achieving offtake', severity:'Medium', suggested_action:'Push new launches through retailer sampling; activate scheme for top 5 stagnant SKUs', eta_to_resolve:'14 days', created_date:'14 Apr 2026', is_read:true },

  // Repeat Stockout
  { id:21, type:'repeat_stockout', distributor_id:1, distributor_name:'Konkan Traders Ltd', territory:'Goa-adjacent belt', trigger:'8 stockout incidents in 30 days — highest in region. Core SKUs (Good Day, Marie Gold) running out repeatedly', severity:'Critical', suggested_action:'Immediate replenishment order; increase safety stock norms; verify supply planner has flagged this account', eta_to_resolve:'24 hours', created_date:'21 Apr 2026', is_read:false },
  { id:22, type:'repeat_stockout', distributor_id:5, distributor_name:'Vita Commercial Traders', territory:'Sangli', trigger:'7 stockout incidents in 30 days. High-velocity SKUs affected — likely causing outlet disengagement', severity:'Critical', suggested_action:'Emergency stock replenishment; ASM to confirm order frequency; review distributor ordering behavior', eta_to_resolve:'48 hours', created_date:'20 Apr 2026', is_read:false },
  { id:23, type:'repeat_stockout', distributor_id:2, distributor_name:'Jawhar Agro Agencies', territory:'Rural MMR', trigger:'7 stockout incidents in 30 days. Rural account — logistics delays may be contributing factor', severity:'High', suggested_action:'Check if last-mile logistics is the issue; coordinate with depot team on priority dispatch', eta_to_resolve:'72 hours', created_date:'19 Apr 2026', is_read:false },
  { id:24, type:'repeat_stockout', distributor_id:50, distributor_name:'Turbhe Distributors', territory:'Navi Mumbai', trigger:'4 stockout incidents in 30 days. Increasing trend — was 1 incident per month previously', severity:'Medium', suggested_action:'Review ordering pattern; increase order frequency from weekly to twice-weekly for core SKUs', eta_to_resolve:'7 days', created_date:'18 Apr 2026', is_read:true },
];

export const alertTypeLabels: Record<AlertType, string> = {
  fill_rate: 'Fill Rate Risk',
  overdue: 'Overdue / Collection Risk',
  ps_mismatch: 'P/S Mismatch',
  inactive_outlets: 'Inactive Outlet Spike',
  non_moving_sku: 'Non-Moving SKU Issue',
  repeat_stockout: 'Repeat Stockout Issue',
};
