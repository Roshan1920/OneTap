const API_BASE = "http://127.0.0.1:5000";

export async function installRole(role) {
  const res = await fetch(`${API_BASE}/install-role`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ role }),
  });

  if (!res.ok) {
    throw new Error("Failed to connect to agent");
  }

  return res.json();
}
