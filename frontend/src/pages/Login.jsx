import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* glass card */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/30 p-8">
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">
            Welcome back
          </h1>
          <p className="text-sm text-gray-500 mb-6">Login to your PathPilot account.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email input */}
            <div className="relative">
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="peer w-full px-4 py-3 rounded-lg bg-white/60 border border-gray-200
                           placeholder-transparent focus:outline-none focus:border-indigo-400"
                placeholder="Email"
              />
              <label
                htmlFor="email"
                className="absolute left-4 -top-2.5 text-xs text-gray-400
                           transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3.5
                           peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-indigo-600"
              >
                Email
              </label>
            </div>

            {/* Password input */}
            <div className="relative">
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="peer w-full px-4 py-3 rounded-lg bg-white/60 border border-gray-200
                           placeholder-transparent focus:outline-none focus:border-indigo-400"
                placeholder="Password"
              />
              <label
                htmlFor="password"
                className="absolute left-4 -top-2.5 text-xs text-gray-400
                           transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3.5
                           peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-indigo-600"
              >
                Password
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600
                         text-white font-semibold shadow-lg hover:shadow-xl
                         transform hover:-translate-y-0.5 transition duration-300"
            >
              Login
            </button>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          </form>

          <p className="mt-6 text-center text-xs text-gray-500">
            Don’t have an account?{" "}
            <a href="/register" className="font-medium text-indigo-600 hover:underline">
              Create one
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
