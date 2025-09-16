const express = require("express");
const { getNotes, addNote, updateNote, deleteNote } = require("../controllers/noteController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/")
  .get(protect, getNotes)
  .post(protect, addNote);

router.route("/:id")
  .put(protect, updateNote)
  .delete(protect, deleteNote);

module.exports = router;
