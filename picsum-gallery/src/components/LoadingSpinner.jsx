import React from "react";

export default function LoadingSpinner({ text = "Loading..." }) {
  return (
    <div className="d-flex align-items-center justify-content-center my-3">
      <div className="spinner-border" role="status" aria-hidden="true"></div>
      <span className="ms-2">{text}</span>
    </div>
  );
}
