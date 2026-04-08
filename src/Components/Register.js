import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { registerUser } from "../services/AuthService";

const Register = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    registerUser(data)
      .then((res) => {
        alert("Registered Successfully ✅");
        localStorage.setItem("user", JSON.stringify(res.data));
        navigate("/dashboard");
      })
      .catch((err) => {
        console.error(err);
        alert("Error ❌");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-purple-600 to-blue-400 overflow-hidden">
      {/* Floating gradient circles */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>

      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md transform transition-all duration-500 hover:scale-105"
      >
        <h2 className="text-4xl font-extrabold mb-8 text-center text-purple-700 tracking-tight">
          Create Your Account
        </h2>

        <div className="mb-5">
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
            className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-300 outline-none transition duration-300 placeholder-gray-400"
          />
        </div>

        <div className="mb-5">
          <input
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
            className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-300 outline-none transition duration-300 placeholder-gray-400"
          />
        </div>

        <div className="mb-6">
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
            className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-300 outline-none transition duration-300 placeholder-gray-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-500 to-blue-400 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-blue-500 transition-transform duration-300 transform hover:scale-105 shadow-lg"
        >
          Register
        </button>

        <p className="mt-6 text-sm text-gray-500 text-center">
          Already have an account?{" "}
          <span
            className="text-purple-700 font-semibold cursor-pointer hover:text-blue-600 transition-colors"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>

      {/* Tailwind keyframes for floating pulse animation */}
      <style>{`
        @keyframes pulse-custom {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.7; }
        }
        .animate-pulse {
          animation: pulse-custom 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Register;