// Note statistics
function getStats(notes) {
  const total = notes.length;
  const avgLength = notes.reduce((sum, n) => sum + n.content.length, 0) / total;
  return { total, avgLength };
}
