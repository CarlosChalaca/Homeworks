import React from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import SongsPage from "./Pages/SongsPage";
import BrowserPage from "./Pages/BrowserPage";

export default function App() {
  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <h1>Challenge 07 - Linked Lists</h1>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/songs" style={{ margin: "0 12px" }}>🎵 Songs</Link>
        <Link to="/browser" style={{ margin: "0 12px" }}>🌐 Browser</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/songs" replace />} />
        <Route path="/songs" element={<SongsPage />} />
        <Route path="/browser" element={<BrowserPage />} />
      </Routes>
    </div>
  );
}
