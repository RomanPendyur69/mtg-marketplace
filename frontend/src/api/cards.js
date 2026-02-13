const API_URL = "http://localhost:3000";

export async function getCards() {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/cards`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Ошибка при загрузке карточек");
  }

  return response.json();
}