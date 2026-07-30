import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

router.get("/", async (req, res) => {
  const { rows } = await pool.query(`
    SELECT i.*, c.name AS customer_name
    FROM invoices i
    JOIN customers c ON c.id = i.customer_id
    ORDER BY i.created_at DESC
  `);
  res.json(rows);
});

router.post("/", async (req, res) => {
  const { work_order_id, customer_id, amount_cents, due_date } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO invoices (work_order_id, customer_id, amount_cents, due_date)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [work_order_id, customer_id, amount_cents, due_date]
  );
  res.status(201).json(rows[0]);
});

router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const { rows } = await pool.query(
    `UPDATE invoices SET status = COALESCE($1, status) WHERE id = $2 RETURNING *`,
    [status, id]
  );
  if (rows.length === 0) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

export default router;
