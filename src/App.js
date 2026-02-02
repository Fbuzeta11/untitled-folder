import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header/Header";
import HomePage from "./pages/HomePage";
import PostPage from "./pages/PostPage";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="container fade-in">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/r/:subreddit" element={<HomePage />} />
          <Route path="/search" element={<HomePage />} />
          <Route path="/post/:postId" element={<PostPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
