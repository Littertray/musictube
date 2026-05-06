export function createQueue(initial = []) {
  return [...initial];
}

export function getNextTrack(queue, currentId) {
  const index = queue.findIndex((item) => item.id === currentId);
  if (index === -1 || index === queue.length - 1) {
    return queue[0];
  }
  return queue[index + 1];
}

export function getPreviousTrack(queue, currentId) {
  const index = queue.findIndex((item) => item.id === currentId);
  if (index <= 0) {
    return queue[queue.length - 1] || null;
  }
  return queue[index - 1];
}
