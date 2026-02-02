export const selectCommentsStateForPost = (state, postId) =>
  state.comments.byPostId[postId] || { items: [], status: "idle", error: null };
