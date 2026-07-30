import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

router.get("/", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM vehicles ORDER BY created_at DESC");
  res.json(rows);
});

router.post("/", async (req, res) => {
  const { customer_id, unit_number, make, model, vin, mileage } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO vehicles (customer_id, unit_number, make, model, vin, mileage)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [customer_id, unit_number, make, model, vin, mileage]
  );
  res.status(201).json(rows[0]);
});

router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { mileage } = req.body;
  const { rows } = await pool.query(
    `UPDATE vehicles SET mileage = COALESCE($1, mileage) WHERE id = $2 RETURNING *`,
    [mileage, id]
  );
  if (rows.length === 0) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

export default router;
