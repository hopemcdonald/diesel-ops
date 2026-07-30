import React from "react";
import { Plus } from "lucide-react";
import { C, FONTS, btnStyle, statusTone } from "../lib/theme.js";
import { Panel, Badge, Table } from "./ui.jsx";
import { api } from "../lib/api.js";
import { useApiData } from "../lib/useApiData.js";
import { MOCK_ESTIMATES } from "../lib/mockData.js";

export default function EstimatesView() {
  const { data: estimates } = useApiData(api.estimates.list, MOCK_ESTIMATES);

  return (
    <Panel title="Estimates" action={<button style={btnStyle}><Plus size={13} /> New Estimate</button>}>
      <Table
        columns={["Estimate#", "Customer", "Vehicle", "Total", "Status", ""]}
        rows={estimates}
        renderRow={(e) => (
          <tr key={e.id} style={{ borderBottom: `1px solid ${C.line}` }}>
            <td style={{ padding: 10, fontFamily: FONTS.mono }}>{e.id}</td>
            <td style={{ padding: 10 }}>{e.customer_name}</td>
            <td style={{ padding: 10, color: C.muted }}>{e.unit_number || "—"}</td>
            <td style={{ padding: 10, fontFamily: FONTS.mono }}>${(e.total_cents / 100).toLocaleString()}</td>
            <td style={{ padding: 10 }}><Badge tone={statusTone(e.status)}>{e.status}</Badge></td>
            <td style={{ padding: 10 }}>
              {e.status === "approved" && (
                <span style={{ color: C.amber, fontSize: 12, cursor: "pointer" }}
                  onClick={() => api.estimates.convert(e.id).catch(() => {})}>
                  Convert to Work Order →
                </span>
              )}
            </td>
          </tr>
        )}
      />
    </Panel>
  );
}
