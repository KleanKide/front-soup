import { useState } from 'react'
import type { Site } from '../lib/types'
import { imageSource } from '../lib/safe'
import { homeHref, projectHref } from '../router'
import StatusBadge from '../components/StatusBadge'
import LinkList from '../components/LinkList'
import CopyButton from '../components/CopyButton'

type Props = { site: Site; id: string }

export default function Project({ site, id }: Props) {
  const [imageFailed, setImageFailed] = useState(false)
  const project = site.projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="container page">
        <h1>Project not found</h1>
        <p><a href={homeHref}>← Back to all projects</a></p>
      </div>
    )
  }

  const parent = project.parent ? site.projects.find((p) => p.id === project.parent) : undefined
  const children = site.projects.filter((p) => p.parent === project.id)
  const image = imageSource(project.image)

  const facts: [string, string][] = []
  if (project.category) facts.push(['Category', project.category])
  if (project.license) facts.push(['License', project.license])
  if (project.updated) facts.push(['Last updated', project.updated])

  return (
    <div className="container page">
      <p className="back"><a href={homeHref}>← Back to all projects</a></p>

      <header className="project-head">
        <div className="badge-row">
          <StatusBadge status={project.status} />
          {project.statusNote && <span className="status-note" dir="auto">{project.statusNote}</span>}
          {project.featured && <span className="featured-tag">Featured</span>}
        </div>
        <h1 dir="auto">{project.name}</h1>
        {project.tagline && <p className="lead" dir="auto">{project.tagline}</p>}
      </header>

      <div className="project-layout">
        <div className="project-main">
          {image?.kind === 'local' && !imageFailed && (
            <img
              className="project-image"
              src={image.src}
              alt={project.name}
              onError={() => setImageFailed(true)}
            />
          )}

          {project.summary && (
            <section>
              <h2>What it does</h2>
              <p className="summary" dir="auto">{project.summary}</p>
            </section>
          )}

          {project.audience && (
            <section>
              <h2>Who it is for</h2>
              <p dir="auto">{project.audience}</p>
            </section>
          )}

          {project.description && (
            <section>
              <h2>Details</h2>
              {project.description.map((text, i) => (
                <p key={i} dir="auto">{text}</p>
              ))}
            </section>
          )}

          {project.highlights.length > 0 && (
            <section>
              <h2>Key numbers</h2>
              <ul className="highlights">
                {project.highlights.map((h, i) => (
                  <li key={i}>
                    <span className="hl-value" dir="auto">{h.value}</span>
                    {h.label && <span className="hl-label" dir="auto">{h.label}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.features.length > 0 && (
            <section>
              <h2>What is inside</h2>
              <ul className="features">
                {project.features.map((f, i) => (
                  <li key={i}>
                    {f.title && <h3 dir="auto">{f.title}</h3>}
                    {f.text && <p dir="auto">{f.text}</p>}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="project-side">
          {project.install && (
            <section className="panel">
              <h2>Install</h2>
              <div className="install">
                <code>{project.install}</code>
                <CopyButton text={project.install} />
              </div>
            </section>
          )}

          {facts.length > 0 && (
            <section className="panel">
              <h2>Facts</h2>
              <dl className="facts">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd dir="auto">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {project.tags.length > 0 && (
            <section className="panel">
              <h2>Tags</h2>
              <ul className="tags">
                {project.tags.map((t) => (
                  <li key={t} dir="auto">{t}</li>
                ))}
              </ul>
            </section>
          )}

          {project.links.length > 0 && (
            <section className="panel">
              <h2>Links</h2>
              <LinkList links={project.links} />
            </section>
          )}

          {image?.kind === 'remote' && (
            <section className="panel">
              <h2>Image</h2>
              <p><a href={image.url} target="_blank" rel="noopener noreferrer">{image.url}</a></p>
            </section>
          )}

          {(parent || children.length > 0) && (
            <section className="panel">
              <h2>Related</h2>
              {parent && (
                <p>
                  Part of <a href={projectHref(parent.id)} dir="auto">{parent.name}</a>
                </p>
              )}
              {children.length > 0 && (
                <>
                  <p>Parts:</p>
                  <ul className="links">
                    {children.map((c) => (
                      <li key={c.id}>
                        <a href={projectHref(c.id)} dir="auto">{c.name}</a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>
          )}
        </aside>
      </div>
    </div>
  )
}
