import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

router.get("/", async (req, res) => {
  const { rows } = await pool.query(`
    SELECT e.*, c.name AS customer_name, v.unit_number, v.make, v.model
    FROM estimates e
    JOIN customers c ON c.id = e.customer_id
    JOIN vehicles v ON v.id = e.vehicle_id
    ORDER BY e.created_at DESC
  `);
  res.json(rows);
});

router.post("/", async (req, res) => {
  const { customer_id, vehicle_id, total_cents } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO estimates (customer_id, vehicle_id, total_cents)
     VALUES ($1, $2, $3) RETURNING *`,
    [customer_id, vehicle_id, total_cents || 0]
  );
  res.status(201).json(rows[0]);
});

router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { status, total_cents } = req.body;
  const { rows } = await pool.query(
    `UPDATE estimates SET
       status = COALESCE($1, status),
       total_cents = COALESCE($2, total_cents)
     WHERE id = $3 RETURNING *`,
    [status, total_cents, id]
  );
  if (rows.length === 0) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

// POST /api/estimates/:id/convert — approved estimate becomes a work order
router.post("/:id/convert", async (req, res) => {
  const { id } = req.params;
  const est = await pool.query("SELECT * FROM estimates WHERE id = $1", [id]);
  if (est.rows.length === 0) return res.status(404).json({ error: "Not found" });
  const e = est.rows[0];
  if (e.status !== "approved") {
    return res.status(400).json({ error: "Only approved estimates can be converted" });
  }
  const wo = await pool.query(
    `INSERT INTO work_orders (estimate_id, customer_id, vehicle_id, downtime_start)
     VALUES ($1, $2, $3, now()) RETURNING *`,
    [e.id, e.customer_id, e.vehicle_id]
  );
  res.status(201).json(wo.rows[0]);
});

export default router;
