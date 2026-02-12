import React, { useEffect, useState } from "react";
import * as Yup from 'yup'; 
import { signupStyles } from "../assets/dummyStyles";
import { FaArrowLeft, FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logocar.png";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SignUp = () => {
  const navigate = useNavigate();

  // --- Form Data State ---
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // --- Validation Schema (Yup) ---
  const signUpSchema = Yup.object().shape({
    name: Yup.string()
      .min(3, "Name must be at least 3 chars")
      .required("Full Name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be 6+ chars")
      // Modified validation: Just ensure it's not ONLY numbers or ONLY letters
      .matches(/^(?![0-9]+$)(?![a-zA-Z]+$)/, "Password must contain both letters and numbers")
      .required("Password is required"),
  });

  useEffect(() => {
    setIsActive(true);
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // --- Form Submission Logic ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 1. Run Yup validation
      await signUpSchema.validate(formData, { abortEarly: false });

      // 2. Check terms acceptance (Styled with white text)
      if (!acceptedTerms) {
        toast.error("Please accept the Terms & Conditions", {
            theme: "colored", // Using colored theme for white text
            style: { color: "#ffffff" }
        });
        return;
      }

      // 3. Check if user already exists
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userExists = users.some(u => u.email === formData.email);

      if (userExists) {
        toast.error("This account already exists! Try logging in.", { theme: "colored" });
        return;
      }

      // 4. Save new user
      users.push(formData);
      localStorage.setItem('users', JSON.stringify(users));

      // 5. Success notification and navigation
      toast.warning('Account created successfully! Welcome to PremiumDrive', {
        position: 'top-right',
        theme: 'colored',
        icon: <FaCheckCircle />, 
        autoClose: 2000,
        onClose: () => navigate('/login')
      });

    } catch (err) {
      // Show validation errors
      if (err.inner) {
        err.inner.forEach(error => {
          toast.error(error.message, { 
            theme: "colored", // Colored theme ensures white text
            icon: <FaExclamationCircle /> 
          });
        });
      }
    }
  };

  return (
    <div className={signupStyles.pageContainer}>
      {/* Background Orbs */}
      <div className={signupStyles.animatedBackground.base}>
        <div className={`${signupStyles.animatedBackground.orb1} ${isActive ? "translate-x-20 translate-y-10" : ""}`} />
        <div className={`${signupStyles.animatedBackground.orb2} ${isActive ? "-translate-x-20 -translate-y-10" : ""}`} />
        <div className={`${signupStyles.animatedBackground.orb3} ${isActive ? "-translate-x-10 translate-y-20" : ""}`} />
      </div>

      <a href="/" className={signupStyles.backButton}>
        <FaArrowLeft className="text-sm" />
        <span>Back to Home</span>
      </a>

      <div className={`${signupStyles.signupCard.container} ${isActive ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
        <div className={`${signupStyles.signupCard.card} flex flex-col items-center text-center`}>
          <div className={signupStyles.signupCard.decor1} />
          <div className={signupStyles.signupCard.decor2} />

          {/* Logo & Header */}
          <div className="flex flex-col items-center w-full mb-6">
            <div className={signupStyles.signupCard.logoContainer}>
              <div className={signupStyles.signupCard.logoText}>
                <img src={logo} alt="logo" className="h-[1.2em] w-auto inline-block mr-2" />
                <span className="font-bold tracking-wider text-white">KARZONE</span>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-orange-400 mt-4">Join PremiumDrive</h1>
            <p className="text-gray-400 text-xs sm:text-sm mt-1 uppercase tracking-widest">Create your exclusive account</p>
          </div>

          <form onSubmit={handleSubmit} className={`${signupStyles.form.container} w-full`} noValidate>
            {/* Input Name */}
            <div className={`${signupStyles.form.inputContainer} w-full`}>
              <div className={`${signupStyles.form.inputWrapper} flex items-center w-full`}>
                <div className={signupStyles.form.inputIcon}><FaUser /></div>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`${signupStyles.form.input} flex-1 bg-transparent outline-none custom-input`}
                />
              </div>
            </div>

            {/* Input Email */}
            <div className={`${signupStyles.form.inputContainer} w-full`}>
              <div className={`${signupStyles.form.inputWrapper} flex items-center w-full`}>
                <div className={signupStyles.form.inputIcon}><FaEnvelope /></div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className={`${signupStyles.form.input} flex-1 bg-transparent outline-none custom-input`}
                />
              </div>
            </div>

            {/* Input Password */}
            <div className={`${signupStyles.form.inputContainer} w-full`}>
              <div className={`${signupStyles.form.inputWrapper} flex items-center w-full`}>
                <div className={signupStyles.form.inputIcon}><FaLock /></div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create Password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`${signupStyles.form.input} flex-1 bg-transparent outline-none custom-input`}
                />
                <div onClick={() => setShowPassword(!showPassword)} className={signupStyles.form.passwordToggle}>
                  {showPassword ? <FaEye className="text-orange-400" /> : <FaEyeSlash />}
                </div>
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-center space-x-2 mb-6 px-1">
              <input 
                type="checkbox" 
                id="terms" 
                className="w-4 h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500 bg-transparent cursor-pointer"
                onChange={(e) => setAcceptedTerms(e.target.checked)}
              />
              <label htmlFor="terms" className="text-xs text-gray-400 cursor-pointer select-none">
                I agree to the <span className="text-orange-400 hover:underline">Terms & Conditions</span>
              </label>
            </div>

            {/* Submit Button */}
            <button type="submit" className={`${signupStyles.form.submitButton} w-full flex items-center justify-center gap-2 transform active:scale-95 transition-all`}>
              <FaCheckCircle className="text-sm" />
              <span className={signupStyles.form.buttonText}>CREATE ACCOUNT</span>
              <div className={signupStyles.form.buttonHover} />
            </button>
          </form>

          <div className="mt-6 w-full">
            <p className="text-gray-500 text-sm">Already have an account?</p>
            <button 
              onClick={() => navigate('/login')}
              className="mt-2 w-full py-3 border border-orange-500/30 rounded-xl text-orange-400 font-bold hover:bg-orange-500/10 transition-all uppercase text-sm tracking-widest"
            >
              Login to your account
            </button>
          </div>
        </div>
      </div>

      <ToastContainer />

      <style>{`
        .custom-input { caret-color: #fb923c !important; color: white !important; }
        input:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 30px #1a1f2b inset !important;
          -webkit-text-fill-color: white !important;
        }
        /* Style for Orange Toast (Success) */
        .Toastify__toast--warning { 
          background: #f97316 !important; 
          color: #ffffff !important;
          border-radius: 12px !important; 
        }
        /* Style for Red Toast (Error/Validation) - White text ensured */
        .Toastify__toast--error { 
          background: #dc2626 !important; 
          color: #ffffff !important;
          border-radius: 12px !important; 
        }
      `}</style>
    </div>
  );
};

export default SignUp;