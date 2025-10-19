import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/axios";

const interestOptions = ["Frontend", "Backend", "AI", "Data Science", "DevOps"];

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [interests, setInterests] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleCheckboxChange = (interest) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter((i) => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", { name, email, password, interests });
      navigate("/"); // redirect to login
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
    <div className="w-full max-w-md">
      {/* glass card */}
      <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/30 p-8">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">
          Create account
        </h1>
        <p className="text-sm text-gray-500 mb-6">Join PathPilot today.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* inputs with floating labels */}
          <div className="relative">
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="peer w-full px-4 py-3 rounded-lg bg-white/60 border border-gray-200
                         placeholder-transparent focus:outline-none focus:border-indigo-400"
              placeholder="Name"
            />
            <label
              htmlFor="name"
              className="absolute left-4 -top-2.5 text-xs text-gray-400
                         transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3.5
                         peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-indigo-600"
            >
              Name
            </label>
          </div>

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
            <label htmlFor="email" className="same-as-above">Email</label>
          </div>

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
            <label htmlFor="password" className="same-as-above">Password</label>
          </div>

          {/* interests pills */}
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">Interests</p>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map((i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => handleCheckboxChange(i)}
                  className={`px-3 py-1.5 text-sm rounded-full border transition
                    ${interests.includes(i)
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white/60 text-gray-700 border-gray-300 hover:border-indigo-400'}`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          {/* submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600
                       text-white font-semibold shadow-lg hover:shadow-xl
                       transform hover:-translate-y-0.5 transition duration-300"
          >
            Create account
          </button>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </form>

        <p className="mt-6 text-center text-xs text-gray-500">
          Already have an account?{' '}
          <a href="/" className="font-medium text-indigo-600 hover:underline">
            Sign in
          </a>
        </p>
      </div>
    </div>
  </div>
)
};

export default Register;
