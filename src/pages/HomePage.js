import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router-dom";
import SubredditFilter from "../components/SubredditFilter/SubredditFilter";
import PostList from "../components/PostList/PostList";
import Skeleton from "../components/Skeleton/Skeleton";
import ErrorState from "../components/ErrorState/ErrorState";

import {
  fetchPostsBySubreddit,
  searchPosts,
  setSelectedSubreddit,
  setSearchTerm,
} from "../features/posts/postsSlice";

import {
  selectPosts,
  selectPostsStatus,
  selectPostsError,
  selectSelectedSubreddit,
  selectLastRequest,
} from "../features/posts/postsSelectors";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function HomePage() {
  const dispatch = useDispatch();
  const { subreddit } = useParams();
  const query = useQuery();
  const q = query.get("q");

  const posts = useSelector(selectPosts);
  const status = useSelector(selectPostsStatus);
  const error = useSelector(selectPostsError);
  const selected = useSelector(selectSelectedSubreddit);
  const lastRequest = useSelector(selectLastRequest);

  // Initial / route-driven load
  useEffect(() => {
    if (q) {
      dispatch(setSearchTerm(q));
      dispatch(searchPosts(q));
      return;
    }
    const sub = subreddit || selected || "popular";
    dispatch(fetchPostsBySubreddit(sub));
  }, [dispatch, subreddit, q]); // selected not needed (avoid loop)

  const onSelectSubreddit = (sub) => {
    dispatch(setSelectedSubreddit(sub));
    dispatch(fetchPostsBySubreddit(sub));
  };

  const onRetry = () => {
    if (!lastRequest) return;
    if (lastRequest.type === "search") dispatch(searchPosts(lastRequest.value));
    if (lastRequest.type === "subreddit")
      dispatch(fetchPostsBySubreddit(lastRequest.value));
  };

  return (
    <>
      <section className="row">
        <h1 className="h1">
          {q ? `Search: "${q}"` : `r/${subreddit || selected}`}
        </h1>
        <p className="muted">
          Browse, search, and open a post to view comments.
        </p>
      </section>

      <SubredditFilter
        selected={subreddit || selected}
        onSelect={onSelectSubreddit}
      />

      {status === "loading" ? <Skeleton /> : null}

      {status === "failed" ? (
        <ErrorState
          title="Couldn’t load posts"
          message={error}
          onRetry={onRetry}
        />
      ) : null}

      {status === "succeeded" ? <PostList posts={posts} /> : null}
    </>
  );
}
