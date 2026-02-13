import React from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";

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
    setError("");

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

    try {
      const response = await fetch("http://localhost:3000/auth/register", {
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
        const data = await response.json();
        localStorage.setItem("token", data.token);
        navigate("/");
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
    <div className="register-component">
      <h2>Регистрация</h2>

      {error && <div className="error-message">{error}</div>}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handlerRegister();
        }}
      >
        <input
          type="text"
          placeholder="Логин"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Город"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button type="submit">Зарегистрироваться</button>
      </form>

      <p className="login-link">
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </p>
    </div>
  );
}
