const express = require('express')
const {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} = require('../controller/notesController')

module.exports = (db) => {
  const router = express.Router()

  router.get('/', (req, res) => getAllNotes(db, req, res))
  router.get('/:id', (req, res) => getNoteById(db, req, res))
  router.post('/', (req, res) => createNote(db, req, res))
  router.put('/:id', (req, res) => updateNote(db, req, res))
  router.delete('/:id', (req, res) => deleteNote(db, req, res))

  return router
}
