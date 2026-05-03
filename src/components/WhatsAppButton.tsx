import { motion, AnimatePresence } from "motion/react"
import { useState } from "react"

const PHONE = "5491150514433"
const MESSAGE = encodeURIComponent("Hola Traso! Me gustaría saber más sobre sus servicios.")
const WA_URL = `https://wa.me/${PHONE}?text=${MESSAGE}`

export function WhatsAppButton() {
  const [hovered, setHovered] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Tooltip label */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, x: 8, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap shadow-lg"
            style={{ background: "#111", color: "#fff" }}
          >
            Hablemos por WhatsApp
          </motion.span>
        )}
      </AnimatePresence>

      {/* Button */}
      <motion.a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full shadow-xl"
        style={{ background: "#25D366" }}
      >
        {/* Pulse ring */}
        <motion.span
          className="absolute h-14 w-14 rounded-full"
          style={{ background: "#25D366", opacity: 0.35 }}
          animate={{ scale: [1, 1.5], opacity: [0.35, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
        {/* WhatsApp SVG icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          width="28"
          height="28"
          fill="#fff"
        >
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.655 4.83 1.8 6.86L2 30l7.34-1.775A13.94 13.94 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2Zm0 25.5a11.44 11.44 0 0 1-5.83-1.595l-.418-.248-4.354 1.053 1.085-4.24-.272-.435A11.46 11.46 0 0 1 4.5 16C4.5 9.649 9.649 4.5 16 4.5S27.5 9.649 27.5 16 22.351 27.5 16 27.5Zm6.29-8.61c-.344-.172-2.036-1.004-2.352-1.118-.317-.115-.547-.172-.778.172-.23.344-.892 1.118-1.093 1.348-.2.23-.4.258-.744.086-.344-.172-1.453-.535-2.767-1.707-1.022-.912-1.713-2.037-1.913-2.381-.2-.344-.021-.53.15-.701.155-.154.344-.402.517-.603.172-.2.23-.344.344-.574.115-.23.057-.43-.029-.603-.086-.172-.778-1.876-1.065-2.57-.28-.675-.564-.584-.778-.595l-.662-.011c-.23 0-.603.086-.919.43-.317.344-1.208 1.18-1.208 2.878s1.237 3.338 1.409 3.568c.172.23 2.434 3.72 5.897 5.214.824.356 1.468.569 1.97.728.827.263 1.58.226 2.174.137.663-.1 2.036-.832 2.323-1.636.287-.804.287-1.493.2-1.636-.086-.143-.316-.23-.66-.402Z" />
        </svg>
      </motion.a>
    </div>
  )
}
