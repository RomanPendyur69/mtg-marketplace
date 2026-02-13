import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCart } from "../api/cart";
import "./Header.css";

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      getCart()
        .then((data) => setCartCount(data.count))
        .catch(() => setCartCount(0));
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setCartCount(0);
    navigate("/login");
  };

  return (
    <header>
      <nav>
        <Link to="/">Главная</Link>
        <Link to="/catalog">Каталог</Link>
        <Link to="/cart" className="cart-link">
          Корзина{" "}
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
        <Link to="/profile">Личный кабинет</Link>

        {/* Кнопка выхода */}
        {token && (
          <button onClick={handleLogout} className="logout-button">
            Выйти
          </button>
        )}
      </nav>
    </header>
  );
}
