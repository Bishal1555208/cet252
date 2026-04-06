const API = "http://localhost:3000/notes";

const noteForm = document.getElementById("noteForm");
const notesList = document.getElementById("notesList");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");

async function loadNotes() {
    try {
        const res = await fetch(API);
        const notes = await res.json();

        notesList.innerHTML = "";

        if (!notes.length) {
            notesList.innerHTML = "<li>No notes found.</li>";
            return;
        }

        notes.forEach((note) => {
            const li = document.createElement("li");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => deleteNote(note.id));

            li.textContent = `${note.title} - ${note.content} `;
            li.appendChild(deleteButton);
            notesList.appendChild(li);
        });
    } catch (error) {
        notesList.innerHTML = "<li>Unable to load notes.</li>";
        console.error("Failed to load notes:", error);
    }
}

async function addNote(event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) {
        return;
    }

    try {
        await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content }),
        });

        titleInput.value = "";
        contentInput.value = "";
        loadNotes();
    } catch (error) {
        console.error("Failed to add note:", error);
    }
}

async function deleteNote(id) {
    try {
        await fetch(`${API}/${id}`, { method: "DELETE" });
        loadNotes();
    } catch (error) {
        console.error("Failed to delete note:", error);
    }
}

noteForm.addEventListener("submit", addNote);
window.addEventListener("DOMContentLoaded", loadNotes);
