import React from "react";
import { Plus, AlertTriangle } from "lucide-react";
import { C, FONTS, btnStyle } from "../lib/theme.js";
import { Panel, Badge, Table } from "./ui.jsx";
import { api } from "../lib/api.js";
import { useApiData } from "../lib/useApiData.js";
import { MOCK_PARTS } from "../lib/mockData.js";

export default function InventoryView() {
  const { data: parts } = useApiData(api.parts.list, MOCK_PARTS);

  return (
    <Panel title="Parts Inventory" action={<button style={btnStyle}><Plus size={13} /> Add Part</button>}>
      <Table
        columns={["SKU", "Part", "Qty on Hand", "Reorder At", "Cost", "Supplier", ""]}
        rows={parts}
        renderRow={(p) => (
          <tr key={p.sku} style={{ borderBottom: `1px solid ${C.line}` }}>
            <td style={{ padding: 10, fontFamily: FONTS.mono }}>{p.sku}</td>
            <td style={{ padding: 10 }}>{p.name}</td>
            <td style={{ padding: 10, fontFamily: FONTS.mono }}>{p.qty_on_hand}</td>
            <td style={{ padding: 10, color: C.muted, fontFamily: FONTS.mono }}>{p.reorder_at}</td>
            <td style={{ padding: 10, fontFamily: FONTS.mono }}>${(p.unit_cost_cents / 100).toFixed(2)}</td>
            <td style={{ padding: 10, color: C.muted }}>{p.supplier}</td>
            <td style={{ padding: 10 }}>
              {p.qty_on_hand <= p.reorder_at && <Badge tone="rust"><AlertTriangle size={11} />Reorder</Badge>}
            </td>
          </tr>
        )}
      />
    </Panel>
  );
}
