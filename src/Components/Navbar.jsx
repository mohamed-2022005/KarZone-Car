import React, { useState, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logocar.png";
import { FaUser, FaSignOutAlt, FaBars, FaTimes, FaCheckCircle } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("authToken")
  );

  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/cars", label: "Cars" },
    { to: "/contact", label: "Contact" },
    { to: "/MyBooking", label: "My Booking" },
  ];

  const handleLogout = useCallback(() => {
    localStorage.removeItem("authToken");
    setIsLoggedIn(false);
    setIsOpen(false);

    toast.warning("Logged out successfully", {
      position: "top-right",
      theme: "colored",
      icon: <FaCheckCircle />,
      autoClose: 2000,
      onClose: () => {
        navigate("/", { replace: true });
      },
    });
  }, [navigate]);

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 py-5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto relative">
          <div className="bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-full px-6 md:px-8 py-3 flex items-center justify-between border border-gray-100">

            {/* Logo */}
            <Link to="/" className="flex flex-col items-center group shrink-0">
              <img
                src={logo}
                alt="KarZone Logo"
                className="h-6 md:h-7 w-auto object-contain transition-transform group-hover:scale-105"
              />
              <span className="text-sm md:text-xl font-black tracking-[0.2em] text-gray-900 mt-1 uppercase leading-none">
                KARZONE
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center">
              {navLinks.map((link, index) => (
                <div key={link.to} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <Link
                      to={link.to}
                      className={`inline-block text-[15px] font-semibold transition-colors duration-300 ${isActive(link.to)
                          ? "text-orange-600"
                          : "text-gray-600 hover:text-orange-500"
                        }`}
                    >
                      {link.label}
                    </Link>

                    <div
                      className={`h-0.5 mt-1 transition-all duration-300 ${isActive(link.to)
                          ? "bg-orange-600 w-full"
                          : "bg-transparent w-0"
                        }`}
                    />
                  </div>

                  {index < navLinks.length - 1 && (
                    <div className="h-5 w-[1.5px] bg-gray-200 mx-6 opacity-80" />
                  )}
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <div className="hidden md:block">
                {isLoggedIn ? (
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-gray-50 text-gray-700 px-6 py-2.5 rounded-full border border-gray-200"
                  >
                    <FaSignOutAlt className="text-sm text-red-500" />
                    <span className="text-sm font-bold">Logout</span>
                  </button>
                ) : (
                  <button
                    onClick={() => navigate("/login")}
                    className="flex items-center gap-2 bg-white hover:bg-gray-900 hover:text-white text-gray-800 px-7 py-2.5 rounded-full transition-all border border-gray-300 font-bold shadow-sm"
                  >
                    <FaUser className="text-xs" />
                    <span className="text-sm">Login</span>
                  </button>
                )}
              </div>

              <button
                onClick={() => setIsOpen(true)}
                className="md:hidden p-2 text-gray-600 hover:text-orange-600 transition-colors"
              >
                <FaBars size={24} />
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`fixed inset-0 z-[60] transition-all duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"
              }`}
          >
            <div
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            <div
              className={`absolute top-5 left-4 right-4 bg-white rounded-3xl shadow-2xl overflow-hidden transition-transform duration-300 ${isOpen ? "translate-y-0" : "-translate-y-10"
                }`}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-50">
                  <div className="flex flex-col items-center">
                    <img src={logo} alt="Logo" className="h-6 w-auto" />
                    <span className="text-xs font-black tracking-widest mt-1">
                      KARZONE
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 bg-gray-50 rounded-full text-gray-500"
                  >
                    <FaTimes size={20} />
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsOpen(false)}
                      className={`text-lg font-bold p-4 rounded-2xl transition-all ${isActive(link.to)
                          ? "bg-orange-50 text-orange-600"
                          : "text-gray-600 hover:bg-gray-50"
                        }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-50">
                  {isLoggedIn ? (
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full p-4 text-red-600 font-bold"
                    >
                      <FaSignOutAlt /> Logout
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        navigate("/login");
                        setIsOpen(false);
                      }}
                      className="flex items-center gap-3 w-full p-4 text-gray-700 font-bold hover:bg-gray-50 rounded-2xl"
                    >
                      <FaUser className="text-gray-400" /> Login
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <ToastContainer />

      <style>{`
        .Toastify__toast--warning {
          background: #f97316 !important;
        }
      `}</style>
    </>
  );
};

export default Navbar;