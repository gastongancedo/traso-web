import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

const ORANGE = "#F4682B"
const PURPLE = "#3F009F"

export function Contact() {
  return (
    <section
      id="contacto"
      className="relative px-6 pb-32 pt-0"
      style={{ background: '#F7F6F2' }}
    >
      {/* ── Wave connector desde la sección anterior ── */}
      <div className="pointer-events-none w-full overflow-hidden leading-none" style={{ marginBottom: '-2px' }}>
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full"
          style={{ height: '80px' }}
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,0 L0,0 Z"
            fill="#0D0A1A"
          />
        </svg>
      </div>

      {/* ── Card con gradiente crema→violeta ── */}
      <div className="mx-auto max-w-5xl">

        {/* Sombra de profundidad detrás del card */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            width: 'min(900px, 90vw)',
            height: '80%',
            top: '120px',
            borderRadius: '2rem',
            background: `radial-gradient(ellipse at center, ${PURPLE}22 0%, transparent 70%)`,
            filter: 'blur(40px)',
            zIndex: 0,
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl p-14 md:p-24 text-center"
          style={{
            background: `linear-gradient(135deg, #FAF8F4 0%, #EDE5F8 45%, #D4C1F0 100%)`,
            boxShadow: `0 8px 0px 0px ${PURPLE}20, 0 32px 80px rgba(63,0,159,0.18), 0 2px 4px rgba(0,0,0,0.06)`,
            border: `1px solid rgba(63,0,159,0.12)`,
          }}
        >
          {/* Glow violeta centrado en top */}
          <div
            className="pointer-events-none absolute left-1/2 -top-20 -translate-x-1/2"
            style={{
              width: '600px',
              height: '300px',
              background: `radial-gradient(ellipse, ${PURPLE}20 0%, transparent 70%)`,
              filter: 'blur(50px)',
            }}
          />
          {/* Glow naranja esquina inferior */}
          <div
            className="pointer-events-none absolute -bottom-10 right-0"
            style={{
              width: '350px',
              height: '350px',
              background: `radial-gradient(ellipse, ${ORANGE}18 0%, transparent 65%)`,
              filter: 'blur(50px)',
            }}
          />

          {/* Decorative grid dots */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `radial-gradient(circle, ${PURPLE} 1px, transparent 1px)`,
              backgroundSize: '32px 32px',
            }}
          />

          <div className="relative">

            {/* Kicker */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-5 text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: PURPLE }}
            >
              Contacto
            </motion.p>

            {/* Título — cada palabra entra con stagger */}
            <div className="mb-6 overflow-hidden">
              {["¿Listo para darle", "forma a tu marca?"].map((line, li) => (
                <motion.h2
                  key={li}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: 0.15 + li * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="block font-black leading-tight"
                  style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)', color: '#111' }}
                >
                  {line}
                </motion.h2>
              ))}
            </div>

            {/* Subtítulo */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mx-auto mb-10 max-w-md text-base leading-relaxed"
              style={{ color: 'rgba(17,17,17,0.5)' }}
            >
              Contanos de tu proyecto. En menos de 24hs te respondemos con ideas y próximos pasos.
            </motion.p>

            {/* Botones */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.52 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="mailto:tatugancedo@gmail.com"
                className="group flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold transition-all hover:opacity-90 hover:scale-105"
                style={{ background: PURPLE, color: '#fff', boxShadow: `0 4px 24px ${PURPLE}45` }}
              >
                Escribinos ahora
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="https://wa.me/5491150514433"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border px-8 py-4 text-sm font-semibold transition-all hover:scale-105"
                style={{ borderColor: 'rgba(17,17,17,0.18)', color: 'rgba(17,17,17,0.65)' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#111'; e.currentTarget.style.borderColor = 'rgba(17,17,17,0.4)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(17,17,17,0.65)'; e.currentTarget.style.borderColor = 'rgba(17,17,17,0.18)' }}
              >
                WhatsApp →
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
