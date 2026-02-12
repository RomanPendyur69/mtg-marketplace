import Register from "../components/Register";

export default function RegisterPage() {
  return (
    <div className="register-page">
      <h1>Регистрация</h1>
      <Register />
      <p>Уже есть аккаунт? <a href="/login">Войти</a> </p>
    </div>
  );
}
