import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

// GET /api/work-orders  — joined view for the dashboard/table
router.get("/", async (req, res) => {
  const { rows } = await pool.query(`
    SELECT wo.*, c.name AS customer_name, v.unit_number, v.make, v.model,
           t.name AS technician_name
    FROM work_orders wo
    JOIN customers c ON c.id = wo.customer_id
    JOIN vehicles v ON v.id = wo.vehicle_id
    LEFT JOIN technicians t ON t.id = wo.technician_id
    ORDER BY wo.created_at DESC
  `);
  res.json(rows);
});

router.post("/", async (req, res) => {
  const { estimate_id, customer_id, vehicle_id, technician_id, priority, issue_description } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO work_orders
       (estimate_id, customer_id, vehicle_id, technician_id, priority, issue_description, downtime_start)
     VALUES ($1, $2, $3, $4, $5, $6, now()) RETURNING *`,
    [estimate_id, customer_id, vehicle_id, technician_id, priority || "medium", issue_description]
  );
  res.status(201).json(rows[0]);
});

// PATCH /api/work-orders/:id — status changes, hours, closing out downtime
router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { status, hours_logged, technician_id } = req.body;
  const closingOut = status === "completed";
  const { rows } = await pool.query(
    `UPDATE work_orders SET
       status = COALESCE($1, status),
       hours_logged = COALESCE($2, hours_logged),
       technician_id = COALESCE($3, technician_id),
       downtime_end = CASE WHEN $4 THEN now() ELSE downtime_end END
     WHERE id = $5 RETURNING *`,
    [status, hours_logged, technician_id, closingOut, id]
  );
  if (rows.length === 0) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

// POST /api/work-orders/:id/notes — tech notes + photos from mobile mechanic mode
router.post("/:id/notes", async (req, res) => {
  const { id } = req.params;
  const { technician_id, note, photo_url } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO tech_notes (work_order_id, technician_id, note, photo_url)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [id, technician_id, note, photo_url]
  );
  res.status(201).json(rows[0]);
});

router.get("/:id/notes", async (req, res) => {
  const { id } = req.params;
  const { rows } = await pool.query(
    "SELECT * FROM tech_notes WHERE work_order_id = $1 ORDER BY created_at ASC",
    [id]
  );
  res.json(rows);
});

export default router;
