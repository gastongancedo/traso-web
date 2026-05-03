export function Footer() {
  return (
    <footer
      className="px-6 py-16"
      style={{ background: '#111111', borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">

          {/* Marca */}
          <div className="max-w-xs">
            <div className="mb-5">
              <svg height="22" viewBox="0 0 1206 316" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M97.4714 0V52.9767C120.969 52.8755 144.495 53.1067 167.992 53.0056C187.139 52.9189 200.839 52.1819 219.813 57.2108C324.466 84.9852 348.744 221.632 263.035 287.138C175.116 354.334 52.24 292.456 48.1793 183.352C47.2256 157.745 47.529 129.248 48.1793 103.569C48.1938 102.673 48.1793 101.242 48.1793 101.242H0V52.4564C0.390175 52.3119 0.635844 52.9767 0.794804 52.9767H48.2227V52.4998C48.2371 52.283 48.1215 52.7744 48.2227 51.6616V0H97.4858H97.4714ZM97.4714 101.242V189.652C104.379 255.086 180.376 288.669 233.7 248.857C294.22 203.67 267.732 106.719 192.096 101.213H97.4714V101.242Z" fill="#F4682B"/>
                <path d="M1171.6 280.683H1188.8C1198.3 280.683 1206 288.378 1206 297.883C1206 307.388 1198.3 315.083 1188.8 315.083C1179.29 315.083 1171.6 307.388 1171.6 297.883V280.683Z" fill="#F4682B"/>
                <path d="M465.96 115.997V147.011H430.836V247.315C430.836 271.051 444.451 279.271 467.861 279.271C472.297 279.271 477.349 278.945 482.726 278.33V309.652C474.506 310.919 467.228 311.227 460.257 311.227C419.122 311.227 400.129 290.659 400.129 246.682V88.1509H430.818V115.997H465.942H465.96ZM593.096 179.909C560.814 179.909 539.305 200.477 539.305 231.491V309.652H508.617V232.125C508.617 184.037 540.898 148.279 589.312 148.279C598.166 148.279 606.711 149.546 614.623 152.081V183.095C607.979 180.887 600.375 179.927 593.096 179.927V179.909ZM705.657 312.82C657.244 312.82 624.962 280.231 624.962 232.125C624.962 184.019 657.244 148.279 705.657 148.279C749.635 148.279 780.016 179.293 786.353 231.509L795.84 309.67H764.826L762.617 291.945C748.694 305.234 729.068 312.839 705.657 312.839V312.82ZM755.338 231.491C755.338 201.744 735.404 179.909 705.657 179.909C675.91 179.909 655.65 201.744 655.65 231.491C655.65 261.238 675.91 281.172 705.657 281.172C735.404 281.172 755.338 261.238 755.338 231.491ZM891.581 312.82C841.267 312.82 811.519 290.352 808.677 251.117H840.959C843.168 271.685 858.992 281.498 893.808 281.498C920.713 281.498 936.211 275.487 936.211 263.139C936.211 250.791 920.079 245.106 886.856 244.78C834.332 244.473 808.695 230.857 808.695 201.11C808.695 168.828 839.076 148.261 885.588 148.261C934.636 148.261 964.057 171.037 967.226 209.964H934.636C932.427 189.722 916.603 179.909 884.647 179.909C856.475 179.909 839.402 187.495 839.402 201.11C839.402 212.824 852.365 217.242 886.548 217.876C943.815 218.817 967.244 231.165 967.244 260.605C967.244 293.828 938.13 312.82 891.618 312.82H891.581ZM1066.59 312.82C1018.17 312.82 985.892 280.231 985.892 232.125C985.892 184.019 1018.17 148.279 1066.59 148.279C1115 148.279 1147.28 184.037 1147.28 232.125C1147.28 280.213 1114.69 312.82 1066.59 312.82ZM1066.59 281.172C1096.34 281.172 1116.27 261.238 1116.27 231.491C1116.27 201.744 1096.34 179.909 1066.59 179.909C1036.84 179.909 1016.6 201.744 1016.6 231.491C1016.6 261.238 1036.86 281.172 1066.59 281.172Z" fill="#fff"/>
              </svg>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.35)' }}>
              Estudio de diseño y marketing digital.<br />
              Buenos Aires, Argentina.
            </p>
            <a
              href="mailto:tatugancedo@gmail.com"
              className="mt-4 inline-block text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: '#F4682B' }}
            >
              tatugancedo@gmail.com
            </a>
            <br />
            <a
              href="https://wa.me/5491150514433"
              className="mt-1 inline-block text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              +54 9 11 5051-4433
            </a>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.25)' }}>Servicios</p>
              <ul className="flex flex-col gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {['Diseño RRSS', 'Pauta Digital', 'Diseño Web', 'Branding'].map(s => (
                  <li key={s}><a href="#servicios" className="hover:text-white transition-colors">{s}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.25)' }}>Empresa</p>
              <ul className="flex flex-col gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {[['Nosotros', '#nosotros'], ['Proyectos', '#proyectos'], ['Resultados', '#resultados']].map(([l, h]) => (
                  <li key={l}><a href={h} className="hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.25)' }}>Social</p>
              <ul className="flex flex-col gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {['Instagram', 'LinkedIn', 'Behance'].map(s => (
                  <li key={s}><a href="#" className="hover:text-white transition-colors">{s}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div
          className="mt-16 flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-xs"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '2rem', color: 'rgba(255,255,255,0.2)' }}
        >
          <p>© 2025 traso. Todos los derechos reservados.</p>
          <p>Hecho con obsesión por los detalles.</p>
        </div>
      </div>
    </footer>
  )
}
