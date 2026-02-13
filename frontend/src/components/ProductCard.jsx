import { addToCart } from "../api/cart";
import { buyNow } from "../api/orders";
import "./ProductCard.css";

export default function ProductCard({ card }) {
  const handleAddToCart = async () => {
    addToCart(card.id)
      .then(() => {
        alert(`Карточка "${card.name}" добавлена в корзину`);
      })
      .catch((err) => {
        console.error(err);
        alert("Ошибка при добавлении в корзину");
      });
  };

  const handleBuyNow = async () => {
    buyNow(card.id)
      .then(() => {
        alert(`Заказ на карточку "${card.name}" оформлен`);
      })
      .catch((err) => {
        console.error(err);
        alert("Ошибка при оформлении покупки");
      });
  };

  return (
    <div className="product-card">
      <div className="product-image">
        {card.image ? (
          <img
            src={`http://localhost:3000/uploads/cards/${card.image}`}
            alt={card.name}
          />
        ) : (
          <div className="product-image-placeholder">Нет фото</div>
        )}
      </div>

      <div className="product-content">
        <h4 className="product-name">{card.name}</h4>
        <div className="product-price">{card.price.toLocaleString()}₽</div>
        <div className="product-condition">
          Состояние:
          {card.condition === "н/у"
            ? "Новая"
            : card.condition === "б/у"
              ? "Б/у"
              : "Повреждённая"}
        </div>
        <div className="product-city">📍 {card.city}</div>
        <div className="product-actions">
          <button className="product-button cart" onClick={handleAddToCart}>
            В корзину
          </button>
          <button className="product-button buy" onClick={handleBuyNow}>
            Купить сейчас
          </button>
        </div>
      </div>
    </div>
  );
}
