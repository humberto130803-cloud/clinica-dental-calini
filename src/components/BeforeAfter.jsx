import { useState } from 'react'
import { motion } from 'framer-motion'

export default function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50)

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const x = ((clientX - rect.left) / rect.width) * 100
    setSliderPos(Math.max(5, Math.min(95, x)))
  }

  return (
    <section id="resultados" className="py-20 sm:py-28 bg-white overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-teal/10 text-teal px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Resultados Reales
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-charcoal mb-4">
            Diseño de sonrisa{' '}
            <span className="text-teal">que transforma</span>
          </h2>
          <p className="text-charcoal-light text-lg max-w-2xl mx-auto">
            Desliza para ver la transformación real de nuestros pacientes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div
            className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-xl cursor-ew-resize select-none"
            onMouseMove={handleMove}
            onTouchMove={handleMove}
          >
            <img
              src="/images/after-ortodoncia.png"
              alt="Después del tratamiento"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src="/images/before-ortodoncia.png"
                alt="Antes del tratamiento"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ minWidth: `${(100 / sliderPos) * 100}%`, maxWidth: `${(100 / sliderPos) * 100}%` }}
              />
            </div>

            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
              style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                <span className="text-charcoal font-bold text-xs">&#8596;</span>
              </div>
            </div>

            <div className="absolute top-4 left-4 bg-charcoal/70 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
              Antes
            </div>
            <div className="absolute top-4 right-4 bg-teal/80 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
              Después
            </div>
          </div>

          <p className="text-center text-charcoal-light text-sm mt-4">
            Caso real de ortodoncia — Clínica Dental Calini
          </p>
        </motion.div>
      </div>
    </section>
  )
}
