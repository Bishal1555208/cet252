export default function Folders() {
  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Folders</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-950">Organize your notes</h1>
        <p className="mt-2 text-sm text-slate-600">Group your notes by course, exam, or topic.</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {['Biology', 'Economics', 'History', 'Resources'].map((folder) => (
          <div key={folder} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5">
            <h2 className="text-xl font-semibold text-slate-950">{folder}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Quick access to notes and study materials for {folder.toLowerCase()}.</p>
          </div>
        ))}
      </div>
    </div>
  )
}
