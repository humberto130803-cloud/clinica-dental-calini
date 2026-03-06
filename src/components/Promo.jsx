import { motion } from 'framer-motion'
import { FaWhatsapp, FaCheckCircle } from 'react-icons/fa'

export default function Promo() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-coral via-coral-dark to-coral overflow-hidden isolate relative" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border-4 border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-60 h-60 border-4 border-white rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-20 h-20 border-2 border-white rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-white/20 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-4 backdrop-blur-sm">
              Oferta Especial
            </span>
            <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Limpieza Dental<br />+ Evaluación
            </h2>
            <p className="text-white/90 text-lg mb-8 leading-relaxed">
              ¡Aprovecha nuestra oferta! Cuida tu salud bucal con una limpieza
              profesional completa y evaluación diagnóstica.
            </p>

            <div className="space-y-3 mb-8">
              {[
                'Limpieza profesional completa',
                'Evaluación diagnóstica',
                'Plan de tratamiento personalizado',
                'La sonrisa que quieres al mejor precio',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-white">
                  <FaCheckCircle className="text-white/80 flex-shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/50764763829?text=Hola%2C%20me%20interesa%20la%20oferta%20de%20limpieza%20dental%20%2B%20evaluación"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-coral-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-cream transition-all hover:scale-105 shadow-lg"
            >
              <FaWhatsapp className="text-2xl" />
              ¡Quiero mi Limpieza!
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80"
              alt="Limpieza dental profesional"
              className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
            />
            <div className="absolute -top-4 -right-4 bg-white text-coral rounded-2xl p-4 shadow-lg">
              <p className="font-[var(--font-heading)] font-bold text-sm">¿No puedes en la mañana?</p>
              <p className="text-charcoal-light text-xs">Te atendemos de 3:30 a 8pm</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
