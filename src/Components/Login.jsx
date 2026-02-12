import React, { useState, useEffect } from "react";
import { loginStyles } from "../assets/dummyStyles";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaEye, FaEyeSlash, FaUser, FaLock, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import logo from "../assets/logocar.png";
import { toast, ToastContainer } from "react-toastify";
import * as Yup from "yup"; 
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Initial state for form fields
    const [credentials, setCredentials] = useState({ email: '', password: '', rememberMe: false });
    const [showPassword, setShowPassword] = useState(false);
    const [isActive, setIsActive] = useState(false);

    // Validation schema for email and password
    const loginSchema = Yup.object().shape({
        email: Yup.string().email("Invalid email format").required("Email is required"),
        password: Yup.string().required("Password is required"),
    });

    // Trigger entrance animation on mount
    useEffect(() => {
        setIsActive(true);
    }, []);

    // Handle input changes for text and checkboxes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setCredentials((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    // Toggle password visibility
    const togglePasswordVisibilty = () => {
        setShowPassword(!showPassword);
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Validate inputs with Yup
            await loginSchema.validate(credentials, { abortEarly: false });

            // Retrieve registered users from localStorage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Find user with matching credentials
            const user = users.find(u => u.email === credentials.email && u.password === credentials.password);

            if (!user) {
                // Show error if user not found
                toast.error("Account not found or wrong password!", {
                    theme: "colored",
                    icon: <FaExclamationCircle />,
                    style: { color: "#ffffff" }
                });
                return;
            }

            // Save login token to grant access
            localStorage.setItem("authToken", "verified-premium-access");

            // Show success message and redirect
            toast.warning('Login Successful! Welcome back', {
                position: 'top-right',
                theme: 'colored',
                icon: <FaCheckCircle />, 
                autoClose: 1500,
                onClose: () => {
                    const redirectPath = location.state?.from || '/';
                    navigate(redirectPath, { replace: true });
                }
            });

        } catch (err) {
            // Display validation errors in toasts
            if (err.inner) {
                err.inner.forEach(error => {
                    toast.error(error.message, { theme: "colored", style: { color: "#ffffff" } });
                });
            }
        }
    };

    return (
        <div className={loginStyles.pageContainer}>
            {/* Animated Background Orbs */}
            <div className={loginStyles.animatedBackground.base}>
                <div className={`${loginStyles.animatedBackground.orb1} ${isActive ? "translate-x-20 translate-y-10" : ""}`} />
                <div className={`${loginStyles.animatedBackground.orb2} ${isActive ? "-translate-x-20 -translate-y-10" : ""}`} />
                <div className={`${loginStyles.animatedBackground.orb3} ${isActive ? "-translate-x-10 translate-y-20" : ""}`} />
            </div>

            {/* Back Button */}
            <a href="/" className={loginStyles.backButton}>
                <FaArrowLeft className="text-sm" />
                <span>Back to Home</span>
            </a>

            {/* Login Card Container */}
            <div className={`${loginStyles.loginCard.container} ${isActive ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
                <div className={`${loginStyles.loginCard.card} flex flex-col items-center text-center`}>
                    <div className={loginStyles.loginCard.decor1} />
                    <div className={loginStyles.loginCard.decor2} />

                    {/* Header & Branding */}
                    <div className="flex flex-col items-center w-full mb-6">
                        <div className={loginStyles.loginCard.logoContainer}>
                            <div className={loginStyles.loginCard.logoText}>
                                <img src={logo} alt="logo" className="h-[1.2em] w-auto inline-block mr-2" />
                                <span className="font-bold tracking-wider">KARZONE</span>
                            </div>
                        </div>
                        <h1 className={`${loginStyles.loginCard.title} mt-4`}>PremiumDrive</h1>
                        <p className={loginStyles.loginCard.subtitle}>LUXURY MOBILITY EXPERIENCE</p>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className={`${loginStyles.form.container} w-full`} noValidate>
                        {/* Email Input */}
                        <div className={`${loginStyles.form.inputContainer} w-full`}>
                            <div className={`${loginStyles.form.inputWrapper} flex items-center w-full`}>
                                <div className={loginStyles.form.inputIcon}><FaUser /></div>
                                <input
                                    type="email"
                                    name="email"
                                    value={credentials.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    className={`${loginStyles.form.input} flex-1 bg-transparent outline-none custom-input`}
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className={`${loginStyles.form.inputContainer} w-full`}>
                            <div className={`${loginStyles.form.inputWrapper} flex items-center w-full`}>
                                <div className={loginStyles.form.inputIcon}><FaLock /></div>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={credentials.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    className={`${loginStyles.form.input} flex-1 bg-transparent outline-none custom-input`}
                                />
                                <div onClick={togglePasswordVisibilty} className={loginStyles.form.passwordToggle}>
                                    {showPassword ? <FaEye className="text-orange-400" /> : <FaEyeSlash />}
                                </div>
                            </div>
                        </div>

                        {/* Remember Me Toggle */}
                        <div className="flex items-center mb-6 w-full px-1">
                            <input 
                                type="checkbox" 
                                name="rememberMe"
                                id="rememberMe"
                                checked={credentials.rememberMe}
                                onChange={handleChange}
                                className="w-4 h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500 bg-transparent cursor-pointer"
                            />
                            <label htmlFor="rememberMe" className="ml-2 text-xs text-gray-400 cursor-pointer select-none">
                                Remember me
                            </label>
                        </div>

                        {/* Submit Button */}
                        <button type="submit" className={`${loginStyles.form.submitButton} w-full`}>
                            <span className={loginStyles.form.buttonText}>ACCESS PREMIUM GARAGE</span>
                            <div className={loginStyles.form.buttonHover} />
                        </button>
                    </form>

                    {/* Switch to Signup */}
                    <div className={`${loginStyles.signupSection} w-full mt-6`}>
                        <p className={`${loginStyles.signupText} w-full text-center text-gray-400`}>Don't have an account?</p>
                        <button 
                            onClick={() => navigate('/signup')}
                            className="mt-2 w-full py-3 border border-orange-500/30 rounded-xl text-orange-400 font-bold hover:bg-orange-500/10 transition-all uppercase text-sm tracking-widest"
                        >
                            CREATE NEW ACCOUNT
                        </button>
                    </div>
                </div>
            </div>

            {/* Notification Container */}
            <ToastContainer />

            {/* Component Styles */}
            <style>{`
                .custom-input { caret-color: #fb923c !important; color: white !important; }
                input:-webkit-autofill {
                    -webkit-box-shadow: 0 0 0 30px #1a1f2b inset !important;
                    -webkit-text-fill-color: white !important;
                }
                .Toastify__toast--warning { background: #f97316 !important; color: #fff !important; }
                .Toastify__toast--error { background: #dc2626 !important; color: #fff !important; }
            `}</style>
        </div>
    );
};

export default Login;