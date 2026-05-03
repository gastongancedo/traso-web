"use client"

import { useState } from "react"
import { clsx } from "clsx"

const MEMBERS = [
  {
    id: 1,
    name: "Gastón Gancedo",
    role: "Diseño · Estrategia · Marketing Digital",
    bio: "Diseñador Multimedial con foco en experiencia, comunicación y resultados. Lidera el diseño, la estrategia de contenido y las campañas de pauta digital.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Juan Ignacio Iadanza",
    role: "Desarrollo Web · Tecnología",
    bio: "Responsable del desarrollo y la tecnología detrás de cada proyecto web. Traduce los diseños en experiencias digitales rápidas, responsivas y bien construidas.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Damian Alvarado",
    role: "Producción · Contenido Audiovisual",
    bio: "A cargo de la producción audiovisual y el contenido creativo. Desde reels hasta videos publicitarios, lleva las ideas al siguiente nivel visual.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop",
  },
]

const ORANGE = "#F4682B"
const PURPLE = "#3F009F"

export function TeamSelector() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [displayed, setDisplayed] = useState({ bio: MEMBERS[0].bio, role: MEMBERS[0].role })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const handleSelect = (index: number) => {
    if (index === activeIndex || isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setDisplayed({ bio: MEMBERS[index].bio, role: MEMBERS[index].role })
      setActiveIndex(index)
      setTimeout(() => setIsAnimating(false), 350)
    }, 180)
  }

  const active = MEMBERS[activeIndex]

  return (
    <div className="flex flex-col items-center gap-10 py-8 w-full max-w-2xl mx-auto">

      {/* Foto grande del activo */}
      <div className="relative">
        <div
          className="w-28 h-28 rounded-[2rem] overflow-hidden ring-4"
          style={{ ringColor: ORANGE, boxShadow: `0 0 0 4px ${ORANGE}20, 0 16px 40px rgba(0,0,0,0.12)` }}
        >
          <img
            src={active.avatar}
            alt={active.name}
            className={clsx(
              "w-full h-full object-cover transition-all duration-500",
              isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"
            )}
          />
        </div>
        {/* Dot activo */}
        <div
          className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white"
          style={{ background: ORANGE, boxShadow: `0 0 8px ${ORANGE}` }}
        />
      </div>

      {/* Nombre y rol */}
      <div
        className={clsx(
          "text-center transition-all duration-400",
          isAnimating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
        )}
      >
        <h3 className="text-2xl font-black mb-1" style={{ color: "#111" }}>
          {active.name}
        </h3>
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: ORANGE }}>
          {displayed.role}
        </p>
      </div>

      {/* Bio */}
      <p
        className={clsx(
          "text-center text-base leading-relaxed max-w-md transition-all duration-400",
          isAnimating ? "opacity-0 blur-sm" : "opacity-100 blur-0"
        )}
        style={{ color: "rgba(17,17,17,0.55)" }}
      >
        {displayed.bio}
      </p>

      {/* Selectores de miembros */}
      <div className="flex items-center justify-center gap-3 mt-2">
        {MEMBERS.map((member, index) => {
          const isActive = activeIndex === index
          const isHovered = hoveredIndex === index && !isActive
          const showName = isActive || isHovered

          return (
            <button
              key={member.id}
              onClick={() => handleSelect(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={clsx(
                "relative flex items-center rounded-full cursor-pointer",
                "transition-all duration-500",
                showName ? "pr-4 pl-1.5 py-1.5 gap-0" : "p-0.5 gap-0",
              )}
              style={isActive
                ? { background: "#111", boxShadow: "0 4px 16px rgba(0,0,0,0.2)" }
                : { background: isHovered ? "rgba(0,0,0,0.06)" : "transparent" }
              }
            >
              <img
                src={member.avatar}
                alt={member.name}
                className={clsx(
                  "w-9 h-9 rounded-full object-cover flex-shrink-0 transition-all duration-500",
                  isActive ? "ring-2" : "ring-0",
                )}
                style={isActive ? { ringColor: "rgba(255,255,255,0.3)" } : {}}
              />

              {/* Nombre expandible */}
              <div
                className={clsx(
                  "grid transition-all duration-500",
                  showName ? "grid-cols-[1fr] opacity-100 ml-2" : "grid-cols-[0fr] opacity-0 ml-0",
                )}
              >
                <div className="overflow-hidden">
                  <span
                    className="text-sm font-semibold whitespace-nowrap block"
                    style={{ color: isActive ? "#fff" : "#111" }}
                  >
                    {member.name.split(" ")[0]}
                  </span>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
