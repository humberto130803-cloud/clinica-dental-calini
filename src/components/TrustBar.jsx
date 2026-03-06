import { motion } from 'framer-motion'
import { FaTooth, FaChild, FaClock, FaShieldAlt } from 'react-icons/fa'

const stats = [
  { icon: FaTooth, label: 'Especialidades', value: '7+' },
  { icon: FaChild, label: 'Atención Pediátrica', value: 'Desde Bebés' },
  { icon: FaClock, label: 'Horario Vespertino', value: 'L-V 3:30-8pm' },
  { icon: FaShieldAlt, label: 'Google Reviews', value: '5.0 Estrellas' },
]

export default function TrustBar() {
  return (
    <section className="relative -mt-16 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-coral/10 flex items-center justify-center flex-shrink-0">
              <stat.icon className="text-coral text-xl" />
            </div>
            <div>
              <p className="font-bold text-charcoal text-lg leading-tight">{stat.value}</p>
              <p className="text-charcoal-light text-sm">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
