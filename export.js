// Export notes to JSON format
function exportNotes(notes) {
  return JSON.stringify(notes, null, 2);
}

function importNotes(json) {
  return JSON.parse(json);
}
