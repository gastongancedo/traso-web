import { motion } from "motion/react"
import { TeamSelector } from "./ui/team-selector"

export function Team() {
  return (
    <section id="nosotros" className="px-6 py-32" style={{ background: "#EFEBE2" }}>
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-widest"
              style={{ color: "rgba(17,17,17,0.35)" }}
            >
              El equipo
            </p>
            <h2
              className="text-4xl font-black md:text-5xl leading-tight"
              style={{ color: "#111" }}
            >
              Las personas detrás<br />de cada proyecto.
            </h2>
          </div>
          <p
            className="max-w-xs text-sm leading-relaxed md:text-right"
            style={{ color: "rgba(17,17,17,0.45)" }}
          >
            Un equipo chico con foco total. Cada proyecto lo trabajamos con la misma dedicación, sin importar el tamaño.
          </p>
        </motion.div>

        {/* Team selector */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col lg:flex-row gap-16 items-center"
        >
          {/* Selector interactivo */}
          <div className="w-full lg:w-1/2 flex items-center justify-center">
            <TeamSelector />
          </div>

          {/* Texto complementario */}
          <div className="w-full lg:w-1/2 flex flex-col gap-8">
            {[
              {
                title: "Trabajamos en conjunto",
                body: "No somos una agencia con decenas de empleados. Somos tres personas que se involucran en cada detalle de cada proyecto.",
              },
              {
                title: "Diseño con propósito",
                body: "Cada decisión tiene una razón. No diseñamos para que se vea bien en el portfolio, sino para que funcione para el cliente.",
              },
              {
                title: "Resultados reales",
                body: "Medimos el éxito en métricas concretas: más consultas, más ventas, más engagement. No en premios de diseño.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex gap-4"
              >
                <div
                  className="mt-1 w-2 h-2 rounded-full shrink-0"
                  style={{ background: "#F4682B", boxShadow: "0 0 8px #F4682B80" }}
                />
                <div>
                  <h4 className="font-bold mb-1" style={{ color: "#111" }}>{item.title}</h4>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(17,17,17,0.5)" }}>{item.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
