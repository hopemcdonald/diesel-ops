import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

router.get("/", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM parts ORDER BY name ASC");
  res.json(rows);
});

router.post("/", async (req, res) => {
  const { sku, name, qty_on_hand, reorder_at, unit_cost_cents, supplier } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO parts (sku, name, qty_on_hand, reorder_at, unit_cost_cents, supplier)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [sku, name, qty_on_hand || 0, reorder_at || 0, unit_cost_cents || 0, supplier]
  );
  res.status(201).json(rows[0]);
});

// PATCH /api/parts/:id — used to adjust qty when parts are used on a work order
router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { qty_on_hand } = req.body;
  const { rows } = await pool.query(
    `UPDATE parts SET qty_on_hand = COALESCE($1, qty_on_hand) WHERE id = $2 RETURNING *`,
    [qty_on_hand, id]
  );
  if (rows.length === 0) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

export default router;
