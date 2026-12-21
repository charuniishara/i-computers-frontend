import { Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./components/homePage.jsx";
import RegisterPage from "./components/registerPage.jsx";
import LoginPage from "./components/loginPage.jsx";
import ProductCard from "./components/productCard.jsx";
import { FaGoogle } from "react-icons/fa";

function App() {
  return (
    <div className="w-full h-screen border-6">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </div>
  );
}
export default App;
