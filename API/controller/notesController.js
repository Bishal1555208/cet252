function getAllNotes(db, req, res) {
  db.all(
    "SELECT * FROM notes ORDER BY COALESCE(created_at, id) DESC",
    [],
    (err, rows) => {
      if (err) {
        console.error(err)
        return res.status(500).json({ error: 'Failed to load notes' })
      }
      res.json(rows)
    }
  )
}

function getNoteById(db, req, res) {
  db.get("SELECT * FROM notes WHERE id = ?", [req.params.id], (err, row) => {
    if (err) {
      console.error(err)
      return res.status(500).json({ error: 'Failed to load note' })
    }
    if (!row) {
      return res.status(404).json({ error: 'Note not found' })
    }
    res.json(row)
  })
}

function createNote(db, req, res) {
  const { title, content } = req.body
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' })
  }

  db.run(
    'INSERT INTO notes (title, content, created_at) VALUES (?, ?, CURRENT_TIMESTAMP)',
    [title, content],
    function (err) {
      if (err) {
        console.error(err)
        return res.status(500).json({ error: 'Failed to create note' })
      }
      res.status(201).json({ id: this.lastID })
    }
  )
}

function updateNote(db, req, res) {
  const { title, content } = req.body
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' })
  }

  db.run(
    'UPDATE notes SET title = ?, content = ? WHERE id = ?',
    [title, content, req.params.id],
    function (err) {
      if (err) {
        console.error(err)
        return res.status(500).json({ error: 'Failed to update note' })
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Note not found' })
      }
      res.json({ message: 'Note updated successfully' })
    }
  )
}

function deleteNote(db, req, res) {
  db.run('DELETE FROM notes WHERE id = ?', [req.params.id], function (err) {
    if (err) {
      console.error(err)
      return res.status(500).json({ error: 'Failed to delete note' })
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Note not found' })
    }
    res.json({ message: 'Note deleted successfully' })
  })
}

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
}
