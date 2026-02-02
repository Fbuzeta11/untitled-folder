import React, { useEffect, useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ErrorState from "../components/ErrorState/ErrorState";
import CommentsList from "../components/CommentsList/CommentsList";

import { fetchCommentsForPost } from "../features/comments/commentsSlice";
import { selectCommentsStateForPost } from "../features/comments/commentsSelectors";
import { selectPosts } from "../features/posts/postsSelectors";

export default function PostPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const posts = useSelector(selectPosts);

  // Prefer the post passed via Link state, else find in store
  const post = useMemo(() => {
    return location.state?.post || posts.find((p) => p.id === postId) || null;
  }, [location.state, posts, postId]);

  const commentsState = useSelector((state) =>
    selectCommentsStateForPost(state, postId),
  );
  const { items: comments, status, error } = commentsState;

  useEffect(() => {
    if (post?.permalink) {
      dispatch(
        fetchCommentsForPost({ postId: post.id, permalink: post.permalink }),
      );
    }
  }, [dispatch, post, postId]);

  const retry = () => {
    if (post?.permalink) {
      dispatch(
        fetchCommentsForPost({ postId: post.id, permalink: post.permalink }),
      );
    }
  };

  if (!post) {
    return (
      <ErrorState
        title="Post not found"
        message="Go back and pick a post from the feed."
        onRetry={() => navigate("/")}
      />
    );
  }

  return (
    <div className="fade-in">
      <button
        className="btn btn--ghost"
        onClick={() => navigate(-1)}
        type="button"
      >
        ← Back
      </button>

      <article className="card post-detail">
        <div className="post__meta">
          <span className="pill">{post.subredditNamePrefixed}</span>
          <span className="muted small">• u/{post.author}</span>
        </div>
        <h1 className="h2">{post.title}</h1>

        {post.url ? (
          <a
            className="btn btn--primary"
            href={post.url}
            target="_blank"
            rel="noreferrer"
          >
            Open link
          </a>
        ) : null}
      </article>

      <section className="row">
        <h2 className="h2">Comments</h2>
      </section>

      {status === "loading" ? <p className="muted">Loading comments…</p> : null}
      {status === "failed" ? (
        <ErrorState
          title="Couldn’t load comments"
          message={error}
          onRetry={retry}
        />
      ) : null}
      {status === "succeeded" ? <CommentsList comments={comments} /> : null}
    </div>
  );
}
