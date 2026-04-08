export default function Resources() {
  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Resources</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-950">Study resources</h1>
        <p className="mt-2 text-sm text-slate-600">Explore guides, tips, and reference material for your courses.</p>
      </header>
      <div className="grid gap-4">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-900/5">
          <h2 className="text-xl font-semibold text-slate-950">Exam Preparation Guide</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">A checklist to help you review efficiently before your next exam.</p>
        </div>
      </div>
    </div>
  )
}
