import React, { useState, useEffect } from "react";
import { carDetailStyles } from "../assets/dummyStyles";
import carsData from "../assets/carsData";
import { ToastContainer, toast } from "react-toastify";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { 
  FaArrowLeft, 
  FaUserFriends, 
  FaGasPump, 
  FaTachometerAlt, 
  FaCheckCircle, 
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCreditCard
} from "react-icons/fa";

// Main Car Detail Component
const CarDetail = () => {

  // Get car id from URL
  const { id } = useParams();

  // React Router helpers
  const location = useLocation();
  const navigate = useNavigate();

  // Store today's date for date input min value
  const [today, setToday] = useState('');
  useEffect(() => {
    setToday(new Date().toISOString().split('T')[0]);
  }, []);

  // Get car data from state or fallback to local data
  const car = location.state?.car || carsData.find((c) => String(c.id) === id);
  
  // Track focused input field (for UI effects)
  const [activeField, setActiveField] = useState(null);

  // Booking form data
  const [formData, setFormData] = useState({
    pickupDate: '',
    returnDate: '',
    pickupLocation: '',
    name: '',
    email: '',
    phone: '',
  });

  // If car not found
  if (!car) return <div className="p-4 text-white text-center">Car not found.</div>;

  // Image carousel state
  const [currentImage, setCurrentImage] = useState(0);
  const carImages = [car.image, ...(car.images || [])];

  // Transmission label formatting
  const transmissionLabel = car.transmission?.toLowerCase() === 'automatic' ? 'automatic' : 'manual';

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Input focus handlers
  const handleFocus = (fieldName) => setActiveField(fieldName);
  const handleBlur = () => setActiveField(null);

  // Calculate total price based on selected days
  const calculateTotal = () => {
    if (!formData.pickupDate || !formData.returnDate) return 0;
    const start = new Date(formData.pickupDate);
    const end = new Date(formData.returnDate);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const days = Math.max(1, diffDays);
    return car.price * days;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Booking Request Sent Successfully!");
  };

  return (
    <div className={carDetailStyles.pageContainer}>
      <div className={carDetailStyles.contentContainer}>
        <ToastContainer position="top-right" theme="dark" />

        {/* Back Button */}
        <button onClick={() => navigate(-1)} className={carDetailStyles.backButton}>
          <FaArrowLeft style={{ color: "#f39c12" }} />
        </button>

        <div className={carDetailStyles.mainLayout}>
          
          {/* Left Column - Car Info */}
          <div className={carDetailStyles.leftColumn}>
            
            {/* Image Carousel */}
            <div className={carDetailStyles.imageCarousel}>
              <img src={carImages[currentImage]} alt={car.name} className={carDetailStyles.carImage} />

              {/* Carousel Indicators */}
              {carImages.length > 1 && (
                <div className={carDetailStyles.carouselIndicators}>
                  {carImages.map((_, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setCurrentImage(idx)} 
                      className={carDetailStyles.carouselIndicator(idx === currentImage)} 
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Car Title & Price */}
            <h1 className={carDetailStyles.carName}>{car.name}</h1>
            <p className={carDetailStyles.carPrice}>
              ₹{car.price} <span className={carDetailStyles.pricePerDay}>/ day</span>
            </p>

            {/* Car Specs */}
            <div className={carDetailStyles.specsGrid}>
              {[
                { Icon: FaUserFriends, label: 'Seats', value: car.seats, color: 'text-orange-400' },
                { Icon: FaGasPump, label: 'Fuel', value: car.fuel, color: 'text-green-400' },
                { Icon: FaTachometerAlt, label: 'Mileage', value: car.mileage, color: 'text-yellow-400' },
                { Icon: FaCheckCircle, label: 'Transmission', value: transmissionLabel, color: 'text-purple-400' },
              ].map((spec, i) => (
                <div key={i} className={carDetailStyles.specCard}>
                  <spec.Icon className={`${spec.color} ${carDetailStyles.specIcon}`} />
                  <p className={carDetailStyles.specLabel}>{spec.label}</p>
                  <p className={carDetailStyles.specValue}>{spec.value}</p>
                </div>
              ))}
            </div>

            {/* About Section */}
            <div className={carDetailStyles.aboutSection}>
              <h2 className={carDetailStyles.aboutTitle}>About this car</h2>
              <p className={carDetailStyles.aboutText}>
                Experience luxury in the {car.name}. With its {transmissionLabel} transmission and seating for {car.seats}, every journey is exceptional.
              </p>
              <p className={carDetailStyles.aboutText}>
                {car.description || "Sporty handling with modern tech."}
              </p>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div className={carDetailStyles.rightColumn}>
            <div className={carDetailStyles.bookingCard}>
              
              {/* Booking Header */}
              <h2 className={carDetailStyles.bookingTitle}>
                Reserve <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">Your Drive</span>
              </h2>
              <p className={carDetailStyles.bookingSubtitle}>Fast · Secure · Easy</p>

              {/* Booking Form */}
              <form onSubmit={handleSubmit} className={carDetailStyles.form}>

                {/* Date Inputs */}
                <div className={carDetailStyles.grid2}>
                  <div className="flex flex-col">
                    <label className={carDetailStyles.formLabel}>Pickup Date</label>
                    <div className={carDetailStyles.inputContainer(activeField === "pickupDate")}>
                      <FaCalendarAlt className={carDetailStyles.inputIcon} />
                      <input
                        type="date"
                        name="pickupDate"
                        min={today}
                        onChange={handleInputChange}
                        onFocus={() => handleFocus("pickupDate")}
                        onBlur={handleBlur}
                        required
                        className={carDetailStyles.inputField}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className={carDetailStyles.formLabel}>Return Date</label>
                    <div className={carDetailStyles.inputContainer(activeField === "returnDate")}>
                      <FaCalendarAlt className={carDetailStyles.inputIcon} />
                      <input
                        type="date"
                        name="returnDate"
                        min={formData.pickupDate || today}
                        onChange={handleInputChange}
                        onFocus={() => handleFocus("returnDate")}
                        onBlur={handleBlur}
                        required
                        className={carDetailStyles.inputField}
                      />
                    </div>
                  </div>
                </div>

                {/* Location Input */}
                <div className="flex flex-col mt-4">
                  <label className={carDetailStyles.formLabel}>Pickup Location</label>
                  <div className={carDetailStyles.inputContainer(activeField === "pickupLocation")}>
                    <FaMapMarkerAlt className={carDetailStyles.inputIcon} />
                    <input
                      type="text"
                      name="pickupLocation"
                      placeholder="Enter pickup location"
                      onChange={handleInputChange}
                      onFocus={() => handleFocus("pickupLocation")}
                      onBlur={handleBlur}
                      required
                      className={carDetailStyles.textInputField}
                    />
                  </div>
                </div>

                {/* User Info Inputs */}
                <div className="flex flex-col mt-4">
                  <label className={carDetailStyles.formLabel}>Full Name</label>
                  <div className={carDetailStyles.inputContainer(activeField === "name")}>
                    <FaUser className={carDetailStyles.inputIcon} />
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Full Name"
                      onChange={handleInputChange}
                      onFocus={() => handleFocus("name")}
                      onBlur={handleBlur}
                      required
                      className={carDetailStyles.textInputField}
                    />
                  </div>
                </div>

                <div className="flex flex-col mt-4">
                  <label className={carDetailStyles.formLabel}>Email Address</label>
                  <div className={carDetailStyles.inputContainer(activeField === "email")}>
                    <FaEnvelope className={carDetailStyles.inputIcon} />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      onChange={handleInputChange}
                      onFocus={() => handleFocus("email")}
                      onBlur={handleBlur}
                      required
                      className={carDetailStyles.textInputField}
                    />
                  </div>
                </div>

                <div className="flex flex-col mt-4">
                  <label className={carDetailStyles.formLabel}>Phone Number</label>
                  <div className={carDetailStyles.inputContainer(activeField === "phone")}>
                    <FaPhone className={carDetailStyles.inputIcon} />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Your Phone Number"
                      onChange={handleInputChange}
                      onFocus={() => handleFocus("phone")}
                      onBlur={handleBlur}
                      required
                      className={carDetailStyles.textInputField}
                    />
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className={carDetailStyles.priceBreakdown}>
                  <div className={carDetailStyles.priceRow}>
                    <span>Rate/day</span>
                    <span>₹{car.price}</span>
                  </div>

                  {formData.pickupDate && formData.returnDate && (
                    <div className={carDetailStyles.priceRow}>
                      <span>Days</span>
                      <span>
                        {Math.max(
                          1,
                          Math.ceil(
                            (new Date(formData.returnDate) - new Date(formData.pickupDate)) /
                              (1000 * 60 * 60 * 24)
                          )
                        )}
                      </span>
                    </div>
                  )}

                  <div className={carDetailStyles.totalRow}>
                    <span>Total</span>
                    <span>₹{calculateTotal().toLocaleString()}</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button type="submit" className={carDetailStyles.submitButton}>
                  <FaCreditCard className="mr-2 group-hover:scale-110 transition-transform" />
                  <span>Confirm Booking</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetail;
