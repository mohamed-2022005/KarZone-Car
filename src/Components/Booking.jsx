import React, { useState, useEffect } from 'react';
import { FaCar, FaClock, FaCheckCircle, FaTimesCircle, FaFilter } from 'react-icons/fa';
import { useNavigate, useLocation } from 'react-router-dom';

function MyBooking() {
  const navigate = useNavigate();
  const location = useLocation();

  // --- Auth Protection Logic ---
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate('/login', { state: { from: location.pathname } });
    }
  }, [navigate, location]);

  // State for controlling active filters
  const [activeFilter, setActiveFilter] = useState('all');

  // Stats data (Can be fetched from API later)
  const stats = [
    { label: "Total Bookings", value: 0, color: "text-orange-500" },
    { label: "Completed Trips", value: 0, color: "text-emerald-500" },
    { label: "Upcoming Trips", value: 0, color: "text-blue-500" },
  ];

  // Function to change the empty state message based on filter
  const getEmptyMessage = () => {
    switch (activeFilter) {
      case 'upcoming': return "You don't have any upcoming bookings.";
      case 'completed': return "You don't have any completed bookings.";
      case 'cancelled': return "You don't have any cancelled bookings.";
      default: return "You haven't made any bookings yet. Browse our collection to get started!";
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e14] text-white pt-32 pb-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-orange-500 mb-4 mt-8">My Bookings</h1>
          <p className="text-gray-400 text-sm md:text-base">
            View and manage all your current and past car rental bookings
          </p>
        </div>

        {/* Filter Navigation Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {/* All Bookings Filter */}
          <button 
            onClick={() => setActiveFilter('all')}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all ${
              activeFilter === 'all' ? 'bg-orange-600' : 'bg-[#1a202c] border border-gray-700 hover:bg-gray-800'
            }`}
          >
            <FaFilter className="text-xs" /> All Bookings
          </button>

          {/* Upcoming Filter */}
          <button 
            onClick={() => setActiveFilter('upcoming')}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all ${
              activeFilter === 'upcoming' ? 'bg-blue-600' : 'bg-[#1a202c] border border-gray-700 hover:bg-gray-800'
            }`}
          >
            <FaClock className={activeFilter === 'upcoming' ? 'text-white' : 'text-blue-400'} /> Upcoming
          </button>

          {/* Completed Filter */}
          <button 
            onClick={() => setActiveFilter('completed')}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all ${
              activeFilter === 'completed' ? 'bg-emerald-600' : 'bg-[#1a202c] border border-gray-700 hover:bg-gray-800'
            }`}
          >
            <FaCheckCircle className={activeFilter === 'completed' ? 'text-white' : 'text-emerald-400'} /> Completed
          </button>

          {/* Cancelled Filter */}
          <button 
            onClick={() => setActiveFilter('cancelled')}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all ${
              activeFilter === 'cancelled' ? 'bg-red-600' : 'bg-[#1a202c] border border-gray-700 hover:bg-gray-800'
            }`}
          >
            <FaTimesCircle className={activeFilter === 'cancelled' ? 'text-white' : 'text-red-400'} /> Cancelled
          </button>
        </div>

        {/* Dynamic Content Area (Empty State) */}
        <div className="bg-[#111827]/50 border border-gray-800 rounded-3xl p-12 md:p-20 text-center mb-10 backdrop-blur-sm">
          <div className="bg-[#1a202c] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
            <FaCar className="text-orange-500 text-3xl" />
          </div>
          <h2 className="text-2xl font-bold mb-3">No bookings found</h2>
          <p className="text-gray-400 max-w-md mx-auto mb-8">
            {getEmptyMessage()}
          </p>
          <button 
            onClick={() => navigate('/cars')}
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-xl flex items-center gap-2 mx-auto transition-all shadow-lg shadow-orange-900/20"
          >
            <FaCar /> Browse Cars
          </button>
        </div>

        {/* Stats Summary Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-[#111827]/50 border border-gray-800 rounded-2xl p-6 transition-transform hover:scale-[1.02]">
              <div className={`text-4xl font-bold mb-2 ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default MyBooking;