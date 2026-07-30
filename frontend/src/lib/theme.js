export const C = {
  bg: "#14171A", panel: "#1D2226", panelAlt: "#242A2F", line: "#31383E",
  amber: "#F2A93B", steel: "#6C93AA", rust: "#C15A3C", green: "#7FA65C",
  text: "#EDEAE3", muted: "#8B9198",
};

export const FONTS = {
  display: "'Oswald', sans-serif",
  body: "'Inter', sans-serif",
  mono: "'IBM Plex Mono', monospace",
};

export const btnStyle = {
  display: "inline-flex", alignItems: "center", gap: 6, background: C.amber, color: "#1A1300",
  border: "none", padding: "8px 12px", fontFamily: FONTS.display, fontSize: 11.5,
  letterSpacing: "0.04em", textTransform: "uppercase", cursor: "pointer",
};

export function statusTone(status) {
  if (["completed", "paid", "approved", "ready_for_pickup"].includes(status)) return "green";
  if (["awaiting_parts", "overdue", "declined", "high"].includes(status)) return "rust";
  if (["in_progress", "sent", "diagnosing"].includes(status)) return "amber";
  return "steel";
}
