import { useEffect, useMemo, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:3000'

export default function Dashboard() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`${API_BASE}/notes`)
      if (!response.ok) {
        throw new Error('Unable to load notes')
      }
      const data = await response.json()
      setNotes(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setTitle('')
    setContent('')
    setEditingId(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError(null)

    try {
      const method = editingId ? 'PUT' : 'POST'
      const url = editingId ? `${API_BASE}/notes/${editingId}` : `${API_BASE}/notes`
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Unable to save note')
      }

      await fetchNotes()
      resetForm()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) {
      return
    }

    setSaving(true)
    setError(null)

    try {
      const response = await fetch(`${API_BASE}/notes/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Unable to delete note')
      }

      await fetchNotes()
      if (editingId === id) resetForm()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (note) => {
    setEditingId(note.id)
    setTitle(note.title)
    setContent(note.content)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const noteCount = notes.length

  const renderedNotes = useMemo(
    () =>
      notes.map((note) => {
        const createdAt = note.created_at ? note.created_at.replace(' ', 'T') : null
        const timestamp = createdAt && !isNaN(Date.parse(createdAt)) ? new Date(createdAt) : null

        return {
          ...note,
          excerpt:
            note.content.length > 140
              ? `${note.content.slice(0, 140)}...`
              : note.content,
          time: timestamp ? timestamp.toLocaleString() : note.created_at || 'Just now',
        }
      }),
    [notes]
  )

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Semester 1 • Biology</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950">{editingId ? 'Edit Note' : 'Create New Note'}</h1>
            <p className="mt-2 text-sm text-slate-600">Capture your thoughts and study materials.</p>
          </div>
          <div className="rounded-3xl bg-slate-50 px-4 py-2 text-sm text-slate-600">{editingId ? 'Editing' : 'New Entry'}</div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <label className="space-y-3 text-sm text-slate-700">
              <span className="block font-medium">Note Title</span>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                type="text"
                placeholder="e.g. Organic Chemistry: Alkanes"
                className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-400"
              />
            </label>
            <label className="space-y-3 text-sm text-slate-700">
              <span className="block font-medium">Content</span>
              <textarea
                value={content}
                onChange={(event) => setContent(event.target.value)}
                rows="10"
                placeholder="Start typing your study notes here..."
                className="w-full resize-none rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-400"
              />
            </label>
            {error ? <p className="text-sm text-rose-600">{error}</p> : null}
            <div className="flex items-center justify-between rounded-3xl bg-white px-4 py-3 shadow-sm shadow-slate-900/5">
              <span className="text-sm text-slate-600">Auto-saving enabled</span>
              <button
                type="submit"
                disabled={saving || !title || !content}
                className="rounded-3xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-sky-600/20 transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? 'Saving...' : editingId ? 'Update Note' : 'Add Note'}
              </button>
            </div>
          </form>

          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/5">
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">My Notes Library</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">Sorted by Recent</h2>
                </div>
                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">{noteCount} Notes</span>
              </div>

              {loading ? (
                <p className="text-sm text-slate-600">Loading notes...</p>
              ) : renderedNotes.length === 0 ? (
                <p className="text-sm text-slate-600">No notes yet — add one to get started.</p>
              ) : (
                <div className="space-y-4">
                  {renderedNotes.map((note) => (
                    <article key={note.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm shadow-slate-900/5">
                      <div className="flex items-start gap-4 border-l-4 border-sky-600 p-5">
                        <div className="min-w-[50px] rounded-3xl bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                          Note
                        </div>
                        <div className="flex-1 space-y-3">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <h3 className="text-lg font-semibold text-slate-950">{note.title}</h3>
                            <span className="text-sm text-slate-500">{note.time}</span>
                          </div>
                          <p className="text-sm leading-6 text-slate-600">{note.excerpt}</p>
                          <div className="flex flex-wrap gap-3">
                            <button
                              type="button"
                              onClick={() => handleEdit(note)}
                              className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm shadow-slate-900/5 transition hover:bg-slate-100"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(note.id)}
                              className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-rose-600 shadow-sm shadow-slate-900/5 transition hover:bg-rose-50"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-sky-600 p-6 text-white shadow-lg shadow-sky-600/10">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-100">AI Summaries</p>
                <h3 className="mt-3 text-xl font-semibold">Get key takeaways from your long lectures instantly.</h3>
              </div>
              <div className="rounded-3xl bg-slate-100 p-6 text-slate-900 shadow-sm shadow-slate-900/5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Collaborate</p>
                <h3 className="mt-3 text-xl font-semibold">Share study folders with your classmates.</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
