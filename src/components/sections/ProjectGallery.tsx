import { projects } from '../../data/projects.ts'
import { AnimatedHeading } from '../common/AnimatedHeading.tsx'

export function ProjectGallery() {
  return (
    <section className="bg-negro-suave px-4 py-16 text-texto sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header data-reveal className="mb-12 text-center">
          <p className="subtitulo-glow mb-3 text-xs font-bold uppercase tracking-[0.3em] text-acento">
            Galería
          </p>
          <AnimatedHeading as="h1" className="mb-4 text-3xl font-bold sm:text-4xl" text="Proyectos en detalle" />
          <p className="subtitulo-glow mx-auto max-w-2xl leading-relaxed text-texto-suave">
            Capturas y detalles de las aplicaciones que he desarrollado.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              data-reveal
              key={project.title}
              className="overflow-hidden rounded-2xl border border-borde bg-superficie shadow-xl shadow-black/20"
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={`Vista previa de ${project.title}`}
                  className="aspect-video w-full object-cover"
                />
              ) : (
                <div className="flex aspect-video items-center justify-center border-b border-borde bg-superficie-alta">
                  <div className="text-center">
                    <svg
                      className="mx-auto mb-3 h-12 w-12 text-acento"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="16" rx="2" />
                      <circle cx="8" cy="9" r="1.5" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="m5 18 4-4 3 3 2-2 5 3" />
                    </svg>
                    <p className="text-sm text-texto-suave">Capturas próximamente</p>
                  </div>
                </div>
              )}

              <div className="p-6">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <AnimatedHeading className="text-xl font-bold" text={project.title} />
                  {project.status && (
                    <span className="shrink-0 rounded-full border border-acento/60 bg-acento/10 px-3 py-1 text-xs font-semibold text-acento">
                      {project.status}
                    </span>
                  )}
                </div>

                <p className="subtitulo-glow mb-5 leading-relaxed text-texto-suave">{project.description}</p>

                <ul className="mb-6 flex flex-wrap gap-2" aria-label="Tecnologías utilizadas">
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-borde bg-superficie-alta px-3 py-1.5 text-xs font-medium"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-lg bg-acento px-4 py-2 text-sm font-bold text-negro-suave transition-colors hover:bg-acento/80"
                  >
                    Ver código en GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
