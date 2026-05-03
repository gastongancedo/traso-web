import { motion } from "motion/react"

const ORANGE = "#F4682B"

const points = [
  "Análisis de unit economics para asegurar tu rentabilidad.",
  "Embudos de venta personalizados (no usamos plantillas).",
  "Creativos testeados para vencer la fatiga publicitaria.",
  "Comunicación constante y dashboards en tiempo real.",
]

export function Method() {
  return (
    <section className="px-6 py-32 relative overflow-hidden" style={{ background: "#111111" }}>

      {/* Glow naranja fondo */}
      <div
        className="pointer-events-none absolute -top-40 -right-40"
        style={{
          width: "600px",
          height: "600px",
          background: `radial-gradient(ellipse, ${ORANGE}18 0%, transparent 65%)`,
          filter: "blur(60px)",
        }}
      />
      {/* Glow violeta fondo */}
      <div
        className="pointer-events-none absolute -bottom-40 -left-20"
        style={{
          width: "500px",
          height: "500px",
          background: "radial-gradient(ellipse, rgba(63,0,159,0.2) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">

        {/* Kicker */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-bold uppercase tracking-[0.2em] mb-6"
          style={{ color: ORANGE }}
        >
          El método Traso
        </motion.p>

        {/* Título + subtítulo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mb-16"
        >
          <h2
            className="font-black leading-[0.92] tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", color: "#fff" }}
          >
            No compramos tráfico.
          </h2>
          <p
            className="mt-4 font-light italic"
            style={{ fontSize: "clamp(1.3rem, 3vw, 2rem)", color: "rgba(255,255,255,0.45)" }}
          >
            Diseñamos sistemas de adquisición rentables.
          </p>
        </motion.div>

        {/* Grid dos columnas */}
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-24">

          {/* Columna izquierda — texto */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p
              className="text-lg leading-relaxed"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              En Traso, la pauta es solo la punta del iceberg. Integramos análisis de datos, psicología del consumidor y diseño de conversión para que cada clic cuente.
            </p>

            {/* Línea decorativa */}
            <div
              className="mt-10 h-px w-16"
              style={{ background: `linear-gradient(to right, ${ORANGE}, transparent)` }}
            />
          </motion.div>

          {/* Columna derecha — puntos clave */}
          <motion.ul
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-6 list-none p-0 m-0"
          >
            {points.map((point, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                className="flex items-start gap-4 group"
              >
                {/* Flecha */}
                <span
                  className="mt-0.5 shrink-0 font-bold text-base transition-transform duration-200 group-hover:translate-x-1"
                  style={{ color: ORANGE }}
                >
                  →
                </span>
                <p
                  className="text-base leading-relaxed transition-colors duration-200"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.9)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
                >
                  {point}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
