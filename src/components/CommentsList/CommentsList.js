import React from "react";

function timeAgoFromUtc(utcSeconds) {
  const diffMs = Date.now() - utcSeconds * 1000;
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function CommentsList({ comments }) {
  return (
    <ul className="comments">
      {comments.map((c) => (
        <li key={c.id} className="comment card">
          <div className="comment__meta">
            <span className="muted small">u/{c.author}</span>
            <span className="muted small">
              • {timeAgoFromUtc(c.createdUtc)}
            </span>
            <span className="muted small">• ⬆ {c.score}</span>
          </div>
          <p className="comment__body">{c.body}</p>
        </li>
      ))}
    </ul>
  );
}
