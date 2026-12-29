import type { CSSProperties } from 'react'
import { AnimatedHeading } from '../common/AnimatedHeading.tsx'

const interests = [
  'Desarrollo de páginas web y aplicaciones móviles',
  'Diseño y gestión de bases de datos',
  'Optimización y automatización de procesos',
  'Inteligencia artificial y algoritmos',
  'Aprendizaje de lenguajes y tecnologías modernas',
]

const strengths = [
  'Comunicación',
  'Resolución de problemas',
  'Adaptabilidad',
  'Disposición para aprender',
  'Organización',
  'Responsabilidad',
  'Trabajo en equipo',
  'Aprendizaje autodidacta',
]

export function About() {
  return (
    <section className="bg-negro-suave px-4 py-20 text-center text-texto sm:px-6 lg:px-8">
      <header data-reveal className="mx-auto mb-12 max-w-3xl">
        <p className="subtitulo-glow mb-3 text-xs font-bold uppercase tracking-[0.3em] text-acento">Conóceme</p>
        <AnimatedHeading as="h1" className="mb-4 text-3xl font-bold sm:text-4xl" text="Sobre mí" />
        <p className="subtitulo-glow text-lg leading-relaxed text-texto-suave">
          Soy estudiante de Ingeniería de Sistemas en la Universidad Autónoma del Caribe. Me interesa
          crear soluciones tecnológicas útiles y seguir creciendo como profesional.
        </p>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 text-left md:grid-cols-2">
        <article data-reveal className="rounded-2xl border border-borde bg-superficie px-6 py-8 shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-acento/50">
          <p className="subtitulo-glow mb-3 text-xs font-bold uppercase tracking-[0.25em] text-acento">Lo que me interesa</p>
          <AnimatedHeading className="mb-5 text-2xl font-bold" text="Crear y aprender" />
          <ul className="space-y-3 text-texto-suave">
            {interests.map((interest) => (
              <li key={interest} className="flex gap-3">
                <span className="text-acento" aria-hidden="true">›</span>
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </article>

        <article data-reveal style={{ '--reveal-delay': '100ms' } as CSSProperties} className="rounded-2xl border border-borde bg-superficie px-6 py-8 shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-acento/50">
          <p className="subtitulo-glow mb-3 text-xs font-bold uppercase tracking-[0.25em] text-acento">Mis objetivos</p>
          <AnimatedHeading className="mb-5 text-2xl font-bold" text="Crecer y aportar" />
          <p className="subtitulo-glow leading-relaxed text-texto-suave">
            Mi objetivo es ejercer mi carrera y llevar mis capacidades al siguiente nivel. También
            me gustaría participar en proyectos de investigación que desarrollen soluciones para
            problemáticas reales.
          </p>
        </article>

        <article className="rounded-2xl border border-borde bg-superficie px-6 py-8 shadow-xl shadow-black/20 md:col-span-2">
          <div className="grid gap-8 md:grid-cols-[2fr_1fr] md:items-center">
            <div>
              <p className="subtitulo-glow mb-3 text-xs font-bold uppercase tracking-[0.25em] text-acento">Cómo trabajo</p>
              <AnimatedHeading className="mb-5 text-2xl font-bold" text="Fortalezas" />
              <ul className="flex flex-wrap justify-center gap-3 md:justify-start">
                {strengths.map((strength) => (
                  <li
                    key={strength}
                    className="rounded-lg border border-borde bg-superficie-alta px-4 py-3 text-sm font-medium text-texto"
                  >
                    {strength}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-borde pt-6 text-center md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <p className="subtitulo-glow mb-3 text-xs font-bold uppercase tracking-[0.25em] text-acento">Idiomas</p>
              <AnimatedHeading className="mb-2 text-xl font-bold" text="Inglés básico" />
              <p className="subtitulo-glow text-sm leading-relaxed text-texto-suave">
                Reconozco vocabulario y oraciones sencillas, y continúo mejorando mi comprensión.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}