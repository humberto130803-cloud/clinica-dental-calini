import { motion } from 'framer-motion'
import { FaBaby, FaChild, FaUserGraduate, FaWhatsapp } from 'react-icons/fa'

const ages = [
  {
    icon: FaBaby,
    title: 'Bebés',
    desc: 'Primera visita desde los 6 meses. Evaluamos el desarrollo dental y orientamos a los padres.',
    age: '0-2 años',
  },
  {
    icon: FaChild,
    title: 'Niños',
    desc: 'Prevención de caries, sellantes, fluorización y tratamientos en un ambiente divertido.',
    age: '3-11 años',
  },
  {
    icon: FaUserGraduate,
    title: 'Adolescentes',
    desc: 'Ortodoncia, alineadores y estética dental para la etapa más importante de su sonrisa.',
    age: '12-17 años',
  },
]

export default function KidsSection() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-white to-cream overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block bg-teal/10 text-teal px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                Odontopediatría
              </span>
              <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-charcoal mb-6 leading-tight">
                Especialistas en la sonrisa{' '}
                <span className="text-teal">de tus hijos</span>
              </h2>
              <p className="text-charcoal-light text-lg mb-10 leading-relaxed">
                Los buenos hábitos en nuestra higiene bucal inician desde niños.
                En Clínica Dental Calini creamos experiencias positivas para que
                tus hijos pierdan el miedo al dentista.
              </p>
            </motion.div>

            <div className="space-y-6">
              {ages.map((a, i) => (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.12 }}
                  className="flex gap-5 bg-white rounded-xl p-5 shadow-sm border border-cream-dark"
                >
                  <div className="w-14 h-14 rounded-xl bg-teal/10 flex items-center justify-center flex-shrink-0">
                    <a.icon className="text-teal text-2xl" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-[var(--font-heading)] font-bold text-charcoal text-lg">{a.title}</h3>
                      <span className="text-xs bg-cream-dark px-2 py-0.5 rounded-full text-charcoal-light font-medium">{a.age}</span>
                    </div>
                    <p className="text-charcoal-light text-sm leading-relaxed">{a.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              href="https://wa.me/50764763829?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20para%20mi%20hijo%2Fa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-teal text-white px-7 py-3.5 rounded-full font-bold mt-8 hover:bg-teal-dark transition-all hover:scale-105"
            >
              <FaWhatsapp className="text-xl" />
              Agendar Cita Pediátrica
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1514849302-984523450cf4?w=800&q=80"
              alt="Niño feliz en el dentista"
              className="rounded-2xl shadow-lg w-full object-cover aspect-[3/4] lg:aspect-[4/5]"
            />
            <div className="absolute -bottom-4 -left-4 bg-coral text-white rounded-2xl p-5 shadow-lg hidden sm:block">
              <p className="font-[var(--font-heading)] font-bold text-lg">¡Sin miedo!</p>
              <p className="text-sm text-white/90">Ambiente amigable<br />para los pequeños</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
