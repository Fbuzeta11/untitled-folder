import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { searchPosts, setSearchTerm } from "../../features/posts/postsSlice";

export default function SearchBar() {
  const [value, setValue] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function onSubmit(e) {
    e.preventDefault();
    const term = value.trim();
    if (!term) return;
    dispatch(setSearchTerm(term));
    dispatch(searchPosts(term));
    navigate(`/search?q=${encodeURIComponent(term)}`);
  }

  return (
    <form className="search" onSubmit={onSubmit}>
      <input
        className="input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search posts..."
        aria-label="Search"
      />
      <button className="btn btn--primary" type="submit">
        Search
      </button>
    </form>
  );
}