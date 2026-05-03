import { motion } from 'motion/react'
import { Video, Megaphone, Mail, Globe, Palette, MessageCircle } from 'lucide-react'

const services = [
  {
    icon: Video,
    title: 'Producción de Contenido',
    desc: 'Reels, stories, fotos de producto y piezas audiovisuales pensadas para cada plataforma. Contenido que para el scroll y comunica tu marca con claridad.',
    tag: 'Marketing Digital',
    accent: '#F4682B',
  },
  {
    icon: Megaphone,
    title: 'Pauta Digital',
    desc: 'Campañas en Meta Ads que convierten. Segmentación de audiencias, embudos fríos y calientes, análisis de métricas y optimización constante.',
    tag: 'Marketing Digital',
    accent: '#3F009F',
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    desc: 'Flujos automáticos y newsletters que nutren tu base de contactos, recuperan carritos y convierten leads en clientes sin depender de algoritmos.',
    tag: 'Marketing Digital',
    accent: '#F4682B',
  },
  {
    icon: MessageCircle,
    title: 'Community Manager',
    desc: 'Gestión diaria de tus redes sociales: publicaciones, respuestas, interacciones y crecimiento orgánico. Tu comunidad activa, sin que tengas que preocuparte.',
    tag: 'Marketing Digital',
    accent: '#3F009F',
  },
  {
    icon: Globe,
    title: 'Diseño Web',
    desc: 'Sitios rápidos, responsivos y diseñados para convertir. Desde una landing hasta un sitio institucional completo con formularios y ecommerce.',
    tag: 'Web',
    accent: '#F4682B',
  },
  {
    icon: Palette,
    title: 'Branding',
    desc: 'Identidad visual desde cero. Logo, paleta, tipografía, tono de marca y el manual que hace que tu negocio se vea profesional en cada punto de contacto.',
    tag: 'Identidad',
    accent: '#3F009F',
  },
]

export function Services() {
  return (
    <section id="servicios" className="px-6 py-32 relative overflow-hidden" style={{ background: '#08051A' }}>

      {/* Glow violeta sutil de fondo */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2"
        style={{ width: '800px', height: '500px', background: 'radial-gradient(ellipse, rgba(63,0,159,0.35) 0%, transparent 65%)', filter: 'blur(80px)' }}
      />
      {/* Glow naranja esquina */}
      <div className="pointer-events-none absolute bottom-0 right-0"
        style={{ width: '400px', height: '400px', background: 'radial-gradient(ellipse, rgba(244,104,43,0.12) 0%, transparent 65%)', filter: 'blur(60px)' }}
      />

      <div className="relative mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.3)' }}>
              Servicios
            </p>
            <h2 className="text-4xl font-black md:text-5xl leading-tight" style={{ color: '#fff' }}>
              Todo lo que necesita<br />tu marca para crecer.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed md:text-right" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Trabajamos como una extensión de tu equipo, con foco en resultados y no solo en entregables.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="group relative overflow-hidden rounded-2xl p-8 transition-all duration-300 hover:scale-[1.01]"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{ background: `radial-gradient(ellipse at top left, ${s.accent}18 0%, transparent 60%)` }}
                />

                <div className="relative">
                  <div
                    className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ background: `${s.accent}18`, border: `1px solid ${s.accent}35` }}
                  >
                    <Icon size={22} style={{ color: s.accent }} />
                  </div>

                  <span
                    className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-semibold"
                    style={{ background: `${s.accent}18`, color: s.accent }}
                  >
                    {s.tag}
                  </span>

                  <h3 className="mb-3 text-xl font-bold" style={{ color: '#fff' }}>{s.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>{s.desc}</p>

                  <div
                    className="mt-8 flex h-8 w-8 items-center justify-center rounded-full opacity-20 group-hover:opacity-100 transition-opacity"
                    style={{ border: `1px solid ${s.accent}` }}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 12L12 2M12 2H5M12 2V9" stroke={s.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
