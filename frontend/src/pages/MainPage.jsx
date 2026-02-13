import { useEffect, useState } from "react";
import { getCards } from "../api/cards";
import ProductCard from "../components/ProductCard";
import "./MainPage.css";

export default function MainPage() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCards()
      .then((data) => {
        setCards(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError("Ошибка при загрузке карточек");
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="main-container">
      {/* в main-box будет заголовок, фото и описание */}
      <div className="main-box">
        <div className="up-decript-block">
          <h1>Поиск MTG карточек — легко и удобно.</h1>
          <p className="subtitle">
            Найдите любимую карту по названию или городу продавца.
          </p>
        </div>
        <img
          id="mock-photo"
          src="pukpukpuk"
          alt="Magic: The Gathering cards collection"
        />
        <div className="down-decript-block">
          <h3>Интерактивный поиск и фильтрация</h3>
          <p>
            Воспользуйтесь поисковой строкой для мгновенного поиска карт по
            названию. Фильтр по городу позволяет быстро найти продавцов из
            вашего региона.
          </p>
        </div>
      </div>
      <div className="card-grid">
        {/* Тут будут компоненты карточки */}
        {cards.map((card) => (
          <ProductCard key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}
