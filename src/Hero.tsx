import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { Zap, ArrowRight } from 'lucide-react'
import Hls from 'hls.js'
import { InfiniteSlider } from './components/ui/infinite-slider'

const HLS_URL =
  'https://customer-cbeadsgr09pnsezs.cloudflarestream.com/697945ca6b876878dba3b23fbd2f1561/manifest/video.m3u8'
const MP4_FALLBACK = '/_videos/v1/f0c78f536d5f21a047fb7792723a36f9d647daa1'

const LOGOS = [
  { src: 'https://html.tailus.io/blocks/customers/openai.svg', alt: 'OpenAI' },
  { src: 'https://html.tailus.io/blocks/customers/nvidia.svg', alt: 'Nvidia' },
  { src: 'https://html.tailus.io/blocks/customers/github.svg', alt: 'GitHub' },
  { src: 'https://html.tailus.io/blocks/customers/google.svg', alt: 'Google' },
  { src: 'https://html.tailus.io/blocks/customers/microsoft.svg', alt: 'Microsoft' },
  { src: 'https://html.tailus.io/blocks/customers/netlify.svg', alt: 'Netlify' },
  { src: 'https://html.tailus.io/blocks/customers/laravel.svg', alt: 'Laravel' },
  { src: 'https://html.tailus.io/blocks/customers/lemon-squeezy.svg', alt: 'Lemon Squeezy' },
]

function useHlsVideo(src: string, fallback: string) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (Hls.isSupported()) {
      const hls = new Hls({ autoStartLoad: true })
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (data.fatal) {
          video.src = fallback
        }
      })
      return () => hls.destroy()
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src
    } else {
      video.src = fallback
    }
  }, [src, fallback])

  return videoRef
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
}

export function Hero() {
  const videoRef = useHlsVideo(HLS_URL, MP4_FALLBACK)

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#010101]">

      {/* ── Fondo con gradiente sutil ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(63,0,159,0.35) 0%, transparent 70%)',
        }}
      />

      {/* ── Contenido principal ── */}
      <div className="relative z-20 flex flex-col items-center px-4 pt-24 pb-0 text-center">

        {/* Pill */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2"
          style={{ background: 'rgba(28,27,36,0.5)', backdropFilter: 'blur(12px)' }}
        >
          <span
            className="flex h-6 w-6 items-center justify-center rounded-md"
            style={{
              background: 'linear-gradient(135deg, #F4682B, #3F009F)',
              boxShadow: '0 0 12px rgba(244,104,43,0.6)',
            }}
          >
            <Zap size={13} className="text-white" fill="white" />
          </span>
          <span className="text-sm font-medium text-white/70">
            Diseño que mueve marcas.&nbsp;
            <span className="text-white">Resultados que importan.</span>
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="max-w-4xl font-black leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 8vw, 5rem)' }}
        >
          <span
            style={{
              background: 'linear-gradient(160deg, #ffffff 30%, #E9EAE4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Tu Visión.
          </span>
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #F4682B 0%, #c44a10 50%, #3F009F 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Nuestra Realidad Digital.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
        >
          Transformamos ideas en marcas que conectan, diseños que convierten
          y estrategias digitales que hacen crecer tu negocio.
        </motion.p>

        {/* CTA */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-10"
        >
          <div
            className="rounded-full p-[1px]"
            style={{
              background: 'linear-gradient(135deg, rgba(244,104,43,0.6), rgba(63,0,159,0.6))',
            }}
          >
            <button
              className="group flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition-all hover:bg-[#E9EAE4]"
              onClick={() => window.open('mailto:tatugancedo@gmail.com', '_blank')}
            >
              Agendá una llamada de 15 min
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5"
                style={{ background: 'linear-gradient(135deg, #F4682B, #3F009F)' }}
              >
                <ArrowRight size={14} className="text-white" />
              </span>
            </button>
          </div>
        </motion.div>

        {/* Servicios tags */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {['Diseño RRSS', 'Pauta Digital', 'Diseño Web', 'Branding'].map((s) => (
            <span
              key={s}
              className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-white/50"
            >
              {s}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Video ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1.2 }}
        className="relative z-10 -mt-[150px] w-full"
      >
        {/* Overlay top → transparent → bottom */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'linear-gradient(to bottom, #010101 0%, transparent 25%, transparent 60%, #010101 100%)',
          }}
        />
        {/* Overlay lateral glow naranja/violeta */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(ellipse 60% 40% at 50% 80%, rgba(63,0,159,0.25) 0%, transparent 70%)',
          }}
        />

        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full"
          style={{ mixBlendMode: 'screen', display: 'block' }}
        />
      </motion.div>

      {/* ── Logo Cloud ── */}
      <div
        className="relative z-20 border-t"
        style={{
          borderColor: 'rgba(255,255,255,0.05)',
          background: 'rgba(0,0,0,0.3)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex flex-col items-center gap-6 md:flex-row">
            {/* Texto izquierda */}
            <div className="shrink-0 text-center md:text-left">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/30">
                Marcas que confían
              </p>
              <p className="mt-1 text-sm font-medium text-white/60">
                en nuestro trabajo
              </p>
            </div>

            {/* Divider vertical desktop */}
            <div className="hidden h-10 w-px bg-white/10 md:block" />

            {/* Slider */}
            <div className="min-w-0 flex-1">
              <InfiniteSlider gap={56} duration={30}>
                {LOGOS.map((logo) => (
                  <img
                    key={logo.alt}
                    src={logo.src}
                    alt={logo.alt}
                    className="h-6 w-auto object-contain"
                    style={{ filter: 'brightness(0) invert(1)', opacity: 0.4 }}
                  />
                ))}
              </InfiniteSlider>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
