import React from "react";
import { Plus } from "lucide-react";
import { C, FONTS, btnStyle, statusTone } from "../lib/theme.js";
import { Panel, Badge, Table } from "./ui.jsx";
import { api } from "../lib/api.js";
import { useApiData } from "../lib/useApiData.js";
import { MOCK_WORK_ORDERS } from "../lib/mockData.js";

export default function WorkOrdersView() {
  const { data: workOrders } = useApiData(api.workOrders.list, MOCK_WORK_ORDERS);

  return (
    <Panel title="Work Orders" action={<button style={btnStyle}><Plus size={13} /> New Work Order</button>}>
      <Table
        columns={["WO#", "Customer", "Vehicle", "Tech", "Status", "Priority", "Hours Logged"]}
        rows={workOrders}
        renderRow={(w) => (
          <tr key={w.id} style={{ borderBottom: `1px solid ${C.line}` }}>
            <td style={{ padding: 10, fontFamily: FONTS.mono }}>{w.id}</td>
            <td style={{ padding: 10 }}>{w.customer_name}</td>
            <td style={{ padding: 10, color: C.muted }}>{w.unit_number ? `${w.unit_number} — ` : ""}{w.make} {w.model}</td>
            <td style={{ padding: 10 }}>{w.technician_name || "Unassigned"}</td>
            <td style={{ padding: 10 }}><Badge tone={statusTone(w.status)}>{w.status.replace("_", " ")}</Badge></td>
            <td style={{ padding: 10 }}><Badge tone={statusTone(w.priority)}>{w.priority}</Badge></td>
            <td style={{ padding: 10, fontFamily: FONTS.mono }}>{w.hours_logged}h</td>
          </tr>
        )}
      />
    </Panel>
  );
}
