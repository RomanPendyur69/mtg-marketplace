const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export const api = {
  auth: {
    register: (data) =>
      fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }),
    login: (data) =>
      fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }),
    logout: () => {
      localStorage.removeItem("token");
      return Promise.resolve();
    },
  },
  cards: {
    getAll: (params) => {
      const token = localStorage.getItem("token");
      return fetch(`${API_BASE_URL}/cards?${new URLSearchParams(params)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    create: (data) => {
      const token = localStorage.getItem("token");
      return fetch(`${API_BASE_URL}/cards`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });
    },
  },
  cart: {
    add: (data) => {
      const token = localStorage.getItem("token");
      return fetch(`${API_BASE_URL}/cart`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
    },
    get: () => {
      const token = localStorage.getItem("token");
      return fetch(`${API_BASE_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    remove: (itemId) => {
      const token = localStorage.getItem("token");
      return fetch(`${API_BASE_URL}/cart/${itemId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    checkout: () => {
      const token = localStorage.getItem("token");
      return fetch(`${API_BASE_URL}/cart/checkout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    },
  },
  orders: {
    buyNow: (data) => {
      const token = localStorage.getItem("token");
      return fetch(`${API_BASE_URL}/orders`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
    },
    getMyOrders: () => {
      const token = localStorage.getItem("token");
      return fetch(`${API_BASE_URL}/orders/my`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
  },
  user: {
    getProfile: () => {
      const token = localStorage.getItem("token");
      return fetch(`${API_BASE_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
  },
};
