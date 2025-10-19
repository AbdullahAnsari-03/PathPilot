// src/pages/RoadmapDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../utils/axios";

const RoadmapDetail = () => {
  const { id } = useParams(); // roadmap ID from URL
  const [roadmap, setRoadmap] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get(`/roadmap/my`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        // find the roadmap with the matching id
        const selected = res.data.find((r) => r._id === id);
        setRoadmap(selected);
        setCompleted(selected?.milestonesCompleted || []);
      } catch (err) {
        console.error("Error fetching roadmap:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoadmap();
  }, [id]);

  const handleMarkComplete = async (milestone) => {
    try {
      const token = localStorage.getItem("token");
      await API.post(
        `/roadmap/${id}/milestone`,
        { milestone },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCompleted((prev) => [...prev, milestone]);
    } catch (err) {
      console.error("Error marking milestone:", err);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading roadmap...</p>;
  if (!roadmap) return <p className="text-center mt-10">No roadmap found.</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-6">
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">
        {roadmap.goal} Roadmap
      </h1>

      {roadmap.roadmap?.months?.map((m) => (
        <div key={m.month} className="mb-6 border-b pb-4">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            Month {m.month}: {m.focus}
          </h2>

          <ul className="space-y-2">
            {m.milestones.map((milestone, index) => (
              <li
                key={index}
                className={`flex items-center justify-between p-3 rounded-lg border ${
                  completed.includes(milestone)
                    ? "bg-green-50 border-green-300"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <span
                  className={`text-sm ${
                    completed.includes(milestone)
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {milestone}
                </span>
                {!completed.includes(milestone) && (
                  <button
                    onClick={() => handleMarkComplete(milestone)}
                    className="px-3 py-1 text-xs bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                  >
                    Mark Done
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default RoadmapDetail;
