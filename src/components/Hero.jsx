import { motion } from 'framer-motion'
import { FaWhatsapp, FaArrowDown } from 'react-icons/fa'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-dvh flex items-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80"
          alt="Consultorio dental moderno"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-coral/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-coral/30 mb-6">
              <span className="w-2 h-2 bg-coral rounded-full animate-pulse" />
              Brisas del Golf, Panamá
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-[var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Cuidando tu sonrisa,{' '}
            <span className="text-coral-light">transformando</span>{' '}
            tu vida
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed"
          >
            Odontología general y especialidades para toda la familia.
            Atención personalizada para bebés, niños, adolescentes y adultos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="https://wa.me/50764763829?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-teal text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-teal-dark transition-all hover:scale-105 shadow-lg shadow-teal/30"
            >
              <FaWhatsapp className="text-2xl" />
              Agendar Cita
            </a>
            <a
              href="#servicios"
              className="flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg border border-white/30 hover:bg-white/25 transition-all"
            >
              Nuestros Servicios
              <FaArrowDown className="text-sm" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12 flex items-center gap-6"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">&#9733;</span>
                ))}
              </div>
              <span className="text-white font-bold">5.0</span>
            </div>
            <span className="text-white/60">|</span>
            <span className="text-white/80 text-sm">Calificación perfecta en Google</span>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
      >
        <FaArrowDown size={20} />
      </motion.div>
    </section>
  )
}
