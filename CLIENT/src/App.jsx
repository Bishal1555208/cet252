import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Shared from './pages/Shared.jsx'
import Folders from './pages/Folders.jsx'
import Resources from './pages/Resources.jsx'

const navItems = [
  { label: 'My Notes', path: '/' },
  { label: 'Shared', path: '/shared' },
  { label: 'Folders', path: '/folders' },
  { label: 'Resources', path: '/resources' },
]

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-950">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <div className="rounded-3xl bg-slate-900 px-4 py-3 text-lg font-semibold text-white shadow-lg shadow-slate-900/10">
                Student Notes Hub
              </div>
              <div className="hidden items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600 sm:flex">
                <span className="font-semibold text-slate-900">Semester 1</span>
                <span className="h-1 w-1 rounded-full bg-slate-400" />
                <span>Biology</span>
              </div>
            </div>
            <nav className="flex flex-wrap items-center gap-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/shared" element={<Shared />} />
            <Route path="/folders" element={<Folders />} />
            <Route path="/resources" element={<Resources />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
