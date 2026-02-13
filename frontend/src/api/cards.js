const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export async function getCards() {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_BASE_URL}/cards`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error("Ошибка при загрузке карточек");
  }
  return response.json();
}
