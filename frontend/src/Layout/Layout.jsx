import { Outlet } from "react-router-dom";
import Header from "../widgets/Header";
import Footer from "../widgets/Footer";
import "./Layout.css";

export default function Layout() {
  return (
    <div className="layout">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}