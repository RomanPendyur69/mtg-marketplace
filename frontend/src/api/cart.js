const API_URL = "http://localhost:3000";

export async function getCart() {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/api/cart`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error("Ошибка при загрузке корзины");
  }
  return response.json();
}

export async function addToCart(cardId) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/api/cart`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ cardId }),
  });
  if (!response.ok) {
    throw new Error("Ошибка при добавлении в корзину");
  }
  return response.json();
}

export async function removeFromCart(itemId) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/api/cart/${itemId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error("Ошибка при удалении из корзины");
  }
  return response.json();
}

export async function checkout() {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/api/cart/checkout`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error("Ошибка при оформлении заказа");
  }
  return response.json();
}
