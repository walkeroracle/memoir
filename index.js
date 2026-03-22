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

function deleteNote(title) {
  const index = notes.findIndex(n => n.title === title);
  if (index === -1) return null;
  return notes.splice(index, 1)[0];
}

module.exports = { addNote, listNotes, findNote, deleteNote };
