import { FaInstagram, FaWhatsapp, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Clínica Dental Calini" className="h-12 rounded-full" />
              <div>
                <p className="font-[var(--font-heading)] font-bold text-lg">Clínica Dental</p>
                <p className="font-[var(--font-heading)] font-bold text-coral-light">Calini</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Odontología general y especialidades para niños y adultos. Cuidando su sonrisa.
            </p>
          </div>

          <div>
            <h4 className="font-[var(--font-heading)] font-bold text-sm uppercase tracking-wider mb-4 text-white/80">
              Servicios
            </h4>
            <ul className="space-y-2 text-white/60 text-sm">
              <li>Odontología General</li>
              <li>Ortodoncia</li>
              <li>Alineadores Invisibles</li>
              <li>Odontopediatría</li>
              <li>Estética Dental</li>
              <li>Limpieza Dental</li>
            </ul>
          </div>

          <div>
            <h4 className="font-[var(--font-heading)] font-bold text-sm uppercase tracking-wider mb-4 text-white/80">
              Horario
            </h4>
            <ul className="space-y-2 text-white/60 text-sm">
              <li className="flex justify-between">
                <span>Lunes - Viernes</span>
                <span className="text-white/80">3:30 – 8:00 pm</span>
              </li>
              <li className="flex justify-between">
                <span>Sábado</span>
                <span className="text-coral-light">Cerrado</span>
              </li>
              <li className="flex justify-between">
                <span>Domingo</span>
                <span className="text-coral-light">Cerrado</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-[var(--font-heading)] font-bold text-sm uppercase tracking-wider mb-4 text-white/80">
              Contacto
            </h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li>
                <a href="tel:+50764763829" className="flex items-center gap-2 hover:text-coral-light transition-colors">
                  <FaPhone className="flex-shrink-0" /> 6476-3829
                </a>
              </li>
              <li>
                <a href="https://wa.me/50764763829" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-teal-light transition-colors">
                  <FaWhatsapp className="flex-shrink-0" /> WhatsApp
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/clinicadentalcalini/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-coral-light transition-colors">
                  <FaInstagram className="flex-shrink-0" /> @clinicadentalcalini
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="flex-shrink-0 mt-0.5" />
                <span>Brisas del Golf, diagonal a Est. Delta, Panamá</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Clínica Dental Calini. Todos los derechos reservados.
          </p>
          <p className="text-white/40 text-sm">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-coral-light hover:text-coral transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
