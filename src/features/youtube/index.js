import { search } from '../../services/youtubeApi.js';

export async function searchYouTube(query) {
  return await search(query);
}

export async function getVideoInfo(id) {
  return {
    id,
    title: 'YouTube Video',
    channel: 'Source Channel',
    duration: '3:45'
  };
}
