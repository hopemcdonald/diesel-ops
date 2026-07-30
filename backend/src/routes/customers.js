import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

// GET /api/customers
router.get("/", async (req, res) => {
  const { rows } = await pool.query(
    "SELECT * FROM customers ORDER BY created_at DESC"
  );
  res.json(rows);
});

// GET /api/customers/:id  (includes their vehicles)
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const customer = await pool.query("SELECT * FROM customers WHERE id = $1", [id]);
  if (customer.rows.length === 0) return res.status(404).json({ error: "Not found" });
  const vehicles = await pool.query("SELECT * FROM vehicles WHERE customer_id = $1", [id]);
  res.json({ ...customer.rows[0], vehicles: vehicles.rows });
});

// POST /api/customers
router.post("/", async (req, res) => {
  const { name, type, billing_terms, notes } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO customers (name, type, billing_terms, notes)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [name, type, billing_terms, notes]
  );
  res.status(201).json(rows[0]);
});

// PATCH /api/customers/:id
router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, billing_terms, notes } = req.body;
  const { rows } = await pool.query(
    `UPDATE customers SET
       name = COALESCE($1, name),
       billing_terms = COALESCE($2, billing_terms),
       notes = COALESCE($3, notes)
     WHERE id = $4 RETURNING *`,
    [name, billing_terms, notes, id]
  );
  if (rows.length === 0) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

export default router;
