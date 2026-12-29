import { AnimatedHeading } from '../common/AnimatedHeading.tsx'

const contactMethods = [
  {
    label: 'Correo',
    value: 'duvanjavier159@gmail.com',
    href: 'mailto:duvanjavier159@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
  {
    label: 'Teléfono',
    value: '3024345556',
    href: 'tel:3024345556',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 4h3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L15 14l5 2v3a2 2 0 0 1-2.2 2A18 18 0 0 1 3 6.2 2 2 0 0 1 5 4Z"
        />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'Ver perfil',
    href: 'https://www.linkedin.com/in/duban-hernández-villarreal-a3b1ba40a',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.42h2.67ZM7 8.25a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.34 18h-2.67v-4.18c0-1-.02-2.29-1.4-2.29-1.4 0-1.62 1.09-1.62 2.22V18H9.98V9.42h2.56v1.17h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.2 1.78 3.2 4.1Z" />
      </svg>
    ),
  },
]

export function Contact() {
  return (
    <section id="contact" className="bg-negro-suave px-4 py-16 text-texto sm:px-6 lg:px-8">
      <div data-reveal className="mx-auto max-w-4xl rounded-2xl border border-borde bg-superficie px-6 py-10 text-center shadow-xl shadow-black/20 sm:px-10">
        <p className="subtitulo-glow mb-3 text-xs font-bold uppercase tracking-[0.3em] text-acento">Hablemos</p>
        <AnimatedHeading className="mb-4 text-3xl font-bold" text="Contacto" />
        <p className="subtitulo-glow mb-8 text-texto-suave">
          Puedes comunicarte conmigo por correo electrónico o teléfono.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          {contactMethods.map(({ label, value, href, icon }) => (
            <a
              key={label}
              href={href}
              target={label === 'LinkedIn' ? '_blank' : undefined}
              rel={label === 'LinkedIn' ? 'noreferrer' : undefined}
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-borde bg-superficie-alta px-5 py-4 text-texto transition-colors hover:border-acento hover:text-acento"
            >
              <span className="h-5 w-5 text-acento">{icon}</span>
              <span className="text-left">
                <span className="block text-xs text-texto-suave">{label}</span>
                <span className="font-medium">{value}</span>
              </span>
            </a>
          ))}
        </div>
        <a
          href="/hoja-de-vida-duvan-hernandez-villarreal.pdf"
          download
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-acento px-5 py-3 font-bold text-negro-suave transition-all duration-300 hover:-translate-y-1 hover:bg-acento/80"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v3h16v-3" />
          </svg>
          Descargar hoja de vida
        </a>
      </div>
    </section>
  )
}