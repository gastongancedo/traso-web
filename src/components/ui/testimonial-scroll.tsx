import React from 'react';
import { motion } from "motion/react";

interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    text: "Traso transformó nuestra marca desde cero. El logo, los colores, todo quedó exactamente como lo imaginábamos. Ahora tenemos una identidad que nos representa de verdad.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Cristian J.",
    role: "Fundador · CJ Instalaciones",
  },
  {
    text: "Trabajamos juntos durante tres años y siempre superaron las expectativas. Las campañas en Meta nos dieron resultados consistentes mes a mes. Los recomiendo sin dudarlo.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Valeria M.",
    role: "Fundadora · La Línea de Puntos",
  },
  {
    text: "La pauta que armaron para All Basket fue muy precisa. Segmentaron bien, optimizaron rápido y los resultados se vieron desde la primera semana. Muy profesionales.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Matías R.",
    role: "Dueño · All Basket",
  },
  {
    text: "Pedimos un branding para Vinner Vine y quedamos muy conformes. Entendieron el espíritu de la marca y lo tradujeron en una identidad visual limpia y premium.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Luciana V.",
    role: "Directora · Vinner Vine",
  },
  {
    text: "Desde que empezamos con Traso, las ventas de La Pochita crecieron un montón. Saben cómo hablarle a la gente en redes y eso se nota en los números.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Rocío F.",
    role: "Emprendedora · La Pochita Morfoni",
  },
  {
    text: "El sitio web que nos hicieron para Hache 27 quedó impecable. Responsivo, rápido y con un diseño que realmente muestra lo que hacemos. Muy buen trabajo.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Hernán G.",
    role: "Director · Hache 27 Design",
  },
  {
    text: "Llevaban las redes de Hache DSG y el nivel de contenido subió muchísimo. Se involucran en el negocio, no solo hacen lo que les pedís.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Diego S.",
    role: "CEO · Hache DSG",
  },
  {
    text: "Con Roma Pisos empezamos hace poco y ya estamos viendo consultas. La campaña de mensajes funcionó bien desde el arranque. Muy buena comunicación del equipo.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Florencia R.",
    role: "Socia · Roma Pisos",
  },
  {
    text: "La identidad de Frenesí Festival quedó increíble. Captaron la energía del evento y la llevaron a todas las piezas. Tuvimos muy buen feedback del público.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Agustín L.",
    role: "Organizador · Frenesí Festival",
  },
  {
    text: "Calmea arrancó con Traso y los resultados de las campañas fueron muy buenos desde el principio. Saben cómo armar un embudo que convierte.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&h=150&auto=format&fit=crop",
    name: "Pablo N.",
    role: "Fundador · Calmea AR",
  },
];

const col1 = testimonials.slice(0, 3);
const col2 = testimonials.slice(3, 7);
const col3 = testimonials.slice(7, 10);

const ORANGE = "#F4682B";
const PURPLE = "#3F009F";

function TestimonialsColumn({
  testimonials,
  duration = 15,
  className,
}: {
  testimonials: Testimonial[];
  duration?: number;
  className?: string;
}) {
  return (
    <div className={className}>
      <motion.ul
        animate={{ translateY: "-50%" }}
        transition={{ duration, repeat: Infinity, ease: "linear", repeatType: "loop" }}
        className="flex flex-col gap-4 pb-4 list-none m-0 p-0"
      >
        {[0, 1].map((rep) => (
          <React.Fragment key={rep}>
            {testimonials.map(({ text, image, name, role }, i) => (
              <motion.li
                key={`${rep}-${i}`}
                aria-hidden={rep === 1 ? "true" : "false"}
                whileHover={{
                  scale: 1.02,
                  y: -6,
                  transition: { type: "spring", stiffness: 400, damping: 20 },
                }}
                className="p-7 rounded-2xl max-w-xs w-full cursor-default select-none"
                style={{
                  background: "#fff",
                  border: "1px solid rgba(0,0,0,0.07)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                }}
              >
                <blockquote className="m-0 p-0">
                  {/* Comilla decorativa */}
                  <span
                    className="block text-3xl font-serif leading-none mb-3"
                    style={{ color: ORANGE, opacity: 0.5 }}
                  >
                    "
                  </span>
                  <p className="text-sm leading-relaxed m-0" style={{ color: "rgba(17,17,17,0.65)" }}>
                    {text}
                  </p>
                  <footer className="flex items-center gap-3 mt-5">
                    <img
                      src={image}
                      alt={name}
                      width={36}
                      height={36}
                      className="h-9 w-9 rounded-full object-cover flex-shrink-0"
                      style={{ border: `2px solid ${ORANGE}30` }}
                    />
                    <div className="flex flex-col">
                      <cite className="font-semibold not-italic text-sm" style={{ color: "#111" }}>
                        {name}
                      </cite>
                      <span className="text-xs mt-0.5" style={{ color: "rgba(17,17,17,0.4)" }}>
                        {role}
                      </span>
                    </div>
                  </footer>
                </blockquote>
              </motion.li>
            ))}
          </React.Fragment>
        ))}
      </motion.ul>
    </div>
  );
}

export function TestimonialsScroll() {
  return (
    <section
      id="resultados"
      aria-labelledby="testimonials-heading"
      className="pb-0 pt-32 relative overflow-hidden"
      style={{ background: "#0D0A1A" }}
    >
      {/* Glow de fondo */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
        style={{
          width: "700px",
          height: "300px",
          background: `radial-gradient(ellipse, ${PURPLE}08 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-6xl px-6"
      >
        {/* Header */}
        <div className="flex flex-col items-center max-w-xl mx-auto mb-16 text-center">
          <span
            className="inline-block rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-widest mb-5"
            style={{ background: `${ORANGE}20`, color: ORANGE, border: `1px solid ${ORANGE}40` }}
          >
            Testimonios
          </span>
          <h2
            id="testimonials-heading"
            className="text-4xl md:text-5xl font-black tracking-tight"
            style={{ color: "#fff" }}
          >
            Lo que dicen<br />nuestros clientes.
          </h2>
          <p className="mt-5 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
            Más de 15 marcas confiaron en nosotros. Estos son algunos de los que nos cuentan cómo fue trabajar con Traso.
          </p>
        </div>

        {/* Columnas con scroll */}
        <div
          className="flex justify-center gap-4 mt-10 max-h-[700px] overflow-hidden"
          style={{ maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)" }}
          role="region"
          aria-label="Testimonios"
        >
          <TestimonialsColumn testimonials={col1} duration={18} />
          <TestimonialsColumn testimonials={col2} duration={22} className="hidden md:block" />
          <TestimonialsColumn testimonials={col3} duration={16} className="hidden lg:block" />
        </div>
      </motion.div>

      {/* Wave hacia Contact (crema) */}
      <div className="pointer-events-none w-full overflow-hidden leading-none" style={{ marginBottom: '-2px' }}>
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full"
          style={{ height: '80px' }}
        >
          <path
            d="M0,40 C360,0 720,80 1080,20 C1260,0 1380,50 1440,40 L1440,80 L0,80 Z"
            fill="#F7F6F2"
          />
        </svg>
      </div>
    </section>
  );
}
