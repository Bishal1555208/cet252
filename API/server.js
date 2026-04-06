const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect database
const db = new sqlite3.Database("./notes.db");

// Create table
db.run(`
CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL
)`);

/**
 * @api {get} /notes Get all notes
 * @apiName GetNotes
 * @apiGroup Notes
 */
app.get("/notes", (req, res) => {
    db.all("SELECT * FROM notes", [], (err, rows) => {
        res.json(rows);
    });
});

/**
 * @api {get} /notes/:id Get single note
 */
app.get("/notes/:id", (req, res) => {
    db.get("SELECT * FROM notes WHERE id=?", [req.params.id], (err, row) => {
        res.json(row);
    });
});

/**
 * @api {post} /notes Create note
 */
app.post("/notes", (req, res) => {
    const { title, content } = req.body;
    db.run("INSERT INTO notes (title, content) VALUES (?, ?)",
        [title, content],
        function () {
            res.json({ id: this.lastID });
        });
});

/**
 * @api {put} /notes/:id Update note
 */
app.put("/notes/:id", (req, res) => {
    const { title, content } = req.body;
    db.run("UPDATE notes SET title=?, content=? WHERE id=?",
        [title, content, req.params.id],
        () => {
            res.json({ message: "Updated successfully" });
        });
});

/**
 * @api {delete} /notes/:id Delete note
 */
app.delete("/notes/:id", (req, res) => {
    db.run("DELETE FROM notes WHERE id=?", [req.params.id], () => {
        res.json({ message: "Deleted successfully" });
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});