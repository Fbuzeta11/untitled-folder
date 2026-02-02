export function normalizeComment(child) {
  const data = child?.data || {};
  return {
    id: data.id,
    author: data.author,
    body: data.body,
    createdUtc: data.created_utc,
    score: data.score,
  };
}

export async function fetchCommentsByPermalinkAPI(permalink) {
  const res = await fetch(`https://www.reddit.com${permalink}.json`);
  if (!res.ok) throw new Error("Failed to fetch comments");
  const json = await res.json();

  const commentsListing = json?.[1]?.data?.children || [];
  return commentsListing
    .filter((c) => c.kind === "t1") // comment kind
    .map(normalizeComment);
}
