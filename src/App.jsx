import { useEffect, useState } from 'react'

export default function App() {
  const brand = 'Legado Patrimonial MX'

  const heroImages = [
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600',
    'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=1600',
  ]

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [heroImages.length])

  const services = [
    {
      title: 'Herencias y sucesiones',
      desc: 'Acompañamiento legal para resolver herencias, adjudicación de bienes, testamentos y conflictos familiares sobre inmuebles.',
    },
    {
      title: 'Regularización de propiedades',
      desc: 'Apoyo para poner en regla escrituras, posesión, contratos, copropiedad y documentación inmobiliaria.',
    },
    {
      title: 'Conflictos de propiedad',
      desc: 'Defensa en disputas por casas, terrenos, invasiones, desalojos, usufructo y derechos reales.',
    },
    {
      title: 'Compraventa segura',
      desc: 'Revisión legal de operaciones inmobiliarias para reducir riesgos, fraudes y problemas posteriores.',
    },
  ]

  const steps = [
    'Analizamos tu caso y tu documentación',
    'Definimos la mejor estrategia legal',
    'Te acompañamos en negociación o juicio',
    'Protegemos tu patrimonio y tu tranquilidad',
  ]

  const reasons = [
    'Enfoque claro y humano para casos familiares complejos',
    'Experiencia en patrimonio, vivienda y propiedad en México',
    'Comunicación directa, profesional y sin vueltas',
    'Estrategia legal orientada a resultados y seguridad jurídica',
  ]

  return (
    <div className="min-h-screen bg-stone-950 text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          {heroImages.map((img, i) => (
            <img
              key={img}
              src={img}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                i === current ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-black/65" />
        </div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.25),transparent_30%)]" />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-amber-400">
              Despacho Jurídico
            </div>
            <div className="mt-2 text-2xl font-semibold">{brand}</div>
          </div>

          <nav className="hidden gap-8 text-sm text-stone-300 md:flex">
            <a href="#servicios" className="hover:text-white">
              Servicios
            </a>
            <a href="#proceso" className="hover:text-white">
              Proceso
            </a>
            <a href="#porque" className="hover:text-white">
              Por qué elegirnos
            </a>
            <a href="#contacto" className="hover:text-white">
              Contacto
            </a>
          </nav>
        </header>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:pt-16">
          <div className="flex flex-col justify-center">
            <div className="inline-flex w-fit items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm text-amber-200 backdrop-blur">
              Protegemos tu casa, tu patrimonio y tus derechos
            </div>

            <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
              Soluciones legales para{' '}
              <span className="text-amber-400">
                herencias, propiedades y conflictos inmobiliarios
              </span>{' '}
              en México
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-200">
              Si tienes problemas legales relacionados con una casa, terreno o patrimonio familiar,
              te ayudamos a resolverlos con una estrategia clara, seria y profesional.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contacto"
                className="rounded-2xl bg-amber-400 px-6 py-4 text-center font-semibold text-stone-950"
              >
                Solicitar valoración
              </a>
              <a
                href="#servicios"
                className="rounded-2xl border border-white/20 px-6 py-4 text-center"
              >
                Ver servicios
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                <div className="text-3xl font-semibold text-amber-400">+10</div>
                <div className="mt-2 text-sm text-stone-300">
                  Años orientando asuntos patrimoniales
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                <div className="text-3xl font-semibold text-amber-400">100%</div>
                <div className="mt-2 text-sm text-stone-300">Atención personalizada</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                <div className="text-3xl font-semibold text-amber-400">MX</div>
                <div className="mt-2 text-sm text-stone-300">Especialistas en México</div>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-xl rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
              <div className="text-xs uppercase text-amber-400">Caso típico</div>
              <div className="mt-2 text-xl font-semibold">Herencia de casa en conflicto familiar</div>

              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-white/10 p-4">Diagnóstico legal claro</div>
                <div className="rounded-xl border border-white/10 p-4">Estrategia jurídica definida</div>
                <div className="rounded-xl border border-white/10 p-4">Defensa de tu propiedad</div>
              </div>

              <div className="mt-6 text-sm text-stone-300">
                Este tipo de estructura transmite confianza inmediata y posiciona el despacho como
                experto en patrimonio.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="max-w-2xl">
          <div className="text-sm uppercase tracking-[0.35em] text-amber-400">Servicios</div>
          <h2 className="mt-4 text-4xl font-semibold">Áreas jurídicas clave</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div key={service.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm text-stone-300">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="proceso" className="border-y border-white/10 bg-white/5 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-4xl font-semibold">Cómo trabajamos</h2>

          <div className="mt-10 grid gap-4">
            {steps.map((step, i) => (
              <div key={step} className="flex gap-4 rounded-xl border border-white/10 p-4">
                <div className="rounded-lg bg-amber-400 px-3 py-2 text-black">{i + 1}</div>
                <div>{step}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="porque" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-4xl font-semibold">Por qué elegirnos</h2>

        <div className="mt-10 grid gap-4">
          {reasons.map((reason) => (
            <div key={reason} className="rounded-xl border border-white/10 p-4">
              {reason}
            </div>
          ))}
        </div>
      </section>

      <section id="contacto" className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-3xl border border-amber-400/20 bg-amber-400/10 p-10 text-center">
          <h2 className="text-3xl font-semibold">
            ¿Necesitas ayuda con una propiedad o herencia?
          </h2>
          <p className="mt-4 text-stone-300">Agenda una valoración y revisamos tu caso contigo.</p>
          <button className="mt-6 rounded-2xl bg-amber-400 px-6 py-4 font-semibold text-black">
            Contactar ahora
          </button>
        </div>
      </section>
    </div>
  )
}
