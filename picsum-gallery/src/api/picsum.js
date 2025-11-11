// Small wrapper for Picsum API
const BASE = "https://picsum.photos";

export async function fetchPhotos({ page = 1, limit = 30 } = {}) {
  const url = `${BASE}/v2/list?page=${page}&limit=${limit}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch photos");
  return res.json(); // array of photo objects
}

// Get single photo info using /id/{id}/info
export async function fetchPhotoById(id) {
  const url = `${BASE}/id/${id}/info`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch photo details");
  return res.json();
}
