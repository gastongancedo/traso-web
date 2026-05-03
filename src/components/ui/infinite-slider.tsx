import { useRef } from 'react'
import { motion } from 'motion/react'
import useMeasure from 'react-use-measure'
import { clsx } from 'clsx'

interface InfiniteSliderProps {
  children: React.ReactNode
  gap?: number
  duration?: number
  className?: string
}

export function InfiniteSlider({
  children,
  gap = 48,
  duration = 25,
  className,
}: InfiniteSliderProps) {
  const [ref, { width }] = useMeasure()

  return (
    <div className={clsx('overflow-hidden', className)}>
      <motion.div
        className="flex"
        style={{ gap }}
        animate={{ x: [0, -(width + gap)] }}
        transition={{
          repeat: Infinity,
          repeatType: 'loop',
          duration,
          ease: 'linear',
        }}
      >
        <div ref={ref} className="flex shrink-0" style={{ gap }}>
          {children}
        </div>
        <div className="flex shrink-0" style={{ gap }} aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  )
}
