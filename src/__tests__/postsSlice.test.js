import postsReducer, {
  setSelectedSubreddit,
  setSearchTerm,
} from "../features/posts/postsSlice";

describe("postsSlice", () => {
  it("sets selected subreddit and clears searchTerm", () => {
    const state = {
      items: [],
      status: "idle",
      error: null,
      selectedSubreddit: "popular",
      searchTerm: "react",
      lastRequest: null,
    };

    const next = postsReducer(state, setSelectedSubreddit("javascript"));
    expect(next.selectedSubreddit).toBe("javascript");
    expect(next.searchTerm).toBe("");
  });

  it("sets searchTerm", () => {
    const state = {
      items: [],
      status: "idle",
      error: null,
      selectedSubreddit: "popular",
      searchTerm: "",
      lastRequest: null,
    };

    const next = postsReducer(state, setSearchTerm("redux"));
    expect(next.searchTerm).toBe("redux");
  });
});
