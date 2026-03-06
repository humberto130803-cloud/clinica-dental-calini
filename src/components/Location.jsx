import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock, FaInstagram } from 'react-icons/fa'

export default function Location() {
  return (
    <section id="ubicacion" className="py-20 sm:py-28 bg-white overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-teal/10 text-teal px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Encuéntranos
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-charcoal mb-4">
            Visítanos en{' '}
            <span className="text-teal">Brisas del Golf</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="bg-cream rounded-2xl p-6 space-y-5">
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-coral/10 flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="text-coral text-lg" />
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal mb-1">Dirección</h3>
                  <p className="text-charcoal-light text-sm leading-relaxed">
                    Diagonal a la Estación de gasolina Delta,<br />
                    C. 7 Occidente, Brisas del Golf,<br />
                    Panamá, Provincia de Panamá
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-coral/10 flex items-center justify-center flex-shrink-0">
                  <FaClock className="text-coral text-lg" />
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal mb-1">Horario</h3>
                  <div className="text-charcoal-light text-sm space-y-1">
                    <p className="flex justify-between gap-8">
                      <span>Lunes - Viernes</span>
                      <span className="font-medium text-charcoal">3:30 – 8:00 p.m.</span>
                    </p>
                    <p className="flex justify-between gap-8">
                      <span>Sábado - Domingo</span>
                      <span className="font-medium text-coral">Cerrado</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-coral/10 flex items-center justify-center flex-shrink-0">
                  <FaPhone className="text-coral text-lg" />
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal mb-1">Teléfono</h3>
                  <a href="tel:+50764763829" className="text-charcoal-light text-sm hover:text-coral transition-colors">
                    6476-3829
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal/10 flex items-center justify-center flex-shrink-0">
                  <FaInstagram className="text-teal text-lg" />
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal mb-1">Instagram</h3>
                  <a
                    href="https://www.instagram.com/clinicadentalcalini/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-charcoal-light text-sm hover:text-teal transition-colors"
                  >
                    @clinicadentalcalini
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/50764763829?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-teal text-white px-6 py-3.5 rounded-full font-bold hover:bg-teal-dark transition-all flex-1"
              >
                <FaWhatsapp className="text-xl" />
                WhatsApp
              </a>
              <a
                href="https://maps.google.com/?q=Clínica+Dental+Calini+Brisas+del+Golf+Panama"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-coral text-white px-6 py-3.5 rounded-full font-bold hover:bg-coral-dark transition-all flex-1"
              >
                <FaMapMarkerAlt />
                Cómo Llegar
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-lg min-h-[400px]"
          >
            <iframe
              title="Ubicación Clínica Dental Calini"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d-79.47!3d9.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBrisas+del+Golf+Panama!5e0!3m2!1ses!2spa!4v1700000000000!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
