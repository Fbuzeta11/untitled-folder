import React from "react";
import PostCard from "../PostCard/PostCard";

export default function PostList({ posts }) {
  return (
    <div className="grid">
      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
}