const API_ROOT =
  import.meta.env.VITE_API_BASE_URL ||
  "https://voiceai-agentic-orchestrator.onrender.com";

const BASE = `${API_ROOT}/api`;

async function req(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...opts.headers },
    ...opts,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new Error(`${res.status}: ${text}`);
  }
  return res.json();
}

export const api = {
  getCompanies:    ()            => req("/companies"),
  getCustomers:    (cid)         => req(`/companies/${cid}/customers`),
  getCustomer:     (id)          => req(`/customers/${id}`),
  getCustomerCalls:(id)          => req(`/customers/${id}/calls`),
  triggerCampaign: (cid)         => req(`/companies/${cid}/trigger-campaign`, { method: "POST" }),
  getAnalytics:    (cid)         => req(`/companies/${cid}/analytics`),
  reviewLead:      (id, body)    => req(`/customers/${id}/review`, { method: "POST", body: JSON.stringify(body) }),
};

export function createSSE(companyId, onMessage, onError) {
  const es = new EventSource(`${BASE}/companies/${companyId}/stream`);
  es.onmessage = (e) => { try { onMessage(JSON.parse(e.data)); } catch {} };
  es.onerror   = () => { onError?.(); es.close(); };
  return () => es.close();
}
