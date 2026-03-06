import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown } from 'react-icons/fa'

const faqs = [
  {
    q: '¿A partir de qué edad puedo llevar a mi hijo al dentista?',
    a: 'Recomendamos la primera visita a partir de los 6 meses o cuando aparezca el primer diente. Así podemos evaluar el desarrollo dental y orientar a los padres sobre cuidados preventivos.',
  },
  {
    q: '¿Cuál es el horario de atención?',
    a: 'Atendemos de lunes a viernes de 3:30 p.m. a 8:00 p.m. Nuestro horario vespertino es ideal para quienes trabajan durante el día.',
  },
  {
    q: '¿Qué incluye la limpieza dental + evaluación?',
    a: 'Incluye una profilaxis profesional completa, evaluación diagnóstica de tu salud bucal y un plan de tratamiento personalizado si es necesario.',
  },
  {
    q: '¿Ofrecen ortodoncia invisible?',
    a: 'Sí, ofrecemos ortodoncia con alineadores invisibles. Es un tratamiento estético, cómodo y con resultados en menos tiempo que los brackets tradicionales.',
  },
  {
    q: '¿Cómo puedo agendar una cita?',
    a: 'Puedes contactarnos directamente por WhatsApp al 6476-3829. Te responderemos lo antes posible para coordinar tu cita.',
  },
  {
    q: '¿Dónde están ubicados?',
    a: 'Estamos en Brisas del Golf Occidente, diagonal a la Estación de gasolina Delta, C. 7 Occidente, Panamá.',
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section className="py-20 sm:py-28 bg-cream overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-coral/10 text-coral px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Preguntas Frecuentes
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-charcoal">
            ¿Tienes <span className="text-coral">dudas</span>?
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-white rounded-xl border border-cream-dark overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-semibold text-charcoal pr-4">{faq.q}</span>
                <FaChevronDown
                  className={`text-coral flex-shrink-0 transition-transform duration-300 ${
                    openIdx === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIdx === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-4 text-charcoal-light leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
