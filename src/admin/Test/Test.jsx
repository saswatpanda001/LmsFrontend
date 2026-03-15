import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api';

import { FaCheckCircle, FaTimesCircle, FaPaperPlane, FaEnvelope, FaSms } from "react-icons/fa";

import ManagementNavigation from '../Navigation/ManagementNavigation';
import ManagementSidebar from '../Navigation/ManagementSidebar';

const Test = () => {
    const [smsPhone, setSmsPhone] = useState("");
    const [email, setEmail] = useState("");
    
    const [loadingSMS, setLoadingSMS] = useState(false);
    const [loadingEmail, setLoadingEmail] = useState(false);
    const [notification, setNotification] = useState(null);

    const showNotification = (type, message) => {
        setNotification({ type, message });
        setTimeout(() => setNotification(null), 3000);
    };

    // Send SMS OTP
    const handleSendSMS = async () => {
        if (!smsPhone) return showNotification("error", "Enter phone number");
        setLoadingSMS(true);
        try {
            const res = await api.post("auth/api/send_sms/", { phone_number: smsPhone });

            console.log("Response:", res.data);

            if (res.status === 200) {
            showNotification("success", res.data.message || "SMS OTP sent successfully!");
            } else {
            showNotification("error", res.data.error || "Failed to send SMS OTP");
            }
        } catch (err) {
            console.error("Error sending SMS OTP:", err);
            showNotification("error", err.response?.data?.error || "Error sending SMS OTP");
        } finally {
            setLoadingSMS(false);
        }
    };

    
    const handleSendEmail = async () => {
        if (!email) return showNotification("error", "Enter email");
        setLoadingEmail(true);
        try {
            const res = await api.post("auth/api/send_email/", {email});
            if (res.status === 200) {
            showNotification("success", res.data.message || "Email OTP sent successfully!");
            } else {
            showNotification("error", res.data.error || "Failed to send Email OTP");
            }
        } catch (err) {
            console.error("Error sending Email OTP:", err);
            showNotification("error", err.response?.data?.error || "Error sending Email OTP");
        } finally {
            setLoadingEmail(false);
        }
    };


    return (
        <div className="bg-gray-50 font-sans min-h-screen">  
            <div className="flex h-screen overflow-hidden">
                <ManagementSidebar/>
                <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                    <ManagementNavigation/>
                    <main className="flex-1 overflow-y-auto p-6">
                        <div className="mb-6">
                            <h1 className="text-3xl font-bold text-gray-800">OTP Testing Dashboard</h1>
                            <p className="text-gray-600 mt-2">Test your SMS and email OTP delivery systems</p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* SMS OTP Card */}
                            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
                                <div className="bg-blue-600 p-4 flex items-center">
                                    <div className="bg-blue-500 p-3 rounded-lg">
                                        <FaSms className="text-white text-2xl" />
                                    </div>
                                    <h2 className="text-xl font-semibold text-white ml-4">Send OTP via SMS</h2>
                                </div>
                                <div className="p-6">
                                    <div className="mb-5">
                                        <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="phone">
                                            Phone Number
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <span className="text-gray-500">+91</span>
                                            </div>
                                            <input
                                                id="phone"
                                                type="text"
                                                placeholder="XXXXXXXXXX"
                                                value={smsPhone}
                                                onChange={(e) => setSmsPhone(e.target.value)}
                                                className="pl-12 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleSendSMS}
                                        disabled={loadingSMS}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {loadingSMS ? (
                                            <>
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <FaPaperPlane className="mr-2" />
                                                Send SMS OTP
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Email OTP Card */}
                            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
                                <div className="bg-green-600 p-4 flex items-center">
                                    <div className="bg-green-500 p-3 rounded-lg">
                                        <FaEnvelope className="text-white text-2xl" />
                                    </div>
                                    <h2 className="text-xl font-semibold text-white ml-4">Send OTP via Email</h2>
                                </div>
                                <div className="p-6">
                                    <div className="mb-4">
                                        <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="email">
                                            Email Address
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            placeholder="example@gmail.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                                        />
                                    </div>
                                 
                                    <button
                                        onClick={handleSendEmail}
                                        disabled={loadingEmail}
                                        className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {loadingEmail ? (
                                            <>
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <FaPaperPlane className="mr-2" />
                                                Send Email OTP
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Notification */}
                        {notification && (
                            <div
                                className={`fixed top-5 right-5 flex items-center space-x-3 p-4 rounded-lg shadow-lg transform transition-all duration-300 ${
                                    notification.type === "success"
                                    ? "bg-green-100 text-green-800 border-l-4 border-green-600"
                                    : "bg-red-100 text-red-800 border-l-4 border-red-600"
                                }`}
                            >
                                {notification.type === "success" ? (
                                    <FaCheckCircle className="w-6 h-6 flex-shrink-0" />
                                ) : (
                                    <FaTimesCircle className="w-6 h-6 flex-shrink-0" />
                                )}
                                <span className="font-medium">{notification.message}</span>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Test;