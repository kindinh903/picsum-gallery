import React from "react";
import { Link } from "react-router-dom";

export default function PhotoCard({ photo }) {
  // picsum returns download_url; use width/height params to request thumbnail
  const thumbUrl = `https://picsum.photos/id/${photo.id}/300/200`;

  return (
    <div className="card h-100">
      {/* Pass the loaded photo via router state so the detail page doesn't need to re-fetch */}
      <Link to={`/photos/${photo.id}`} state={{ photo }} style={{ textDecoration: "none", color: "inherit" }}>
        <img src={thumbUrl} className="card-img-top" alt={photo.author} loading="lazy" />
      </Link>
      <div className="card-body">
        <h6 className="card-title mb-1">Photo #{photo.id}</h6>
        <p className="card-text"><small className="text-muted">by {photo.author}</small></p>
      </div>
    </div>
  );
}
