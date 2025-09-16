const Note = require("../models/Note");

// Get all notes
const getNotes = async (req, res) => {
  const notes = await Note.find({ user: req.user.id });
  res.json(notes);
};

// Add note
const addNote = async (req, res) => {
  const { title, description } = req.body;
  const note = await Note.create({ user: req.user.id, title, description });
  res.json(note);
};

// Update note
const updateNote = async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ message: "Note not found" });
  if (note.user.toString() !== req.user.id)
    return res.status(401).json({ message: "Not authorized" });

  note.title = req.body.title || note.title;
  note.description = req.body.description || note.description;
  const updated = await note.save();
  res.json(updated);
};

// Delete note
const deleteNote = async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ message: "Note not found" });
  if (note.user.toString() !== req.user.id)
    return res.status(401).json({ message: "Not authorized" });

  await note.deleteOne();
  res.json({ message: "Note removed" });
};

module.exports = { getNotes, addNote, updateNote, deleteNote };
