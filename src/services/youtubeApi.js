const API_BASE = import.meta.env.VITE_API_URL || '';

export async function search(query) {
  if (!query?.trim()) {
    return [];
  }

  const response = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error('YouTube search failed');
  }

  const data = await response.json();
  return (data.results || []).map((item) => ({
    id: item.videoId,
    title: item.title,
    channel: item.channel,
    duration: item.duration,
    thumbnail: `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`
  }));
}
