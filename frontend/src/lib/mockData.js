// Fallback data so the UI is browsable before the backend/API is wired up.
// Shape matches what the real API returns (see backend/src/routes/*).

export const MOCK_WORK_ORDERS = [
  { id: "WO-2291", customer_name: "Hansen Freight (Fleet)", unit_number: "TRK-012", make: "Freightliner", model: "Cascadia", technician_name: "R. Ortiz", status: "in_progress", priority: "high", hours_logged: 6.5 },
  { id: "WO-2290", customer_name: "Dale Mercer", unit_number: null, make: "Ram", model: "3500", technician_name: "K. Boyd", status: "awaiting_parts", priority: "medium", hours_logged: 2.0 },
  { id: "WO-2288", customer_name: "Prairie Line Logistics (Fleet)", unit_number: "TRK-007", make: "Kenworth", model: "T680", technician_name: "R. Ortiz", status: "diagnosing", priority: "high", hours_logged: 1.5 },
  { id: "WO-2285", customer_name: "Sandra Fults", unit_number: null, make: "Chevy", model: "Silverado 2500HD", technician_name: "K. Boyd", status: "ready_for_pickup", priority: "low", hours_logged: 4.0 },
  { id: "WO-2281", customer_name: "Hansen Freight (Fleet)", unit_number: "TRK-021", make: "Volvo", model: "VNL", technician_name: "M. Diallo", status: "completed", priority: "medium", hours_logged: 3.5 },
];

export const MOCK_ESTIMATES = [
  { id: "EST-0114", customer_name: "Prairie Line Logistics (Fleet)", unit_number: "TRK-003", total_cents: 482000, status: "sent" },
  { id: "EST-0113", customer_name: "Dale Mercer", unit_number: null, total_cents: 115000, status: "approved" },
  { id: "EST-0112", customer_name: "J. Whitfield", unit_number: null, total_cents: 69000, status: "draft" },
  { id: "EST-0110", customer_name: "Hansen Freight (Fleet)", unit_number: "TRK-014", total_cents: 234000, status: "declined" },
];

export const MOCK_INVOICES = [
  { id: "INV-3381", customer_name: "Hansen Freight (Fleet)", amount_cents: 642000, status: "paid", due_date: "2026-07-02" },
  { id: "INV-3379", customer_name: "Sandra Fults", amount_cents: 118000, status: "unpaid", due_date: "2026-07-18" },
  { id: "INV-3374", customer_name: "Prairie Line Logistics (Fleet)", amount_cents: 926000, status: "overdue", due_date: "2026-07-05" },
  { id: "INV-3370", customer_name: "Dale Mercer", amount_cents: 41000, status: "paid", due_date: "2026-06-28" },
];

export const MOCK_CUSTOMERS = [
  { name: "Hansen Freight", type: "fleet", vehicles: 14, notes: "Net-30 terms, priority scheduling" },
  { name: "Prairie Line Logistics", type: "fleet", vehicles: 22, notes: "Requires PO number on all invoices" },
  { name: "Dale Mercer", type: "individual", vehicles: 1, notes: "Cash on completion" },
  { name: "Sandra Fults", type: "individual", vehicles: 2, notes: "Prefers text updates" },
];

export const MOCK_PARTS = [
  { sku: "INJ-6470", name: "Fuel Injector, DD15", qty_on_hand: 3, reorder_at: 5, unit_cost_cents: 41000, supplier: "FleetPro Parts" },
  { sku: "EGR-2210", name: "EGR Cooler Assembly", qty_on_hand: 1, reorder_at: 2, unit_cost_cents: 68500, supplier: "Diesel Direct" },
  { sku: "BRK-1180", name: "Brake Chamber, Type 30", qty_on_hand: 8, reorder_at: 4, unit_cost_cents: 6200, supplier: "FleetPro Parts" },
  { sku: "FLT-0044", name: "Fuel Filter, Primary", qty_on_hand: 26, reorder_at: 10, unit_cost_cents: 2400, supplier: "Diesel Direct" },
];

export const MOCK_SUMMARY = {
  open_work_orders: 4,
  outstanding_ar_cents: 1044000,
  low_stock_parts: 2,
  downtime_days_30d: "18.4",
};
