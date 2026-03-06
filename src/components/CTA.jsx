import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa'

export default function CTA() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-charcoal via-navy to-charcoal overflow-hidden isolate relative" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-80 h-80 border border-white rounded-full" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 border border-white rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="/logo.jpg"
            alt="Clínica Dental Calini"
            className="w-20 h-20 rounded-full mx-auto mb-8 shadow-lg"
          />
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            La sonrisa que quieres,<br />
            <span className="text-coral-light">al mejor precio</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-10">
            Agenda tu cita hoy y da el primer paso hacia una sonrisa saludable
            y radiante. Te esperamos de lunes a viernes en horario vespertino.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/50764763829?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-teal text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-teal-dark transition-all hover:scale-105 shadow-lg shadow-teal/30"
            >
              <FaWhatsapp className="text-2xl" />
              Escribir por WhatsApp
            </a>
            <a
              href="tel:+50764763829"
              className="flex items-center justify-center gap-2 bg-coral text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-coral-dark transition-all hover:scale-105 shadow-lg shadow-coral/30"
            >
              <FaPhoneAlt />
              Llamar: 6476-3829
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
