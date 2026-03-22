const notes = [];

function addNote(title, content) {
  notes.push({ title, content, createdAt: new Date() });
  return notes[notes.length - 1];
}

function listNotes() {
  return notes;
}

function findNote(title) {
  return notes.find(n => n.title === title);
}

/**
 * Searches notes by title or content match
 * @param {string} query - The search query to match against note titles and content
 * @returns {Array<{title: string, content: string, createdAt: Date}>} Notes matching the query
 */
function searchNotes(query) {
  return notes.filter(n =>
    n.title.includes(query) || n.content.includes(query)
  );
}

module.exports = { addNote, listNotes, findNote, searchNotes };
