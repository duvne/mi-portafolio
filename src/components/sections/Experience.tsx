import { AnimatedHeading } from '../common/AnimatedHeading.tsx'

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-negro-suave px-4 py-16 text-texto sm:px-6 lg:px-8"
    >
      <div data-reveal className="mx-auto max-w-4xl rounded-2xl border border-borde bg-superficie px-6 py-10 text-center shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-acento/50 sm:px-10">
        <p className="subtitulo-glow mb-3 text-xs font-bold uppercase tracking-[0.3em] text-acento">
          Trayectoria
        </p>
        <AnimatedHeading className="mb-5 text-3xl font-bold" text="Experiencia" />
        <p className="subtitulo-glow text-lg leading-relaxed text-texto-suave">
          Estudiante de Ingeniería de Sistemas, con gran interés en aplicar y fortalecer los
          conocimientos adquiridos durante mi formación académica. Me caracterizo por mi
          responsabilidad, compromiso, disposición para aprender y capacidad de adaptación.
          Busco una oportunidad laboral que me permita adquirir experiencia profesional,
          desarrollar nuevas habilidades y contribuir al cumplimiento de los objetivos de la
          organización, aportando una actitud proactiva y muchas ganas de crecer personal y
          profesionalmente.
        </p>
      </div>
    </section>
  )
}