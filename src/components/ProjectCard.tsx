import type { Project } from '../lib/types';
import { projectHref } from '../router';
import StatusBadge from './StatusBadge';

type Props = { project: Project; parentName?: string };

export default function ProjectCard({ project, parentName }: Props) {
  const { name, status, tagline, summary, audience, statusNote, category } = project;
  return (
    <article className={project.featured ? 'card card-featured' : 'card'}>
      <div className="card-top">
        <StatusBadge status={status} />
        {category && <span className="category" dir="auto">{category}</span>}
      </div>

      <h3 dir="auto">
        <a className="card-link" href={projectHref(project.id)}>{name}</a>
      </h3>
      {tagline && <p className="tagline" dir="auto">{tagline}</p>}
      {summary && <p dir="auto">{summary}</p>}

      <dl className="card-facts">
        {audience && (
          <div>
            <dt>For</dt>
            <dd dir="auto">{audience}</dd>
          </div>
        )}
        {statusNote && (
          <div>
            <dt>Status</dt>
            <dd dir="auto">{statusNote}</dd>
          </div>
        )}
        {parentName && (
          <div>
            <dt>Part of</dt>
            <dd dir="auto">{parentName}</dd>
          </div>
        )}
      </dl>

      <span className="card-cta" aria-hidden="true">View project →</span>
    </article>
  );
}
