import React, { useEffect, useState } from "react";
import API from "../utils/axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyRoadmaps = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return navigate("/");

        const res = await API.get("/roadmap/my", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setRoadmaps(res.data);
      } catch (err) {
        console.error(err);
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchMyRoadmaps();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-800">
            Welcome to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              PathPilot
            </span>
            🚀
          </h1>
          <p className="text-gray-500 mt-2">
            Your personalized learning journeys are ready below.
          </p>
        </div>

        {roadmaps.length === 0 ? (
          <p className="text-gray-500 text-center">No roadmaps found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {roadmaps.map((r) => (
              <div
                key={r._id}
                className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-md p-6 border border-white/30 hover:shadow-lg hover:-translate-y-1 transition"
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-3">
                  {r.goal}
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  Skills: {r.skills.join(", ")}
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  Interests: {r.interests.join(", ")}
                </p>
                <button
                  onClick={() => navigate(`/roadmap/${r._id}`)}
                  className="text-indigo-600 hover:underline"
                >
                  View Roadmap
                </button>
              </div>
            ))}
          </div>
        )}
        <button
          onClick={() => navigate("/generate")}
          className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          + Generate New Roadmap
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
