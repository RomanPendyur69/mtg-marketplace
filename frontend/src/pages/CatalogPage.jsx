import { useEffect, useState, useMemo } from "react";
import { getCards } from "../api/cards";
import ProductCard from "../components/ProductCard";
import "./CatalogPage.css";

export default function CatalogPage() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  //фильтрация
  const [searchQuery, setSearchQuery] = useState("");
  const [selectCity, setSelectCity] = useState("");
  const [selectCondition, setSelectCondition] = useState("");

  useEffect(() => {
    getCards()
      .then((data) => {
        setCards(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const cities = useMemo(() => {
    const allCities = cards.map((card) => card.city);
    return ["Все города", ...new Set(allCities)].sort();
  }, [cards]);

  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      const matchesSearch = card.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCity =
        selectCity === "Все города" || card.city === selectCity;
      const matchesCondition =
        selectCondition === "" || card.condition === selectCondition;
      return matchesSearch && matchesCity && matchesCondition;
    });
  }, [cards, searchQuery, selectCity, selectCondition]);

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div className="catalog-container">
      <h1>Каталог MTG карточек</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Поиск по названию"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select
          value={selectCity}
          onChange={(e) => setSelectCity(e.target.value)}
          className="filter-select"
        >
          <option value="">Все города</option>
          {cities
            .filter((c) => c !== "Все города")
            .map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
        </select>
        <select
          value={selectCondition}
          onChange={(e) => setSelectCondition(e.target.value)}
          className="filter-select"
        >
          <option value="">Все состояния</option>
          <option value="н/у">Новая</option>
          <option value="б/у">Б/у</option>
          <option value="повреждённая">Повреждённая</option>
        </select>
      </div>
      <div className="results-info">
        {filteredCards.length} карточек найдено
      </div>
      <div className="cards-grid">
        {filteredCards.map((card) => (
          <ProductCard key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}
