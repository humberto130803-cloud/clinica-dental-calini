import { motion } from 'framer-motion'
import { FaTooth, FaTeethOpen, FaChild, FaMagic, FaStethoscope, FaCut, FaSmileBeam } from 'react-icons/fa'

const services = [
  {
    icon: FaStethoscope,
    title: 'Odontología General',
    desc: 'Diagnóstico, prevención y tratamiento integral para mantener tu salud bucal en óptimas condiciones.',
    color: 'bg-teal/10 text-teal',
  },
  {
    icon: FaTeethOpen,
    title: 'Ortodoncia',
    desc: 'Corrección de la posición dental con brackets y tratamientos modernos para una sonrisa alineada.',
    color: 'bg-coral/10 text-coral',
  },
  {
    icon: FaSmileBeam,
    title: 'Alineadores Invisibles',
    desc: 'Ortodoncia invisible: estética, comodidad y resultados en menos tiempo. Sin brackets metálicos.',
    color: 'bg-teal/10 text-teal',
  },
  {
    icon: FaChild,
    title: 'Odontopediatría',
    desc: 'Atención especializada para bebés, niños y adolescentes en un ambiente amigable y de confianza.',
    color: 'bg-coral/10 text-coral',
  },
  {
    icon: FaMagic,
    title: 'Estética Dental',
    desc: 'Blanqueamiento, carillas y diseño de sonrisa para que luzcas tu mejor versión.',
    color: 'bg-teal/10 text-teal',
  },
  {
    icon: FaTooth,
    title: 'Limpieza Dental',
    desc: 'Profilaxis profesional para prevenir caries, enfermedades de las encías y mantener tu sonrisa brillante.',
    color: 'bg-coral/10 text-coral',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="py-20 sm:py-28 bg-cream overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-coral/10 text-coral px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Nuestros Servicios
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-charcoal mb-4">
            Soluciones dentales para{' '}
            <span className="text-coral">toda la familia</span>
          </h2>
          <p className="text-charcoal-light text-lg max-w-2xl mx-auto">
            Ofrecemos una amplia gama de especialidades para cuidar la sonrisa
            de cada miembro de tu familia.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 border border-cream-dark hover:border-coral/20 hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-xl ${s.color} flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform`}>
                <s.icon />
              </div>
              <h3 className="font-[var(--font-heading)] font-bold text-xl text-charcoal mb-3">
                {s.title}
              </h3>
              <p className="text-charcoal-light leading-relaxed text-sm">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
