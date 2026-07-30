import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import customers from "./routes/customers.js";
import vehicles from "./routes/vehicles.js";
import workOrders from "./routes/workOrders.js";
import estimates from "./routes/estimates.js";
import invoices from "./routes/invoices.js";
import parts from "./routes/parts.js";
import dashboard from "./routes/dashboard.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));

app.use("/api/customers", customers);
app.use("/api/vehicles", vehicles);
app.use("/api/work-orders", workOrders);
app.use("/api/estimates", estimates);
app.use("/api/invoices", invoices);
app.use("/api/parts", parts);
app.use("/api/dashboard", dashboard);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Diesel Ops API listening on :${port}`));
