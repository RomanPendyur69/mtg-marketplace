import { useEffect, useState } from "react";
import { getCart, removeFromCart, checkout } from "../api/cart";
import "./CartPage.css";

export default function CartPage() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const data = await getCart();
      setCart(data);
    } catch (error) {
      console.error("Ошибка загрузки корзины:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await removeFromCart(itemId);
      await loadCart(); // перезагружаем корзину
    } catch (error) {
      console.error("Ошибка удаления из корзины:", error);
      alert("Ошибка при удалении");
    }
  };

  const handleCheckout = async () => {
    setProcessing(true);
    try {
      await checkout();
      alert("Заказ успешно оформлен!");
      await loadCart(); // корзина должна стать пустой
    } catch (error) {
      console.error("Ошибка при оформлении заказа:", error);
      alert("Ошибка при оформлении заказа");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <div className="loading">Загрузка корзины...</div>;
  if (!cart || cart.items.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Корзина пуста</h2>
        <p>Добавьте карточки из каталога</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Корзина</h1>
      <div className="cart-items">
        {cart.items.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              <img
                src={
                  item.card.image
                    ? `http://localhost:3000${item.card.image}`
                    : "https://via.placeholder.com/80x80?text=MTG"
                }
                alt={item.card.name}
              />
            </div>
            <div className="cart-item-info">
              <h3>{item.card.name}</h3>
              <p>Состояние: {item.card.condition}</p>
              <p>{item.card.city}</p>
            </div>
            <div className="cart-item-price">
              {item.card.price.toLocaleString()}₽
            </div>
            <button
              className="cart-item-remove"
              onClick={() => handleRemove(item.id)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <div className="cart-footer">
        <div className="cart-total">
          <span>Итого:</span>
          <span className="cart-total-price">
            {cart.total.toLocaleString()}₽
          </span>
          <span className="cart-count">{cart.count} шт.</span>
        </div>
        <button
          className="checkout-button"
          onClick={handleCheckout}
          disabled={processing}
        >
          {processing ? "Оформление..." : "Оформить заказ"}
        </button>
      </div>
    </div>
  );
}
