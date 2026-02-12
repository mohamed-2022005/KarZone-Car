import React, { useState, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa";

// Pages & Components
import Home from "./pages/Home";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import CarPage from "./Pages/CarPage";
import ContactPage from "./Pages/ContactPage";


import CarDetailsPage from "./Pages/CarDetailsPage";
import MyBooking from "./Pages/MyBooking";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const authToken = localStorage.getItem("authToken");
  if (!authToken) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
};

const App = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cars" element={<CarPage />} />
        <Route path="/MyBooking" element={<MyBooking />} />

        <Route path="/cars/:id" element={<CarDetailsPage />} />
      </Routes>

      {showButton && (
        <button
          onClick={scrollUp}
          className="fixed z-50 cursor-pointer bottom-8 right-8 p-3 rounded-full bg-gradient-to-r from-orange-600 to-orange-700 text-white shadow-lg transition-all hover:scale-110 focus:outline-none"
        >
          <FaArrowUp size={20} />
        </button>
      )}
    </>
  );
};

export default App;