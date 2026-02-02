import React from "react";
import { MemoryRouter } from "react-router-dom";
import { mount } from "enzyme";
import PostCard from "../components/PostCard/PostCard";

describe("PostCard", () => {
  it("renders the post title", () => {
    const post = {
      id: "abc",
      title: "Hello Reddit",
      author: "someone",
      createdUtc: Math.floor(Date.now() / 1000) - 60,
      score: 10,
      numComments: 2,
      subreddit: "reactjs",
      subredditNamePrefixed: "r/reactjs",
      permalink: "/r/reactjs/comments/abc/test/",
      thumbnail: null,
      url: "https://example.com",
    };

    const wrapper = mount(
      <MemoryRouter>
        <PostCard post={post} />
      </MemoryRouter>,
    );

    expect(wrapper.text()).toContain("Hello Reddit");
  });
});
