import { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import { sites } from './data/sites'

// Loading fallback while a site's code-split bundle loads.
function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center" style={{ background: '#05050c' }}>
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-cyan-400/20 border-t-cyan-400 animate-spin" />
        <span className="text-[10px] font-mono tracking-[0.4em] text-cyan-400/60 uppercase">
          Loading
        </span>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        {sites.map((site) => {
          const SiteComponent = site.component
          return <Route key={site.id} path={site.path} element={<SiteComponent />} />
        })}
      </Routes>
    </Suspense>
  )
}
