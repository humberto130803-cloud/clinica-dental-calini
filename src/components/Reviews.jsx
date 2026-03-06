import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'

const reviews = [
  {
    name: 'aagbrown #1',
    badge: 'Local Guide',
    text: 'Muy recomendado!! Atención personalizada y de mucha confianza, la atención de la Clínica Calini excelente.',
    stars: 5,
  },
  {
    name: 'Aura Vasquez',
    badge: null,
    text: 'Excelente trato con los niños, muy buena atención.',
    stars: 5,
  },
  {
    name: 'Berta Herrera',
    badge: null,
    text: 'Muy buen trato y buenos precios.',
    stars: 5,
  },
  {
    name: 'GIPPZY HERRERA',
    badge: null,
    text: 'Excelente atención y resultados en los tratamientos.',
    stars: 5,
  },
  {
    name: 'Rafael Molinar',
    badge: 'Local Guide',
    text: 'Excelente Atención.',
    stars: 5,
  },
  {
    name: 'Calini Solis',
    badge: null,
    text: 'Excelente atención.',
    stars: 5,
  },
]

export default function Reviews() {
  return (
    <section id="resenas" className="py-20 sm:py-28 bg-cream overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-coral/10 text-coral px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Reseñas de Google
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-charcoal mb-4">
            Lo que dicen{' '}
            <span className="text-coral">nuestros pacientes</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <FaGoogle className="text-2xl text-charcoal" />
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400 text-xl" />
              ))}
            </div>
            <span className="font-bold text-charcoal text-xl">5.0</span>
            <span className="text-charcoal-light">(7 reseñas)</span>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-cream-dark hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-0.5 mb-4">
                {[...Array(r.stars)].map((_, j) => (
                  <FaStar key={j} className="text-yellow-400" />
                ))}
              </div>
              <p className="text-charcoal leading-relaxed mb-5 italic">
                "{r.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-coral to-coral-light flex items-center justify-center text-white font-bold text-sm">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm">{r.name}</p>
                  {r.badge && (
                    <p className="text-xs text-teal font-medium">{r.badge}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
