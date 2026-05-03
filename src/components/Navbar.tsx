import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Resultados', href: '#resultados' },
]

const LogoSvg = ({ textColor = '#ffffff' }: { textColor?: string }) => (
  <svg height="26" viewBox="0 0 1206 316" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M97.4714 0V52.9767C120.969 52.8755 144.495 53.1067 167.992 53.0056C187.139 52.9189 200.839 52.1819 219.813 57.2108C324.466 84.9852 348.744 221.632 263.035 287.138C175.116 354.334 52.24 292.456 48.1793 183.352C47.2256 157.745 47.529 129.248 48.1793 103.569C48.1938 102.673 48.1793 101.242 48.1793 101.242H0V52.4564C0.390175 52.3119 0.635844 52.9767 0.794804 52.9767H48.2227V52.4998C48.2371 52.283 48.1215 52.7744 48.2227 51.6616V0H97.4858H97.4714ZM97.4714 101.242V189.652C104.379 255.086 180.376 288.669 233.7 248.857C294.22 203.67 267.732 106.719 192.096 101.213H97.4714V101.242Z" fill="#F4682B"/>
    <path d="M1171.6 280.683H1188.8C1198.3 280.683 1206 288.378 1206 297.883C1206 307.388 1198.3 315.083 1188.8 315.083C1179.29 315.083 1171.6 307.388 1171.6 297.883V280.683Z" fill="#F4682B"/>
    <path d="M465.96 115.997V147.011H430.836V247.315C430.836 271.051 444.451 279.271 467.861 279.271C472.297 279.271 477.349 278.945 482.726 278.33V309.652C474.506 310.919 467.228 311.227 460.257 311.227C419.122 311.227 400.129 290.659 400.129 246.682V88.1509H430.818V115.997H465.942H465.96ZM593.096 179.909C560.814 179.909 539.305 200.477 539.305 231.491V309.652H508.617V232.125C508.617 184.037 540.898 148.279 589.312 148.279C598.166 148.279 606.711 149.546 614.623 152.081V183.095C607.979 180.887 600.375 179.927 593.096 179.927V179.909ZM705.657 312.82C657.244 312.82 624.962 280.231 624.962 232.125C624.962 184.019 657.244 148.279 705.657 148.279C749.635 148.279 780.016 179.293 786.353 231.509L795.84 309.67H764.826L762.617 291.945C748.694 305.234 729.068 312.839 705.657 312.839V312.82ZM755.338 231.491C755.338 201.744 735.404 179.909 705.657 179.909C675.91 179.909 655.65 201.744 655.65 231.491C655.65 261.238 675.91 281.172 705.657 281.172C735.404 281.172 755.338 261.238 755.338 231.491ZM891.581 312.82C841.267 312.82 811.519 290.352 808.677 251.117H840.959C843.168 271.685 858.992 281.498 893.808 281.498C920.713 281.498 936.211 275.487 936.211 263.139C936.211 250.791 920.079 245.106 886.856 244.78C834.332 244.473 808.695 230.857 808.695 201.11C808.695 168.828 839.076 148.261 885.588 148.261C934.636 148.261 964.057 171.037 967.226 209.964H934.636C932.427 189.722 916.603 179.909 884.647 179.909C856.475 179.909 839.402 187.495 839.402 201.11C839.402 212.824 852.365 217.242 886.548 217.876C943.815 218.817 967.244 231.165 967.244 260.605C967.244 293.828 938.13 312.82 891.618 312.82H891.581ZM1066.59 312.82C1018.17 312.82 985.892 280.231 985.892 232.125C985.892 184.019 1018.17 148.279 1066.59 148.279C1115 148.279 1147.28 184.037 1147.28 232.125C1147.28 280.213 1114.69 312.82 1066.59 312.82ZM1066.59 281.172C1096.34 281.172 1116.27 261.238 1116.27 231.491C1116.27 201.744 1096.34 179.909 1066.59 179.909C1036.84 179.909 1016.6 201.744 1016.6 231.491C1016.6 261.238 1036.86 281.172 1066.59 281.172Z" fill={textColor}/>
  </svg>
)

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* Barra principal */}
      <div
        className="w-full"
        style={{
          background: 'rgba(63,0,159,0.82)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
          <a href="#"><LogoSvg /></a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-white/60 hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#contacto"
            className="hidden md:inline-flex rounded-full px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-85"
            style={{
              background: 'rgba(255,255,255,0.14)',
              border: '1px solid rgba(255,255,255,0.22)',
            }}
          >
            Contactanos
          </a>

          <button className="md:hidden text-white/80 hover:text-white" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="w-full px-6 pb-6 pt-4 flex flex-col gap-4 md:hidden"
            style={{
              background: 'rgba(63,0,159,0.95)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-base py-1 font-medium text-white/70 hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full px-5 py-3 text-sm font-semibold text-white text-center"
              style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.22)' }}
            >
              Contactanos
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
