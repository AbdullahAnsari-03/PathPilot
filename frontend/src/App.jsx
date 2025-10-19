import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import RoadmapDetail from "./pages/RoadmapDetail";
import GenerateRoadmap from "./pages/GenerateRoadmap";
import "./index.css";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/roadmap/:id" element={<RoadmapDetail />} />
        <Route path="/generate" element={<GenerateRoadmap />} /> 
      </Routes>
    </Router>
  );
};

export default App;
