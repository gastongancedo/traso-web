import { motion } from "motion/react"
import { PlusIcon, BarChart2, Puzzle, Zap, Link2Off } from "lucide-react"

const ORANGE = "#F4682B"
const PURPLE = "#3F009F"

const cards = [
  {
    icon: BarChart2,
    title: "Métricas que no dicen nada.",
    body: "Reportes llenos de números que no se traducen en decisiones. Clicks, impresiones y CTR sin contexto no son resultados.",
    accent: ORANGE,
  },
  {
    icon: Puzzle,
    title: "Contenido que no convierte.",
    body: "Posts, reels y stories que generan likes pero no ventas. Sin estrategia detrás, el contenido es solo ruido.",
    accent: PURPLE,
  },
  {
    icon: Zap,
    title: '"Botón de promocionar" glorificado.',
    body: "Boost de publicaciones sin segmentación real, sin embudo, sin optimización. Dinero que desaparece sin dejar huella.",
    accent: ORANGE,
  },
  {
    icon: Link2Off,
    title: "Falta de claridad en el proceso.",
    body: "No sabés qué se está haciendo, por qué se hace, ni qué resultado esperar. La agencia no rinde cuentas.",
    accent: PURPLE,
  },
]

const PLUS_SIZE = 6 // w-6 h-6
const PLUS_OFFSET = "-12.5px"
const PLUS_SIDE = "-11.5px"

export function Problems() {
  return (
    <section
      className="px-6 pt-28 pb-36 relative overflow-hidden"
      style={{ background: "#F7F6F2" }}
    >
      <div className="relative mx-auto max-w-5xl">

        {/* ── Blueprint frame ── */}
        <div className="relative border-t border-b border-black/10">

          {/* Corner plus marks on the outer frame */}
          {[
            { top: PLUS_OFFSET, left: PLUS_SIDE },
            { top: PLUS_OFFSET, right: PLUS_SIDE },
            { bottom: PLUS_OFFSET, left: PLUS_SIDE },
            { bottom: PLUS_OFFSET, right: PLUS_SIDE },
          ].map((pos, i) => (
            <PlusIcon
              key={i}
              className="absolute z-10 text-black/25"
              style={{ width: 24, height: 24, ...pos }}
              strokeWidth={1}
            />
          ))}

          {/* Side rails */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-px border-l border-black/10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-px border-r border-black/10" />

          {/* Vertical dashed center line */}
          <div className="pointer-events-none absolute top-0 left-1/2 h-full border-l border-dashed border-black/08 -z-10" />

          <div className="px-8 py-16 md:py-20">

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mb-14 text-center space-y-3 max-w-2xl mx-auto"
            >
              <h2
                className="font-black leading-[1.05] tracking-tight"
                style={{ fontSize: "clamp(1.8rem, 4.5vw, 3rem)", color: "#111" }}
              >
                Invertís en pauta, pero no ves el crecimiento.
              </h2>
              <p
                className="font-light italic"
                style={{ fontSize: "clamp(0.95rem, 2vw, 1.2rem)", color: ORANGE }}
              >
                El problema no es la plataforma, es la falta de un trazo estratégico.
              </p>
            </motion.div>

            {/* 2 × 2 grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-black/08">
              {cards.map((card, i) => {
                const Icon = card.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                    className="relative group bg-[#F7F6F2] p-8 flex flex-col gap-5"
                  >
                    {/* Corner plus marks on each card */}
                    {[
                      { top: "-10px", left: "-10px" },
                      { top: "-10px", right: "-10px" },
                      { bottom: "-10px", left: "-10px" },
                      { bottom: "-10px", right: "-10px" },
                    ].map((pos, j) => (
                      <PlusIcon
                        key={j}
                        className="absolute z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ width: 16, height: 16, color: card.accent, ...pos }}
                        strokeWidth={1.5}
                      />
                    ))}

                    {/* Hover accent line top */}
                    <div
                      className="absolute top-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
                      style={{ background: card.accent }}
                    />

                    {/* Icon */}
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg flex-shrink-0"
                      style={{ background: `${card.accent}10`, border: `1px solid ${card.accent}20` }}
                    >
                      <Icon size={18} style={{ color: card.accent }} strokeWidth={1.5} />
                    </div>

                    {/* Title */}
                    <h3
                      className="font-semibold leading-snug"
                      style={{ fontSize: "clamp(0.95rem, 2vw, 1.05rem)", color: "#111" }}
                    >
                      {card.title}
                    </h3>

                    {/* Body */}
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "rgba(17,17,17,0.5)" }}
                    >
                      {card.body}
                    </p>
                  </motion.div>
                )
              })}
            </div>

          </div>
        </div>
      </div>

      {/* ── Diagonal cut → Services oscuro ── */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="block w-full" style={{ height: '60px' }}>
          <polygon points="0,60 1440,0 1440,60" fill="#08051A" />
        </svg>
      </div>
    </section>
  )
}
