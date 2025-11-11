import React, { useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";

export default function PhotoDetailPage() {
  const { id } = useParams();
  const location = useLocation();

  // Expect the gallery to pass the full photo object via router state.
  const initialPhoto = location.state && location.state.photo ? location.state.photo : null;
  const [photo] = useState(initialPhoto);

  if (!photo) {
    return (
      <div>
        <Link to="/photos" className="btn btn-link mb-3">← Back to gallery</Link>
        <div className="alert alert-warning">Photo data not provided. Please open this page from the gallery.</div>
      </div>
    );
  }

  // Use the full-size image
  const fullUrl = photo.download_url;

  return (
    <div>
      <Link to="/photos" className="btn btn-link mb-3">← Back to gallery</Link>

      <div className="card">
        {/* Show the full-size image responsively: full width, auto height */}
        <img src={fullUrl} className="card-img-top img-fluid" alt={photo.author} style={{ width: "100%", height: "auto" }} />
        <div className="card-body">
          <h4 className="card-title">Photo #{photo.id}</h4>
          <h6 className="card-subtitle mb-2 text-muted">by {photo.author}</h6>
          <p className="card-text">
            <strong>Title:</strong> {photo.author ? `Untitled by ${photo.author}` : "Untitled"}<br />
            <strong>Description:</strong> Lorem Picsum image (original size {photo.width}×{photo.height}). No description provided.
          </p>
          <a href={photo.url} target="_blank" rel="noreferrer" className="card-link">Original source</a>
        </div>
      </div>
    </div>
  );
}
