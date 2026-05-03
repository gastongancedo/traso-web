"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { clsx } from "clsx";
import {
  LayoutGrid,
  Star,
  ShoppingBag,
  UtensilsCrossed,
  Layers,
  Home,
  Building2,
  Music,
  Megaphone,
  Palette,
} from "lucide-react";

const PROJECTS = [
  {
    id: "linea-de-puntos",
    label: "La Línea de Puntos",
    icon: LayoutGrid,
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop",
    description: "Branding, redes y Meta Ads para marca de colchones. 3 años de gestión integral.",
    category: "Branding + RRSS + Meta Ads",
  },
  {
    id: "vinner-vine",
    label: "Vinner Vine",
    icon: Star,
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop",
    description: "Identidad visual completa para marca de vinos con posicionamiento premium.",
    category: "Branding",
  },
  {
    id: "frenesi",
    label: "Frenesí Festival",
    icon: Music,
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop",
    description: "Sistema gráfico e identidad para festival cultural porteño.",
    category: "Branding",
  },
  {
    id: "all-basket",
    label: "All Basket",
    icon: ShoppingBag,
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop",
    description: "Campaña de ventas en Meta Ads y gestión de ecommerce para indumentaria deportiva.",
    category: "Pauta Digital + Ecommerce",
  },
  {
    id: "pochita",
    label: "La Pochita Morfoni",
    icon: UtensilsCrossed,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop",
    description: "Estrategia de pauta y ecommerce para emprendimiento gastronómico.",
    category: "Meta Ads + Ecommerce",
  },
  {
    id: "hache-dsg",
    label: "Hache DSG",
    icon: Layers,
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop",
    description: "Campaña de mensajes de venta y ecommerce para marca de indumentaria.",
    category: "Meta Ads + Ecommerce",
  },
  {
    id: "calmea",
    label: "Calmea AR",
    icon: Megaphone,
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop",
    description: "Campaña de ventas en Meta con foco en conversión directa y ecommerce.",
    category: "Pauta Digital + Ecommerce",
  },
  {
    id: "roma-pisos",
    label: "Roma Pisos",
    icon: Home,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop",
    description: "Meta Ads para consultas y ecommerce en desarrollo para empresa de pisos.",
    category: "Meta Ads + Ecommerce",
  },
  {
    id: "hache27",
    label: "Hache 27 Design",
    icon: Palette,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop",
    description: "Identidad visual y sitio web para estudio de diseño independiente.",
    category: "Branding + Diseño Web",
  },
  {
    id: "cj",
    label: "CJ Instalaciones",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
    description: "Branding completo desde cero más sitio institucional responsive.",
    category: "Branding + Diseño Web",
  },
];

const AUTO_PLAY_INTERVAL = 3000;
const ITEM_HEIGHT = 65;

const PURPLE = "#3F009F";
const ORANGE = "#F4682B";

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

