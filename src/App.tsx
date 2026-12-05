import { useEffect, useState } from 'react'
import type { Site } from './lib/types'
import { loadSite } from './lib/data'
import { useRoute } from './router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Project from './pages/Project'

function App() {
  const [data, setData] = useState<Site | null>(null)
  const [failed, setFailed] = useState(false)
  const route = useRoute()
  const routeKey = route.page === 'project' ? route.id : ''

  useEffect(() => {
    loadSite()
      .then((result) => setData(result))
      .catch(() => setFailed(true))
  }, [])

  useEffect(() => {
    if (!data) return
    const project = route.page === 'project' ? data.projects.find((p) => p.id === route.id) : undefined
    document.title = project ? `${project.name} · ${data.company.name}` : data.company.name
  }, [data, route])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [routeKey])

  if (failed) return <p className="state" role="alert">Could not load the data.</p>
  if (!data) return <p className="state">Loading…</p>

  return (
    <Layout company={data.company}>
      {route.page === 'project' ? <Project key={route.id} site={data} id={route.id} /> : <Home site={data} />}
    </Layout>
  )
}

export default App
