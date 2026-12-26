import profileImage from '../../assets/image.jpg'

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
                <img src={profileImage} alt="Duvan junto a su madre" className="animar mx-auto h-48 w-48 rounded-full border-4 border-acento object-cover shadow-lg shadow-black/30 sm:h-56 sm:w-56 md:mx-auto md:h-64 md:w-64" />
                <div className="mx-auto max-w-3xl md:mx-0">
                    <p className="animar mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-acento">Portafolio personal</p>
                    <h1 className="mb-4 text-4xl font-bold sm:text-5xl animar">Bienvenido a mi portafolio</h1>
                    <p className="animar-tarde mb-8 text-lg text-texto-suave">mi nombre es Duban Javier Hernandez Villarreal Soy un desarrollador full-stack apasionado por crear soluciones innovadoras.</p>
                    <a href="#projects" className="animar-tarde inline-block rounded-lg bg-acento px-5 py-3 font-bold text-negro-suave transition-all duration-300 hover:-translate-y-1 hover:bg-acento/80">
                        Ver proyectos
                    </a>
                </div>
            </div>
            <div data-reveal className="mx-auto mt-12 max-w-7xl rounded-2xl border border-borde bg-superficie px-6 py-12 text-center shadow-xl shadow-black/20 transition-shadow duration-300 hover:border-acento/50 hover:shadow-2xl hover:shadow-acento/5 sm:px-10">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-acento">Conóceme</p>
                <h2 className="mb-4 text-3xl font-bold text-texto">Sobre mí</h2>
                <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-texto-suave">Soy un desarrollador con experiencia en tecnologías web y móviles, siempre buscando aprender y mejorar mis habilidades.</p>
                <a href="/about" className="inline-block rounded-lg bg-acento px-5 py-3 font-bold text-negro-suave transition-all duration-300 hover:-translate-y-1 hover:bg-acento/80">
                    Todo sobre mí
                </a>
            </div>
            <div data-reveal id="skills" className="mx-auto mt-12 max-w-7xl rounded-2xl border border-borde bg-superficie px-6 py-12 text-center shadow-2xl shadow-black/20 sm:px-10">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-acento">Stack tecnológico</p>
                <h2 className="mb-4 text-3xl font-bold text-texto">Habilidades</h2>
                <p className="mb-8 text-lg text-texto-suave">Tecnologías, metodologías y herramientas que utilizo o estudio.</p>
                <h3 className="mb-4 text-center text-lg font-semibold text-texto">Tecnologías</h3>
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
                <h3 className="mx-auto mb-4 text-center text-lg font-semibold text-texto">Metodologías y herramientas</h3>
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
                <p className="mx-auto mt-4 max-w-4xl text-left text-sm text-texto-suave">
                    RUP, Scrum y modelado de datos forman parte de mi formación universitaria.
                </p>
            </div>
        </section>
    )
}
