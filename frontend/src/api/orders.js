const API_URL = "http://localhost:3000";

export async function buyNow(cardId) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ cardId }),
  });
  if (!response.ok) {
    throw new Error("Ошибка при оформлении заказа");
  }
  return response.json();
}

export async function getMyOrders() {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/orders/my`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Не удалось загрузить заказы");
  return res.json();
}
