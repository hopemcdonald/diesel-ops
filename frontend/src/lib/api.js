const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`);
  return res.json();
}

export const api = {
  customers: {
    list: () => request("/customers"),
    get: (id) => request(`/customers/${id}`),
    create: (data) => request("/customers", { method: "POST", body: JSON.stringify(data) }),
  },
  vehicles: {
    list: () => request("/vehicles"),
    create: (data) => request("/vehicles", { method: "POST", body: JSON.stringify(data) }),
  },
  workOrders: {
    list: () => request("/work-orders"),
    create: (data) => request("/work-orders", { method: "POST", body: JSON.stringify(data) }),
    update: (id, data) => request(`/work-orders/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    addNote: (id, data) => request(`/work-orders/${id}/notes`, { method: "POST", body: JSON.stringify(data) }),
  },
  estimates: {
    list: () => request("/estimates"),
    create: (data) => request("/estimates", { method: "POST", body: JSON.stringify(data) }),
    convert: (id) => request(`/estimates/${id}/convert`, { method: "POST" }),
  },
  invoices: {
    list: () => request("/invoices"),
    create: (data) => request("/invoices", { method: "POST", body: JSON.stringify(data) }),
  },
  parts: {
    list: () => request("/parts"),
    create: (data) => request("/parts", { method: "POST", body: JSON.stringify(data) }),
  },
  dashboard: {
    summary: () => request("/dashboard/summary"),
    costLeaders: () => request("/dashboard/cost-leaders"),
  },
};
