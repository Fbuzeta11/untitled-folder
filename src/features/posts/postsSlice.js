import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchPostsBySubredditAPI, searchPostsAPI } from "./postsAPI";

export const fetchPostsBySubreddit = createAsyncThunk(
  "posts/fetchPostsBySubreddit",
  async (subreddit) => {
    const posts = await fetchPostsBySubredditAPI(subreddit);
    return { subreddit, posts };
  },
);

export const searchPosts = createAsyncThunk(
  "posts/searchPosts",
  async (term) => {
    const posts = await searchPostsAPI(term);
    return { term, posts };
  },
);

const initialState = {
  items: [],
  status: "idle", // idle | loading | succeeded | failed
  error: null,
  selectedSubreddit: "popular",
  searchTerm: "",
  lastRequest: null, // { type: "subreddit"|"search", value: string }
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setSelectedSubreddit(state, action) {
      state.selectedSubreddit = action.payload;
      state.searchTerm = "";
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
    clearError(state) {
      state.error = null;
      if (state.status === "failed") state.status = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchPostsBySubreddit
      .addCase(fetchPostsBySubreddit.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        state.lastRequest = { type: "subreddit", value: action.meta.arg };
      })
      .addCase(fetchPostsBySubreddit.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.error = null;
        state.items = action.payload.posts;
        state.selectedSubreddit = action.payload.subreddit;
      })
      .addCase(fetchPostsBySubreddit.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message || "Something went wrong";
      })

      // searchPosts
      .addCase(searchPosts.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        state.lastRequest = { type: "search", value: action.meta.arg };
      })
      .addCase(searchPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.error = null;
        state.items = action.payload.posts;
        state.searchTerm = action.payload.term;
      })
      .addCase(searchPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message || "Something went wrong";
      });
  },
});

export const { setSelectedSubreddit, setSearchTerm, clearError } =
  postsSlice.actions;

export default postsSlice.reducer;
