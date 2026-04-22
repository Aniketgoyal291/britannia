Build a fully functional web application called “Britannia Distributor Action Console”.

Core purpose:
This is a narrow execution-augmentation system for one Britannia regional sales leader managing 75 distributors in one region. The system does not replace judgment. It ranks distributor risk daily, explains why a distributor is flagged, and recommends the next best action to the right owner. The app must feel clutter-free, practical, and operationally credible for an FMCG sales leader.

Audience:
Regional Sales Manager / Cluster Sales Head in a large FMCG company like Britannia. This person is responsible for distributor performance, fill rate, collections, outlet activation, and sales execution across a region. They are field-smart and hate fluffy analytics. The UI must be serious, efficient, and action-first.

Design direction:
Minimal, enterprise-grade, not flashy.
No generic AI gradients.
No neon.
No excessive cards.
Very clean hierarchy.
Use a light theme by default with optional dark mode.
Think: McKinsey-style clarity + modern FMCG operating dashboard.
Colors: off-white background, charcoal text, muted greys, one deep blue-green accent, one amber warning, one red risk color, one green healthy color.
Typography: clean sans-serif like Inter / Manrope / General Sans.
Spacing: disciplined, airy, premium.
All screens must feel usable by a real sales leader at 8:30 AM.

App structure:
Single-page app with left navigation and one main operating dashboard.
Top navigation includes:
- Region selector
- Date
- Search distributor
- Filter button
- Export button
- User profile

Left nav:
- Dashboard
- Distributor List
- Alerts
- Action Queue
- Performance Trends
- Settings

Main dashboard requirements:
1. Header:
- Title: Britannia Distributor Action Console
- Subtitle: West Maharashtra Region
- Summary line: “75 distributors monitored | 14 need action today | 5 critical”

2. KPI strip:
Show 6 tiles:
- Healthy distributors
- Watchlist distributors
- At-risk distributors
- Overdue distributors
- Fill-rate critical distributors
- Inactive outlet spike distributors

3. Primary layout:
Three-column structure.

Left column:
Distributor ranking table with 75 distributors.
Columns:
- Rank
- Distributor name
- Territory
- Health score
- Status badge
- Last issue date
- Open alerts count
- Recommended owner
Rows must be sortable and filterable.
Clicking a row updates the center and right panels.

Center column:
Selected distributor deep-dive panel.
Show:
- Distributor name
- Territory map tag
- Health score gauge
- 30-day trend sparkline
- Primary sales
- Secondary sales
- P/S gap %
- Fill rate %
- DSO / overdue days
- Active outlets vs target
- Non-moving SKU count
- Stockout incidents
- Last order date
- Last action taken
Add a “Why flagged” explanation module in plain English.
Example:
“Flagged because fill rate dropped from 91% to 74% in 7 days, overdue is 34 days, and secondary sales are lagging billed stock by 18%.”

Right column:
Action recommendation engine panel.
Show:
- Priority level
- Recommended action
- Owner
- Due date
- Expected KPI impact
- Confidence level
- Quick buttons:
  - Assign to ASM
  - Mark reviewed
  - Escalate to supply
  - Escalate to finance
  - Send distributor follow-up
  - Add field note

4. Alerts section below:
Grouped into:
- Fill rate risk
- Overdue / collection risk
- P/S mismatch
- Inactive outlet spike
- Non-moving SKU issue
- Repeat stockout issue
Each alert must have:
- Distributor
- Trigger
- Severity
- Suggested action
- ETA to resolve

5. Trends section:
Show charts for:
- Health score trend over 30 days
- At-risk distributor count trend
- Fill-rate issue trend
- Outlet activation trend
- Overdue bucket trend
Charts should be simple, clean line/bar charts.

Functional behavior:
- Clicking a distributor updates the deep-dive and action panel.
- Filters:
  - Status
  - Territory
  - Risk type
  - Owner
  - Last updated
- Search must work across distributor and territory.
- Alert badges must update dynamically.
- Use realistic mock data and interactions.

Data model:
Create 75 realistic distributors under one regional leader.
Fields per distributor:
- id
- distributor_name
- territory
- city_cluster
- health_score
- status (Healthy / Watch / At Risk)
- primary_sales_mtd
- secondary_sales_mtd
- ps_gap_percent
- fill_rate_percent
- overdue_days
- active_outlets
- target_outlets
- strike_rate_percent
- non_moving_sku_count
- stockout_incidents_30d
- last_order_days_ago
- last_action
- recommended_owner
- recommended_action
- confidence
- open_alerts_count

Generate territories across a realistic West Maharashtra cluster:
Mumbai Urban, Mumbai Suburban, Thane, Navi Mumbai, Pune, Nashik, Solapur, Kolhapur, Sangli, Goa-adjacent belt, Rural MMR.
Use realistic FMCG-style distributor names such as:
Shree Ganesh Traders, Laxmi Enterprises, Om Sai Distributors, Balaji Agencies, etc.
Use varied health scores so the dashboard has:
- around 20 Healthy
- around 45–50 Watch
- around 5–10 At Risk

Health score logic in app:
Display an explainable weighted score:
- fill rate 25%
- overdue 20%
- primary-secondary gap 15%
- active outlet trend 15%
- strike rate 10%
- stockout recurrence 10%
- non-moving SKU burden 5%

Add plain-English explanation blocks:
- “Why this score changed”
- “What the user should do today”
- “What happens if no action is taken in 7 days”

User experience principles:
- This app is for speed.
- Must feel like a control room, not a BI dashboard.
- Reduce cognitive load.
- Use progressive disclosure.
- Show only essential information first.
- Detailed information appears only when a distributor is selected.
- Keep it highly skimmable.

Prototype interactions:
- Dashboard opens on ranked distributor list.
- User clicks an At Risk distributor.
- Center panel updates with deep details.
- Right panel shows recommended action:
  “Assign ASM visit within 48 hours; escalate fill-rate issue to supply planner; review credit exposure with finance.”
- User can mark reviewed, assign owner, and leave a note.

Include sample notes / tasks:
- “Follow up on delayed order cycle.”
- “Check whether GT beat dropped in low-velocity outlets.”
- “Review pending credit block.”
- “Push top 20 SKUs before scheme close.”
- “Liquidate tail SKUs via targeted outlet activation.”

Screens to create:
1. Main dashboard
2. Full distributor list view
3. Alerts inbox
4. Distributor deep-dive page
5. Action queue page
6. Mobile-responsive compact dashboard

Visual extras:
- Use compact sparklines
- Use score chips
- Use health gauge
- Use expandable risk rationale cards
- Use clean tables with sticky headers
- Use subtle hover states
- Use no visual clutter

Important:
This is not a generic AI app.
Do not over-brand AI.
Position AI only in the background as the ranking and reasoning engine.
The foreground should say:
- Prioritize faster
- See risks sooner
- Act earlier
- Improve distributor response velocity

Add a small footer caption:
“AI-assisted prioritization. Human-led execution.”