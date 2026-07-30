import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

// GET /api/dashboard/summary — the numbers behind the gauge cluster
router.get("/summary", async (req, res) => {
  const openWOs = await pool.query(
    "SELECT COUNT(*) FROM work_orders WHERE status != 'completed'"
  );
  const outstandingAR = await pool.query(
    "SELECT COALESCE(SUM(amount_cents), 0) AS total FROM invoices WHERE status != 'paid'"
  );
  const lowStock = await pool.query(
    "SELECT COUNT(*) FROM parts WHERE qty_on_hand <= reorder_at"
  );
  const downtimeDays = await pool.query(`
    SELECT COALESCE(SUM(
      EXTRACT(EPOCH FROM (COALESCE(downtime_end, now()) - downtime_start)) / 86400
    ), 0) AS days
    FROM work_orders
    WHERE downtime_start IS NOT NULL
      AND downtime_start > now() - interval '30 days'
  `);

  res.json({
    open_work_orders: Number(openWOs.rows[0].count),
    outstanding_ar_cents: Number(outstandingAR.rows[0].total),
    low_stock_parts: Number(lowStock.rows[0].count),
    downtime_days_30d: Number(downtimeDays.rows[0].days).toFixed(1),
  });
});

// GET /api/dashboard/cost-leaders — vehicles costing the most (for the ranking panel)
router.get("/cost-leaders", async (req, res) => {
  const { rows } = await pool.query(`
    SELECT v.unit_number, v.make, v.model,
           COALESCE(SUM(i.amount_cents), 0) AS total_cost_cents
    FROM vehicles v
    LEFT JOIN work_orders wo ON wo.vehicle_id = v.id
    LEFT JOIN invoices i ON i.work_order_id = wo.id
    GROUP BY v.id
    ORDER BY total_cost_cents DESC
    LIMIT 10
  `);
  res.json(rows);
});

export default router;
