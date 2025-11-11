import React, { useEffect, useState, useRef, useCallback } from "react";
import { fetchPhotos } from "../api/picsum";
import PhotoCard from "../components/PhotoCard";
import LoadingSpinner from "../components/LoadingSpinner";

export default function PhotosPage() {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [endReached, setEndReached] = useState(false);
  const observerRef = useRef();

  const LIMIT = 30;

  const loadPage = useCallback(async (p) => {
    try {
      setLoading(true);
      const data = await fetchPhotos({ page: p, limit: LIMIT });
      if (!data || data.length === 0) {
        setEndReached(true);
      } else {
        // append
        setPhotos((prev) => [...prev, ...data]);
        // if less than requested, treat as end
        if (data.length < LIMIT) setEndReached(true);
      }
    } catch (err) {
      console.error(err);
      // you might show toast / UI error message — minimal approach: stop further loads
      setEndReached(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPage(page);
  }, [page, loadPage]);

  // IntersectionObserver to trigger next page
  useEffect(() => {
    if (endReached) return;
    const sentinel = observerRef.current;
    if (!sentinel) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !loading) {
          setPage((p) => p + 1);
        }
      });
    }, {
      root: null,
      rootMargin: "200px",
      threshold: 0.1
    });

    obs.observe(sentinel);
    return () => obs.disconnect();
  }, [loading, endReached]);

  return (
    <>
      <h2 className="mb-3">Photos</h2>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
        {photos.map((p) => (
          <div className="col" key={`${p.id}-${p.author}`}>
            <PhotoCard photo={p} />
          </div>
        ))}
      </div>

      {loading && <LoadingSpinner text="Loading more photos..." />}

      {endReached && (
        <div className="text-center my-4 text-muted">No more photos to load.</div>
      )}

      {/* sentinel element observed by IntersectionObserver */}
      <div ref={observerRef} style={{ height: 1 }}></div>
    </>
  );
}
