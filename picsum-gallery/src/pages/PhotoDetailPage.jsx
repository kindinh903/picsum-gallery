import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchPhotoById } from "../api/picsum";
import LoadingSpinner from "../components/LoadingSpinner";

export default function PhotoDetailPage() {
  const { id } = useParams();
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchPhotoById(id)
      .then((data) => {
        if (mounted) {
          setPhoto(data);
          setError(null);
        }
      })
      .catch((err) => {
        console.error(err);
        if (mounted) setError("Failed to load photo details.");
      })
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, [id]);

  if (loading) return <LoadingSpinner text="Loading photo..." />;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!photo) return <div className="alert alert-warning">Photo not found.</div>;

  // Use the full-size image URL directly from Picsum API
  const fullUrl = photo.download_url;

  return (
    <div>
      <Link to="/photos" className="btn btn-link mb-3">← Back to gallery</Link>

      <div className="card">
        <img src={fullUrl} className="card-img-top" alt={photo.author} style={{ width: "100%", height: "auto", objectFit: "contain" }} />
        <div className="card-body">
          <h4 className="card-title">Photo #{photo.id}</h4>
          <h6 className="card-subtitle mb-2 text-muted">by {photo.author}</h6>
          <p className="card-text">
            {/* Picsum doesn't provide a description/title — show placeholders */}
            <strong>Title:</strong> {photo.author ? `Untitled by ${photo.author}` : "Untitled"}<br />
            <strong>Description:</strong> Lorem Picsum image (original size {photo.width}×{photo.height}). No description provided.
          </p>
          <a href={photo.url} target="_blank" rel="noreferrer" className="card-link">Original source</a>
        </div>
      </div>
    </div>
  );
}
