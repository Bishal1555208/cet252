//// API setup
const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const sqlite3 = require('sqlite3').verbose()
const notesRouter = require('./routes/notes')

const app = express()
app.use(cors())
app.use(bodyParser.json())

const db = new sqlite3.Database('./notes.db', (err) => {
  if (err) {
    console.error('Failed to open database:', err.message)
    process.exit(1)
  }
})

db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`
  )

  db.all("PRAGMA table_info(notes)", [], (err, rows) => {
    if (err) {
      console.error('Failed to read table schema:', err.message)
      return
    }

    const hasCreatedAt = rows.some((column) => column.name === 'created_at')
    if (!hasCreatedAt) {
      db.run("ALTER TABLE notes ADD COLUMN created_at TEXT", (alterErr) => {
        if (alterErr) {
          console.error('Failed to migrate notes table:', alterErr.message)
          return
        }
        db.run(
          "UPDATE notes SET created_at = CURRENT_TIMESTAMP WHERE created_at IS NULL",
          (updateErr) => {
            if (updateErr) {
              console.error('Failed to update created_at values:', updateErr.message)
            }
          }
        )
      })
    }
  })

  db.get('SELECT COUNT(*) AS count FROM notes', (err, row) => {
    if (err) {
      console.error('Failed to count notes:', err.message)
      return
    }

    if (row.count === 0) {
      const sampleNotes = [
        {
          title: 'Cell Structure & Function',
          content:
            'Overview of eukaryotic vs prokaryotic cells, mitochondria, ribosomes, and the nuclear envelope.',
        },
        {
          title: 'Macroeconomics 101',
          content:
            'Notes on GDP calculation methods: expenditure, income, and value added approaches.',
        },
        {
          title: 'Modern History: WW2 Origins',
          content:
            'Analysis of the Treaty of Versailles and its impact on the economic stability of the Weimar Republic.',
        },
      ]

      const stmt = db.prepare('INSERT INTO notes (title, content) VALUES (?, ?)')
      sampleNotes.forEach((note) => stmt.run(note.title, note.content))
      stmt.finalize()
    }
  })
})

app.use('/notes', notesRouter(db))

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Server error' })
})

const defaultPort = process.env.PORT || 3000
const fallbackPort = 3002

const server = app.listen(defaultPort, () => {
  console.log(`Server running at http://localhost:${defaultPort}`)
})

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.warn(`Port ${defaultPort} is busy, trying ${fallbackPort} instead.`)
    app.listen(fallbackPort, () => {
      console.log(`Server running at http://localhost:${fallbackPort}`)
    })
  } else {
    console.error(error)
    process.exit(1)
  }
})