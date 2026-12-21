import { Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/homePage.jsx";
import RegisterPage from "./pages/registerPage.jsx";
import LoginPage from "./pages/loginPage.jsx";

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
