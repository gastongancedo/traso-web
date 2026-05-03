import { motion } from 'motion/react'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: 'Traso entendió nuestra marca desde el primer día. El logo, el sitio y toda la identidad quedaron exactamente como necesitábamos. Muy profesional.',
    name: 'Cristian J.',
    role: 'Fundador · CJ Instalaciones',
    initial: 'C',
    accent: '#F4682B',
  },
  {
    quote: 'Trabajamos años juntos y siempre supieron combinar creatividad con resultados reales. Las campañas en Meta superaron constantemente las proyecciones.',
    name: 'La Línea de Puntos',
    role: 'Marca de colchones · 2021–2024',
    initial: 'L',
    accent: '#3F009F',
  },
  {
    quote: 'La pauta que armaron nos generó consultas desde el primer día. Se nota que saben lo que hacen y entienden el negocio, no solo el diseño.',
    name: 'Roma Pisos',
    role: 'Empresa de pisos · 2026',
    initial: 'R',
    accent: '#F4682B',
  },
]

export function Testimonials() {
  return (
    <section id="resultados" className="px-6 py-32" style={{ background: '#fff' }}>
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(17,17,17,0.35)' }}>
              Testimonios
            </p>
            <h2 className="text-4xl font-black md:text-5xl leading-tight" style={{ color: '#111' }}>
              Lo que dicen<br />nuestros clientes.
            </h2>
          </div>

          {/* Badge */}
          <div
            className="inline-flex flex-col items-center rounded-2xl px-8 py-5 text-center"
            style={{ background: '#F7F6F2', border: '1px solid rgba(0,0,0,0.07)' }}
          >
            <span className="text-4xl font-black" style={{ color: '#F4682B' }}>15+</span>
            <span className="text-xs mt-1" style={{ color: 'rgba(17,17,17,0.4)' }}>marcas que confían en Traso</span>
          </div>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex flex-col justify-between rounded-2xl p-7"
              style={{ background: '#F7F6F2', border: '1px solid rgba(0,0,0,0.07)' }}
            >
              <div>
                <div className="mb-5 flex gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={14} fill={t.accent} style={{ color: t.accent }} />
                  ))}
                </div>
                <p className="text-base leading-relaxed" style={{ color: 'rgba(17,17,17,0.65)' }}>
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ background: t.accent }}
                >
                  {t.initial}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: '#111' }}>{t.name}</p>
                  <p className="text-xs" style={{ color: 'rgba(17,17,17,0.4)' }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
