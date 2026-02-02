import React from "react";

export default function Skeleton() {
  return (
    <div className="grid">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="card skeleton">
          <div className="sk-line sk-w-40" />
          <div className="sk-line sk-w-90" />
          <div className="sk-line sk-w-70" />
        </div>
      ))}
    </div>
  );
}