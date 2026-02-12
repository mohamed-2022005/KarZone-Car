import React, { useState } from 'react';
import { contactPageStyles as styles } from '../assets/dummyStyles';
import {
    FaWhatsapp, FaEnvelope, FaClock, FaMapMarkedAlt,
    FaUser, FaPhone, FaCar, FaCalendarAlt, FaComment
} from 'react-icons/fa';
import { IoIosSend } from 'react-icons/io';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        carType: "",
        message: "",
    });

    const [activeField, setActiveField] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFocus = (field) => setActiveField(field);
    const handleBlur = () => setActiveField(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const whatsappMessage =
            `Name: ${formData.name}%0A` +
            `Email: ${formData.email}%0A` +
            `Phone: ${formData.phone}%0A` +
            `Car Type: ${formData.carType}%0A` +
            `Message: ${formData.message}`;

        window.open(`https://wa.me/+201148836948?text=${whatsappMessage}`, "_blank");
        setFormData({ name: "", email: "", phone: "", carType: "", message: "" });
    };

    return (
        <div className={styles.container}>
            {/* Background design */}
            <div className={styles.diamondPattern}>
                <div
                    className="w-full h-full"
                    style={{
                        backgroundImage: `linear-gradient(30deg, rgba(249,115,22,0.08) 12%, transparent 12.5%, transparent 87%, rgba(249,115,22,0.08) 87.5%, rgba(249,115,22,0.08)),
                        linear-gradient(150deg, rgba(249,115,22,0.08) 12%, transparent 12.5%, transparent 87%, rgba(249,115,22,0.08) 87.5%, rgba(249,115,22,0.08)),
                        linear-gradient(60deg, rgba(234,88,12,0.08) 25%, transparent 25.5%, transparent 75%, rgba(234,88,12,0.08) 75%, rgba(234,88,12,0.08))`,
                        backgroundSize: '80px 140px',
                    }}
                />
            </div>

            <div className={`${styles.content} flex mt-12 flex-col items-center z-10 relative animate-fadeIn`}>
                <div className={`${styles.titleContainer} text-center mb-12`}>
                    <h1 className={styles.title}>Contact Our  Team</h1>
                    <div className={`${styles.divider} mx-auto mb-4`} />
                    <p className={styles.subtitle}>
                        Have questions about our premium fleet? Our team is ready to assist with your car rental needs.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl px-4 items-stretch">

                    {/* LEFT CARD - 30% width on large screens */}
                    <div className="flex-1 lg:flex-[0.3]">
                        <div className="bg-[#1a1c23]/60 backdrop-blur-md p-8 rounded-2xl border border-white/5 h-full">
                            <h2 className="text-xl font-bold text-white flex items-center gap-3 mb-8">
                                <FaMapMarkedAlt className="text-orange-500" /> Our Information
                            </h2>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                    <div className="bg-green-500/20 p-3 rounded-lg">
                                        <FaWhatsapp className="text-green-400 text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-gray-400 text-xs uppercase">WhatsApp</h3>
                                        <p className="text-white font-semibold">01148836948</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                    <div className="bg-orange-500/10 p-3 rounded-lg">
                                        <FaEnvelope className="text-orange-400 text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-gray-400 text-xs uppercase">Email</h3>
                                        <p className="text-white font-semibold text-sm sm:text-base break-all sm:break-normal">
                                            contact@mohamedservices.com
                                        </p>

                                    </div>
                                </div>

                                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                    <div className="bg-orange-500/10 p-3 rounded-lg">
                                        <FaClock className="text-orange-400 text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-gray-400 text-xs uppercase">Hours</h3>
                                        <p className="text-white font-semibold text-sm">Mon-Sat: 8AM-8PM</p>
                                        <p className="text-gray-500 text-[11px]">Sunday: 10AM-6PM</p>
                                    </div>
                                </div>

                                <div className="mt-6 p-4 rounded-xl bg-[#2d1b14] border border-orange-500/20">
                                    <div className="flex items-center gap-2 mb-1">
                                        <FaCalendarAlt className="text-orange-500" />
                                        <span className="text-orange-500 font-bold text-sm">Special Offer!</span>
                                    </div>
                                    <p className="text-gray-300 text-xs">
                                        Book for 3+ days and get 10% discount
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT CARD – 70% width on large screens */}
                    <div className={`${styles.formCard} flex-1 lg:flex-[0.7] `}>
                        <div className={styles.formCircle1}></div>
                        <div className={styles.formCircle2}></div>

                        <div className="mb-4">
                            <h2 className={styles.formTitle}>
                                <IoIosSend className={styles.infoIcon} /> Send Your Inquiry
                            </h2>
                            <p className={styles.formSubtitle}>
                                Fill out the form and we'll get back to you promptly.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.formGrid}>
                                {["name", "email", "phone", "carType"].map((field) => {
                                    const icons = {
                                        name: FaUser,
                                        email: FaEnvelope,
                                        phone: FaPhone,
                                        carType: FaCar,
                                    };

                                    const placeholders = {
                                        name: "Full Name",
                                        email: "Email Address",
                                        phone: "Phone Number",
                                        carType: "Select Car Type",
                                    };

                                    return (
                                        <div key={field} className={styles.inputContainer}>
                                            <div className={styles.inputIcon}>
                                                {React.createElement(icons[field])}
                                            </div>

                                            {field !== "carType" ? (
                                                <input
                                                    type={
                                                        field === "email"
                                                            ? "email"
                                                            : field === "phone"
                                                                ? "tel"
                                                                : "text"
                                                    }
                                                    name={field}
                                                    value={formData[field]}
                                                    onChange={handleChange}
                                                    onFocus={() => handleFocus(field)}
                                                    onBlur={handleBlur}
                                                    required
                                                    placeholder={placeholders[field]}
                                                    className={styles.input(activeField === field)}
                                                />
                                            ) : (
                                                <select
                                                    name="carType"
                                                    value={formData.carType}
                                                    onChange={handleChange}
                                                    onFocus={() => handleFocus(field)}
                                                    onBlur={handleBlur}
                                                    required
                                                    className={styles.select(activeField === field)}
                                                >
                                                    <option value="">{placeholders.carType}</option>
                                                    {[
                                                        "Economy",
                                                        "SUV",
                                                        "Luxury",
                                                        "Van",
                                                        "Sports Car",
                                                        "Convertible",
                                                    ].map((opt) => (
                                                        <option
                                                            key={opt}
                                                            value={opt}
                                                            className="bg-gray-800 text-white"
                                                        >
                                                            {opt}
                                                        </option>
                                                    ))}
                                                </select>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* MESSAGE WITH ICON */}
                            <div className={`${styles.inputContainer} mt-4`}>
                                <div
                                    className={styles.inputIcon}
                                    style={{ alignSelf: 'flex-start', marginTop: '14px' }}
                                >
                                    <FaComment className="text-orange-500/70" />
                                </div>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    onFocus={() => handleFocus("message")}
                                    onBlur={handleBlur}
                                    required
                                    rows="4"
                                    placeholder="Tell us about your rental needs..."
                                    className={styles.textarea(activeField === "message")}
                                    style={{ paddingLeft: '48px' }}
                                />
                            </div>

                            <button type="submit" className={styles.submitButton}>
                                Send Message
                                <FaWhatsapp className={styles.whatsappIcon} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.4s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default ContactUs;