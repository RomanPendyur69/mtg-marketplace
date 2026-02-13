import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return <footer>© {currentYear} MTG. Все права защищены.</footer>;
}
