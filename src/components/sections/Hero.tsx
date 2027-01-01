import profileImage from '../../assets/image.jpg'
import { AnimatedHeading } from '../common/AnimatedHeading.tsx'

const technologies = [
    'Java',
    'Python',
    'SQL',
    'PostgreSQL',
    'TypeScript',
    'Node.js',
    'HTML',
    'CSS',
    'Frameworks web',
    'Desarrollo de aplicaciones móviles',
]

const methodologiesAndTools = ['RUP', 'Scrum', 'Modelado de datos', 'Git', 'GitHub']

export function Hero() { 
    return (
        <section id="hero" className="bg-negro-suave px-4 py-20 text-texto sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 rounded-2xl border border-borde bg-superficie px-6 py-12 text-center shadow-2xl shadow-black/20 sm:px-10 sm:py-16 md:grid-cols-[minmax(220px,0.8fr)_1.2fr] md:gap-14 md:text-left">
                <img src={profileImage} alt="Duvan Hernández Villarreal" className="animar mx-auto h-48 w-48 rounded-full border-4 border-acento object-cover shadow-lg shadow-black/30 sm:h-56 sm:w-56 md:mx-auto md:h-64 md:w-64" />
                <div className="mx-auto max-w-3xl md:mx-0">
                    <p className="subtitulo-glow mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-acento">Portafolio personal</p>
                    <AnimatedHeading as="h1" className="mb-4 text-4xl font-bold sm:text-5xl" text="Duvan Hernández Villarreal" />
                    <p className="subtitulo-glow mb-8 text-lg text-texto-suave">Desarrollador Full-Stack Junior en busca de oportunidades para crear soluciones web y móviles.</p>
                    <div className="animar-tarde flex flex-wrap justify-center gap-3 md:justify-start">
                        <a href="#contact" className="inline-block rounded-lg bg-acento px-5 py-3 font-bold text-negro-suave transition-all duration-300 hover:-translate-y-1 hover:bg-acento/80">
                            Contáctame
                        </a>
                        <a
                            href="/hoja-de-vida-duvan-hernandez-villarreal.pdf"
                            download
                            className="inline-block rounded-lg border border-acento px-5 py-3 font-bold text-acento transition-all duration-300 hover:-translate-y-1 hover:bg-acento/10"
                        >
                            Descargar hoja de vida
                        </a>
                    </div>
                </div>
            </div>
            <div data-reveal className="mx-auto mt-12 max-w-7xl rounded-2xl border border-borde bg-superficie px-6 py-12 text-center shadow-xl shadow-black/20 transition-shadow duration-300 hover:border-acento/50 hover:shadow-2xl hover:shadow-acento/5 sm:px-10">
                <p className="subtitulo-glow mb-3 text-xs font-bold uppercase tracking-[0.3em] text-acento">Conóceme</p>
                <AnimatedHeading className="mb-4 text-3xl font-bold text-texto" text="Sobre mí" />
                <p className="subtitulo-glow mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-texto-suave">Soy un desarrollador con experiencia en tecnologías web y móviles, siempre buscando aprender y mejorar mis habilidades.</p>
                <a href="/about" className="inline-block rounded-lg bg-acento px-5 py-3 font-bold text-negro-suave transition-all duration-300 hover:-translate-y-1 hover:bg-acento/80">
                    Todo sobre mí
                </a>
            </div>
            <div data-reveal id="skills" className="mx-auto mt-12 max-w-7xl rounded-2xl border border-borde bg-superficie px-6 py-12 text-center shadow-2xl shadow-black/20 sm:px-10">
                <p className="subtitulo-glow mb-3 text-xs font-bold uppercase tracking-[0.3em] text-acento">Stack tecnológico</p>
                <AnimatedHeading className="mb-4 text-3xl font-bold text-texto" text="Habilidades" />
                <p className="subtitulo-glow mb-8 text-lg text-texto-suave">Tecnologías, metodologías y herramientas que utilizo o estudio.</p>
                <AnimatedHeading as="h3" className="mb-4 text-center text-lg font-semibold text-texto" text="Tecnologías" />
                <ul className="mx-auto mb-8 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {technologies.map((skill) => (
                        <li
                            key={skill}
                            className="flex min-h-20 items-center justify-center rounded-lg border border-borde bg-superficie-alta p-4 text-sm font-medium text-texto shadow-md shadow-black/10 transition duration-200 hover:-translate-y-1 hover:border-acento hover:text-acento"
                        >
                            {skill}
                        </li>
                    ))}
                </ul>
                <AnimatedHeading as="h3" className="mx-auto mb-4 text-center text-lg font-semibold text-texto" text="Metodologías y herramientas" />
                <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {methodologiesAndTools.map((skill) => (
                        <li
                            key={skill}
                            className="flex min-h-20 items-center justify-center rounded-lg border border-borde bg-superficie-alta p-4 text-sm font-medium text-texto shadow-md shadow-black/10 transition duration-200 hover:-translate-y-1 hover:border-acento hover:text-acento"
                        >
                            {skill}
                        </li>
                    ))}
                </ul>
                <p className="subtitulo-glow mx-auto mt-4 max-w-4xl text-left text-sm text-texto-suave">
                    RUP, Scrum y modelado de datos forman parte de mi formación universitaria.
                </p>
            </div>
        </section>
    )
}