export function FeatureCarousel() {
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentIndex = ((step % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;

  const nextStep = useCallback(() => setStep((p) => p + 1), []);

  const handleChipClick = (index: number) => {
    const diff = (index - currentIndex + PROJECTS.length) % PROJECTS.length;
    if (diff > 0) setStep((s) => s + diff);
  };

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(nextStep, AUTO_PLAY_INTERVAL);
    return () => clearInterval(id);
  }, [nextStep, isPaused]);

  const getCardStatus = (index: number) => {
    const diff = index - currentIndex;
    const len = PROJECTS.length;
    let d = diff;
    if (diff > len / 2) d -= len;
    if (diff < -len / 2) d += len;
    if (d === 0) return "active";
    if (d === -1) return "prev";
    if (d === 1) return "next";
    return "hidden";
  };

  return (
    <div className="w-full max-w-7xl mx-auto md:p-8">
      <div
        className="relative overflow-hidden rounded-[2.5rem] lg:rounded-[4rem] flex flex-col lg:flex-row min-h-[600px] lg:aspect-video"
        style={{ border: "1px solid rgba(0,0,0,0.08)" }}
      >
        {/* Panel izquierdo — lista de proyectos */}
        <div
          className="w-full lg:w-[40%] min-h-[350px] md:min-h-[450px] lg:h-full relative z-30 flex flex-col items-start justify-center overflow-hidden px-8 md:px-16 lg:pl-16"
          style={{ background: PURPLE }}
        >
          {/* Fade top */}
          <div
            className="absolute inset-x-0 top-0 h-12 md:h-20 z-40"
            style={{ background: `linear-gradient(to bottom, ${PURPLE}, transparent)` }}
          />
          {/* Fade bottom */}
          <div
            className="absolute inset-x-0 bottom-0 h-12 md:h-20 z-40"
            style={{ background: `linear-gradient(to top, ${PURPLE}, transparent)` }}
          />

          <div className="relative w-full h-full flex items-center justify-center lg:justify-start z-20">
            {PROJECTS.map((project, index) => {
              const isActive = index === currentIndex;
              const distance = index - currentIndex;
              const wrappedDistance = wrap(-(PROJECTS.length / 2), PROJECTS.length / 2, distance);
              const Icon = project.icon;

              return (
                <motion.div
                  key={project.id}
                  style={{ height: ITEM_HEIGHT, width: "fit-content" }}
                  animate={{
                    y: wrappedDistance * ITEM_HEIGHT,
                    opacity: 1 - Math.abs(wrappedDistance) * 0.25,
                  }}
                  transition={{ type: "spring", stiffness: 90, damping: 22, mass: 1 }}
                  className="absolute flex items-center justify-start"
                >
                  <button
                    onClick={() => handleChipClick(index)}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    className="relative flex items-center gap-3 px-5 md:px-7 py-3 rounded-full transition-all duration-300 text-left border"
                    style={
                      isActive
                        ? { background: "#fff", color: PURPLE, borderColor: "#fff", boxShadow: "0 4px 20px rgba(0,0,0,0.25)" }
                        : { background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.35)" }
                    }
                  >
                    <Icon
                      size={16}
                      className="shrink-0"
                      style={{ color: isActive ? PURPLE : "rgba(255,255,255,0.9)" }}
                    />
                    <span className="font-semibold text-sm tracking-tight whitespace-nowrap">
                      {project.label}
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Panel derecho — card de imagen */}
        <div
          className="flex-1 min-h-[500px] md:min-h-[600px] lg:h-full relative flex items-center justify-center py-16 md:py-24 lg:py-16 px-6 md:px-12 lg:px-10 overflow-hidden border-t lg:border-t-0 lg:border-l"
          style={{ background: "#F7F6F2", borderColor: "rgba(0,0,0,0.07)" }}
        >
          <div className="relative w-full max-w-[420px] aspect-[4/5] flex items-center justify-center">
            {PROJECTS.map((project, index) => {
              const status = getCardStatus(index);
              const isActive = status === "active";
              const isPrev = status === "prev";
              const isNext = status === "next";
              const Icon = project.icon;

              return (
                <motion.div
                  key={project.id}
                  initial={false}
                  animate={{
                    x: isActive ? 0 : isPrev ? -100 : isNext ? 100 : 0,
                    scale: isActive ? 1 : isPrev || isNext ? 0.85 : 0.7,
                    opacity: isActive ? 1 : isPrev || isNext ? 0.4 : 0,
                    rotate: isPrev ? -3 : isNext ? 3 : 0,
                    zIndex: isActive ? 20 : isPrev || isNext ? 10 : 0,
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 25, mass: 0.8 }}
                  className="absolute inset-0 overflow-hidden origin-center"
                  style={{
                    borderRadius: "2rem",
                    border: "6px solid #fff",
                    background: "#fff",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.label}
                    className={clsx(
                      "w-full h-full object-cover transition-all duration-700",
                      isActive ? "grayscale-0" : "grayscale blur-[2px] brightness-75"
                    )}
                  />

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute inset-x-0 bottom-0 p-8 pt-32 flex flex-col justify-end pointer-events-none"
                        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)" }}
                      >
                        {/* Badge categoría */}
                        <div
                          className="px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.15em] w-fit mb-3"
                          style={{ background: ORANGE, color: "#fff" }}
                        >
                          {project.category}
                        </div>
                        <p className="text-white font-bold text-lg md:text-xl leading-tight tracking-tight drop-shadow-md mb-4">
                          {project.description}
                        </p>
                        {/* Botón Ver proyecto */}
                        <Link
                          to={`/proyecto/${project.id}`}
                          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide transition-all hover:opacity-90 w-fit pointer-events-auto"
                          style={{ background: "#fff", color: PURPLE }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          Ver proyecto →
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Indicador top */}
                  <div
                    className={clsx(
                      "absolute top-6 left-6 flex items-center gap-2.5 transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  >
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: ORANGE, boxShadow: `0 0 8px ${ORANGE}` }}
                    />
                    <span className="text-white/80 text-[10px] font-medium uppercase tracking-[0.3em]">
                      {project.label}
                    </span>
                  </div>

                  {/* Número del proyecto */}
                  <div
                    className={clsx(
                      "absolute top-6 right-6 flex items-center justify-center w-8 h-8 rounded-full transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                    style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}
                  >
                    <Icon size={14} className="text-white" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeatureCarousel;
