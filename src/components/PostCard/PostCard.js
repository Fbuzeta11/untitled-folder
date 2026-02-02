import React from "react";
import { Link } from "react-router-dom";

function timeAgoFromUtc(utcSeconds) {
  const diffMs = Date.now() - utcSeconds * 1000;
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function PostCard({ post }) {
  return (
    <article className="card post hover-pop">
      <div className="post__meta">
        <span className="pill">{post.subredditNamePrefixed || `r/${post.subreddit}`}</span>
        <span className="muted small">• u/{post.author}</span>
        <span className="muted small">• {timeAgoFromUtc(post.createdUtc)}</span>
      </div>

      <h2 className="post__title">
        <Link to={`/post/${post.id}`} state={{ post }}>
          {post.title}
        </Link>
      </h2>

      {post.thumbnail ? (
        <img
          className="post__thumb"
          src={post.thumbnail}
          alt=""
          loading="lazy"
        />
      ) : null}

      <div className="post__footer">
        <span className="muted small">⬆ {post.score}</span>
        <span className="muted small">💬 {post.numComments}</span>
        {post.url ? (
          <a className="muted small" href={post.url} target="_blank" rel="noreferrer">
            Open
          </a>
        ) : null}
      </div>
    </article>
  );
}