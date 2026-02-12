import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Форматирование названия города для отправки его в БД
  const formatCity = (input) => {
    return input
      .trim()
      .replace(/\s+/g, " ")
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  // Ручка валидации данных регистрации
  const handlerRegister = async () => {
    setError();
    if (login.trim() === "") {
      setError("Логин не может быть пустым");
      return;
    }
    if (password.trim().length < 8) {
      setError("Пароль не может быть менее 8 символов");
      return;
    }
    const specialChars = /[!@#$%^&*()\-_=+[\]{};:'",.<>/?\\|`~]/;
    if (!specialChars.test(password)) {
      setError("Пароль должен содержать хотя бы один спец. символ");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setError("Введите корректный формат почты");
      return;
    }
    if (city.trim() === "") {
      setError("Введите название города");
      return;
    }
    const formattedCity = formatCity(city);
    // Отправляем данные в БД
    try {
      const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          login,
          password,
          email,
          city: formattedCity,
        }),
      });
      if (response.ok) {
        navigate("/main");
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Ошибка регистрации");
      }
    } catch (error) {
      console.error(error);
      setError("Не удалось связаться с сервером");
    }
  };
  return (
    <div className="register-container">
      <h2>Регистрация</h2>
      {error && <div className="error-message">{error}</div>}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handlerRegister();
        }}
      >
        {/* 1. Логин */}
        <input
          type="text"
          placeholder="Логин"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />

        {/* 2. Пароль */}
        <input
          type="password"
          placeholder="Пароль"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />

        {/* 3. Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* 4. Город — ТВОЙ НОВЫЙ ПОЛЕ */}
        <input
          type="text"
          placeholder="Город"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        {/* 5. Кнопка сабмита */}
        <button type="submit">Зарегистрироваться</button>
      </form>
    </div>
  );
}
