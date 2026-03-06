import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'

export default function WhatsAppButton() {
  const [show, setShow] = useState(false)
  const [tooltip, setTooltip] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (show) {
      const t = setTimeout(() => setTooltip(true), 3000)
      const t2 = setTimeout(() => setTooltip(false), 8000)
      return () => { clearTimeout(t); clearTimeout(t2) }
    }
  }, [show])

  if (!show) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="absolute bottom-full right-0 mb-3 bg-white text-charcoal px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium whitespace-nowrap"
          >
            ¡Escríbenos por WhatsApp!
            <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href="https://wa.me/50764763829?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-lg shadow-[#25D366]/30 text-white"
      >
        <FaWhatsapp size={32} />
      </motion.a>
    </div>
  )
}
