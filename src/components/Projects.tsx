import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { FeatureCarousel } from "./ui/feature-carousel";

export function Projects() {
  return (
    <section id="proyectos" className="py-24" style={{ background: "#F7F6F2" }}>
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-widest"
              style={{ color: "rgba(17,17,17,0.35)" }}
            >
              Proyectos
            </p>
            <h2
              className="text-4xl font-black md:text-5xl leading-tight"
              style={{ color: "#111" }}
            >
              Trabajo que<br />habla por sí solo.
            </h2>
          </div>
          <a
            href="#contacto"
            className="hidden md:inline-flex items-center gap-2 text-sm font-medium transition-colors"
            style={{ color: "rgba(17,17,17,0.4)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#111")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(17,17,17,0.4)")}
          >
            Trabajar juntos <ArrowRight size={14} />
          </a>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <FeatureCarousel />
        </motion.div>
      </div>
    </section>
  );
}
