// src/pages/GenerateRoadmap.jsx
import React, { useState } from "react";
import API from "../utils/axios";
import { useNavigate } from "react-router-dom";

const GenerateRoadmap = () => {
  const [goal, setGoal] = useState("");
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/roadmap/generate",
        {
          goal,
          skills,
          interests,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMessage("✅ Roadmap generated successfully!");
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to generate roadmap");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-md rounded-lg p-6">
      <h1 className="text-2xl font-semibold text-center mb-6">
        Generate Your Learning Roadmap
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-1 font-medium">Goal</label>
          <input
            type="text"
            placeholder="e.g., Frontend Developer"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1 font-medium">Skills</label>
          <input
            type="text"
            placeholder="e.g., HTML, CSS"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1 font-medium">Interests</label>
          <input
            type="text"
            placeholder="e.g., React, AI"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-70"
        >
          {loading ? "Generating..." : "Generate Roadmap"}
        </button>
      </form>

      {message && (
        <p className="text-center mt-4 text-gray-700 font-medium">{message}</p>
      )}
    </div>
  );
};

export default GenerateRoadmap;
