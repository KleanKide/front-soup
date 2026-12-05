import { useMemo, useState } from 'react'
import type { Project, Site } from '../lib/types'
import { STATUS_GROUPS, statusInfo } from '../lib/status'
import type { Tone } from '../lib/status'
import ProjectCard from '../components/ProjectCard'
import FilterBar from '../components/FilterBar'

type Props = { site: Site }

function byFeaturedThenName(a: Project, b: Project) {
  if (a.featured !== b.featured) return a.featured ? -1 : 1
  return a.name.localeCompare(b.name)
}

function matches(p: Project, q: string) {
  if (!q) return true
  const haystack = [p.name, p.tagline, p.summary, p.category, ...p.tags].join(' ').toLowerCase()
  return haystack.includes(q)
}

function Home({ site }: Props) {
  const { company, projects } = site
  const [query, setQuery] = useState('')
  const [tone, setTone] = useState<Tone | 'all'>('all')

  const nameById = useMemo(() => new Map(projects.map((p) => [p.id, p.name])), [projects])

  const q = query.trim().toLowerCase()
  const visible = useMemo(
    () =>
      projects.filter(
        (p) => (tone === 'all' || statusInfo(p.status).tone === tone) && matches(p, q),
      ),
    [projects, tone, q],
  )

  const groups = useMemo(
    () =>
      STATUS_GROUPS.map((g) => ({
        ...g,
        projects: visible.filter((p) => statusInfo(p.status).tone === g.tone).sort(byFeaturedThenName),
      })).filter((g) => g.projects.length > 0),
    [visible],
  )

  const options = useMemo(
    () =>
      STATUS_GROUPS.filter((g) => projects.some((p) => statusInfo(p.status).tone === g.tone)).map(
        (g) => ({ tone: g.tone, label: g.title }),
      ),
    [projects],
  )

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1 dir="auto">{company.name}</h1>
          {company.tagline && <p className="lead" dir="auto">{company.tagline}</p>}
          {company.about?.map((text, i) => (
            <p className="about" key={i} dir="auto">{text}</p>
          ))}
        </div>
      </section>

      <div className="container">
        {projects.length > 0 && (
          <FilterBar
            query={query}
            onQuery={setQuery}
            tone={tone}
            onTone={setTone}
            options={options}
            shown={visible.length}
            total={projects.length}
          />
        )}

        {projects.length === 0 && <p className="empty">No projects yet.</p>}

        {projects.length > 0 && visible.length === 0 && (
          <p className="empty">
            No project matches this search.{' '}
            <button
              type="button"
              className="link-button"
              onClick={() => {
                setQuery('')
                setTone('all')
              }}
            >
              Show all projects
            </button>
          </p>
        )}

        {groups.map((g) => (
          <section className="group" key={g.tone} aria-labelledby={`group-${g.tone}`}>
            <div className="group-head">
              <h2 id={`group-${g.tone}`}>{g.title}</h2>
              {g.hint && <p className="group-hint">{g.hint}</p>}
            </div>
            <div className="grid">
              {g.projects.map((p) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  parentName={p.parent ? nameById.get(p.parent) : undefined}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

export default Home
