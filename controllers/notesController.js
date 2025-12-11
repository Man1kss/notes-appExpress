let notes = [
  { id: 1, title: 'Первая заметка', content: 'Содержимое первой заметки' },
  { id: 2, title: 'Вторая заметка', content: 'Содержимое второй заметки' }
];

exports.getAllNotes = (req, res) => {
  res.json(notes);
};

exports.getNoteById = (req, res) => {
  const id = parseInt(req.params.id);
  const note = notes.find(n => n.id === id);
  if (!note) return res.status(404).json({ error: 'Заметка не найдена' });
  res.json(note);
};

exports.createNote = (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Название и содержимое обязательны' });
  }
  const newNote = {
    id: notes.length > 0 ? Math.max(...notes.map(n => n.id)) + 1 : 1,
    title,
    content
  };
  notes.push(newNote);
  res.status(201).json(newNote);
};

exports.updateNote = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;
  const noteIndex = notes.findIndex(n => n.id === id);
  if (noteIndex === -1) {
    return res.status(404).json({ error: 'Заметка не найдена' });
  }
  notes[noteIndex] = { ...notes[noteIndex], title, content };
  res.json(notes[noteIndex]);
};

exports.deleteNote = (req, res) => {
  const id = parseInt(req.params.id);
  const noteIndex = notes.findIndex(n => n.id === id);
  if (noteIndex === -1) {
    return res.status(404).json({ error: 'Заметка не найдена' });
  }
  const deletedNote = notes.splice(noteIndex, 1);
  res.json({ message: 'Заметка удалена', note: deletedNote[0] });
};

exports.searchNotes = (req, res) => {
  const { title } = req.query;
  if (!title) return res.status(400).json({ error: 'Необходим параметр title' });
  const filtered = notes.filter(note => note.title.toLowerCase().includes(title.toLowerCase()));
  res.json(filtered);
};