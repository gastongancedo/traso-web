import { ArrowRight } from 'lucide-react';
import ScrollExpandMedia from './ui/scroll-expansion-hero';

// Imagen de fondo: estudio / trabajo creativo oscuro
const BG_IMAGE =
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop';

// Imagen central: trabajo de diseño
const MEDIA_IMAGE =
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1280&auto=format&fit=crop';

export function Hero() {
  return (
    <div style={{ paddingTop: '64px' }}>
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc={MEDIA_IMAGE}
        bgImageSrc={BG_IMAGE}
        title="Llevamos tus ideas al siguiente nivel."
        subtitle="Diseño, estrategia y marketing digital para marcas que quieren crecer."
        scrollToExpand="Scrolleá para explorar"
        textBlend={false}
      >
        {/* Contenido que aparece al expandirse */}
        <div style={{ background: '#F7F6F2' }} className="w-full">

          {/* CTA Section */}
          <div className="mx-auto max-w-6xl px-6 py-24 flex flex-col md:flex-row items-center justify-between gap-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'rgba(17,17,17,0.35)' }}>
                Estudio de diseño & marketing digital
              </p>
              <h2 className="text-4xl md:text-5xl font-black leading-tight" style={{ color: '#111' }}>
                Transformamos ideas<br />en marcas que conectan.
              </h2>
            </div>
            <div className="flex flex-col gap-4 shrink-0">
              <a
                href="#servicios"
                className="group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-bold text-white transition-all hover:opacity-85"
                style={{ background: '#F4682B' }}
              >
                Ver servicios
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#proyectos"
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold transition-colors"
                style={{
                  background: '#fff',
                  border: '1px solid rgba(0,0,0,0.1)',
                  color: 'rgba(17,17,17,0.7)',
                }}
              >
                Ver proyectos
              </a>
            </div>
          </div>

          {/* Divisor */}
          <div className="mx-auto max-w-6xl px-6">
            <div style={{ height: '1px', background: 'rgba(0,0,0,0.08)' }} />
          </div>

          {/* Métricas */}
          <div className="mx-auto max-w-6xl px-6 py-16 grid grid-cols-3 gap-6">
            {[
              { number: '15+', label: 'marcas trabajadas' },
              { number: '4', label: 'años de experiencia' },
              { number: '100%', label: 'compromiso' },
            ].map((m) => (
              <div key={m.label}>
                <p className="text-3xl sm:text-4xl md:text-5xl font-black" style={{ color: '#F4682B' }}>
                  {m.number}
                </p>
                <p className="mt-1 text-xs sm:text-sm" style={{ color: 'rgba(17,17,17,0.4)' }}>
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollExpandMedia>
    </div>
  );
}
