import React from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import PhotosPage from "./pages/PhotosPage";
import PhotoDetailPage from "./pages/PhotoDetailPage";

export default function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-light mb-3">
        <div className="container">
          <Link className="navbar-brand" to="/photos">Picsum Gallery</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/photos" replace />} />
          <Route path="/photos" element={<PhotosPage />} />
          <Route path="/photos/:id" element={<PhotoDetailPage />} />
          <Route path="*" element={<h3>404 - Not Found</h3>} />
        </Routes>
      </div>
    </>
  );
}
