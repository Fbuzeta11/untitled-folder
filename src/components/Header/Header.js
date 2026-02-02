import React from "react";
import { Link, useLocation } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";

export default function Header() {
  const location = useLocation();
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="header__left">
          <Link to="/" className="brand">
            <span className="brand__dot" />
            Reddit Lite
          </Link>
          <span className="muted small hide-mobile">{location.pathname}</span>
        </div>
        <SearchBar />
      </div>
    </header>
  );
}
