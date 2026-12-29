import { AnimatedHeading } from './AnimatedHeading.tsx'
import type { Project } from '../../types/index.ts'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article data-reveal className="flex h-full flex-col rounded-2xl border border-borde bg-superficie p-6 text-left text-texto shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-2 hover:border-acento/60 hover:shadow-2xl hover:shadow-acento/5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="subtitulo-glow mb-2 text-xs font-bold uppercase tracking-[0.25em] text-acento">
            Proyecto
          </p>
          <AnimatedHeading as="h3" className="text-xl font-bold text-texto" text={project.title} />
          {project.status && (
            <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-acento/60 bg-acento/10 px-3 py-1 text-xs font-semibold text-acento">
              <span className="h-2 w-2 rounded-full bg-acento" aria-hidden="true" />
              {project.status}
            </span>
          )}
        </div>
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ver ${project.title} en GitHub`}
            className="shrink-0 rounded-lg bg-acento px-3 py-2 text-sm font-semibold text-negro-suave transition-all duration-300 hover:-translate-y-0.5 hover:bg-acento/80"
          >
            GitHub
          </a>
        )}
      </div>

      <p className="subtitulo-glow mb-6 flex-grow leading-relaxed text-texto-suave">{project.description}</p>

      <ul className="flex flex-wrap gap-2" aria-label="Tecnologías utilizadas">
        {project.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-full border border-borde bg-superficie-alta px-3 py-1.5 text-xs font-medium text-texto"
          >
            {technology}
          </li>
        ))}
      </ul>
    </article>
  )
}
