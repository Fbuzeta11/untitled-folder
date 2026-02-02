export function normalizePost(child) {
  const data = child?.data || {};
  return {
    id: data.id,
    name: data.name, // t3_xxx
    title: data.title,
    author: data.author,
    subreddit: data.subreddit,
    subredditNamePrefixed: data.subreddit_name_prefixed,
    createdUtc: data.created_utc,
    numComments: data.num_comments,
    score: data.score,
    permalink: data.permalink,
    thumbnail:
      data.thumbnail && data.thumbnail.startsWith("http") ? data.thumbnail : null,
    url: data.url,
    isVideo: Boolean(data.is_video),
  };
}

export async function fetchPostsBySubredditAPI(subreddit) {
  const res = await fetch(`https://www.reddit.com/r/${subreddit}.json?limit=25`);
  if (!res.ok) throw new Error("Failed to fetch posts");
  const json = await res.json();
  return (json?.data?.children || []).map(normalizePost);
}

export async function searchPostsAPI(term) {
  const q = encodeURIComponent(term);
  const res = await fetch(`https://www.reddit.com/search.json?q=${q}&limit=25`);
  if (!res.ok) throw new Error("Failed to search posts");
  const json = await res.json();
  return (json?.data?.children || []).map(normalizePost);
}