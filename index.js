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

module.exports = { addNote, listNotes, findNote };
