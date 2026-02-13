import { useEffect, useState } from "react";
import { getProfile } from "../api/user";
import { getMyOrders } from "../api/orders";
import "./ProfilePage.css";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("profile"); // profile | orders

  useEffect(() => {
    Promise.all([getProfile(), getMyOrders()])
      .then(([profileData, ordersData]) => {
        setProfile(profileData);
        setOrders(ordersData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Загрузка профиля...</div>;

  return (
    <div className="profile-container">
      <h1>Личный кабинет</h1>

      {/* Табы */}
      <div className="profile-tabs">
        <button
          className={`tab ${activeTab === "profile" ? "active" : ""}`}
          onClick={() => setActiveTab("profile")}
        >
          Профиль
        </button>
        <button
          className={`tab ${activeTab === "orders" ? "active" : ""}`}
          onClick={() => setActiveTab("orders")}
        >
          Мои заказы
        </button>
      </div>

      {/* Вкладка Профиль */}
      {activeTab === "profile" && profile && (
        <div className="profile-info">
          <div className="info-row">
            <span className="info-label">Имя:</span>
            <span className="info-value">{profile.name}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Email:</span>
            <span className="info-value">{profile.email}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Город:</span>
            <span className="info-value">{profile.city || "Не указан"}</span>
          </div>
        </div>
      )}

      {/* Вкладка Заказы */}
      {activeTab === "orders" && (
        <div className="profile-orders">
          {orders.length === 0 ? (
            <p className="no-orders">У вас пока нет заказов</p>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <span className="order-id">Заказ #{order.id}</span>
                    <span className="order-date">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="order-items">
                    {order.items?.map((item) => (
                      <div key={item.id} className="order-item">
                        <span className="item-name">{item.card?.name}</span>
                        <span className="item-price">
                          {item.price?.toLocaleString()}₽
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="order-total">
                    Итого: {order.total?.toLocaleString()}₽
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
