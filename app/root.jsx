import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Import the pages you actually have:
import Journal from "./routes/journal";  // ✅ make sure this file exists
import Profile from "./routes/profile";  // (optional)
import Stickers from "./routes/stickers"; // (optional)
import Welcome from "./welcome/welcome"; // (optional)

export function RootWrapper() {
  return (
    <Routes>
      {/* Redirect from "/" to "/journals" */}
      <Route path="/" element={<Navigate to="/journals" replace />} />

      {/* Each of your app's pages */}
      <Route path="/journals" element={<Journal />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/stickers" element={<Stickers />} />
      <Route path="/welcome" element={<Welcome />} />

      {/* Catch-all for unknown URLs */}
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
}