import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchCommentsByPermalinkAPI } from "./commentsAPI";

export const fetchCommentsForPost = createAsyncThunk(
  "comments/fetchCommentsForPost",
  async ({ postId, permalink }) => {
    const comments = await fetchCommentsByPermalinkAPI(permalink);
    return { postId, comments };
  },
);

const initialState = {
  byPostId: {
    // [postId]: { items: [], status, error }
  },
};

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    clearCommentsError(state, action) {
      const postId = action.payload;
      if (state.byPostId[postId]) {
        state.byPostId[postId].error = null;
        if (state.byPostId[postId].status === "failed") {
          state.byPostId[postId].status = "idle";
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommentsForPost.pending, (state, action) => {
        const { postId } = action.meta.arg;
        if (!state.byPostId[postId]) {
          state.byPostId[postId] = { items: [], status: "idle", error: null };
        }
        state.byPostId[postId].status = "loading";
        state.byPostId[postId].error = null;
      })
      .addCase(fetchCommentsForPost.fulfilled, (state, action) => {
        const { postId, comments } = action.payload;
        state.byPostId[postId] = {
          items: comments,
          status: "succeeded",
          error: null,
        };
      })
      .addCase(fetchCommentsForPost.rejected, (state, action) => {
        const { postId } = action.meta.arg;
        if (!state.byPostId[postId]) {
          state.byPostId[postId] = { items: [], status: "idle", error: null };
        }
        state.byPostId[postId].status = "failed";
        state.byPostId[postId].error =
          action.error?.message || "Failed to load comments";
      });
  },
});

export const { clearCommentsError } = commentsSlice.actions;
export default commentsSlice.reducer;
