const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

export async function authenticate(path, email, password) {
  const response = await fetch(`${API_URL}/api/auth/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Authentication failed");
  localStorage.setItem("codeforge_token", data.token);
  return data.user;
}

export async function getCurrentUser() {
  const token = localStorage.getItem("codeforge_token");
  if (!token) return null;
  const response = await fetch(`${API_URL}/api/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    localStorage.removeItem("codeforge_token");
    return null;
  }
  return (await response.json()).user;
}