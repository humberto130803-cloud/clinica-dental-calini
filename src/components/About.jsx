import { motion } from 'framer-motion'
import { FaHeart, FaUserMd, FaSmile } from 'react-icons/fa'

const values = [
  {
    icon: FaHeart,
    title: 'Calidez Humana',
    desc: 'Creemos que cada paciente merece un trato cercano, amable y sin prisas.',
  },
  {
    icon: FaUserMd,
    title: 'Profesionalismo',
    desc: 'Odontólogos especializados con formación continua y tecnología actualizada.',
  },
  {
    icon: FaSmile,
    title: 'Para Toda la Familia',
    desc: 'Desde el primer diente de tu bebé hasta tratamientos estéticos para adultos.',
  },
]

export default function About() {
  return (
    <section id="nosotros" className="py-20 sm:py-28 bg-white overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80"
                alt="Dentista atendiendo paciente"
                className="rounded-2xl shadow-lg w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -right-6 bg-coral text-white rounded-2xl p-6 shadow-lg hidden sm:block">
                <p className="font-[var(--font-heading)] font-bold text-3xl">1+</p>
                <p className="text-sm font-medium">Año regalando<br />sonrisas</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-teal/10 text-teal px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Sobre Nosotros
            </span>
            <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-charcoal mb-6 leading-tight">
              Tu sonrisa es nuestra{' '}
              <span className="text-coral">prioridad</span>
            </h2>
            <p className="text-charcoal-light text-lg leading-relaxed mb-8">
              En Clínica Dental Calini brindamos atención odontológica integral
              para toda la familia. Nos especializamos en crear experiencias
              positivas, especialmente para los más pequeños, porque sabemos que
              una buena relación con el dentista comienza desde la infancia.
            </p>

            <div className="space-y-5">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-cream flex items-center justify-center flex-shrink-0">
                    <v.icon className="text-coral text-lg" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">{v.title}</h3>
                    <p className="text-charcoal-light text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
