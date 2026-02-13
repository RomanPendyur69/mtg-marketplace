const API_URL = "http://localhost:3000";

export async function getProfile() {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/users/me`, {
    headers: { "Authorization": `Bearer ${token}` }
  });
  if (!res.ok) throw new Error("Не удалось загрузить профиль");
  return res.json();
}

