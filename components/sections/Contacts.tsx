'use client'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram } from 'lucide-react'
import { CLINIC } from '@/lib/constants'

export default function Contacts() {
  return (
    <section id="contacts" className="py-24 bg-[#161616]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#C9A96E] text-sm tracking-widest uppercase mb-3 block">
            Мы здесь
          </span>
          <h2 className="font-cormorant text-5xl md:text-6xl font-semibold text-[#F5F5F5] mb-4">
            Контакты
          </h2>
          <div className="gold-line w-32 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-[#C9A96E]" />
              </div>
              <div>
                <div className="text-[#888] text-xs uppercase tracking-widest mb-1">Адрес</div>
                <a
                  href={CLINIC.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F5F5] hover:text-[#C9A96E] transition-colors leading-relaxed"
                >
                  {CLINIC.address}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-[#C9A96E]" />
              </div>
              <div>
                <div className="text-[#888] text-xs uppercase tracking-widest mb-1">Телефон</div>
                <a
                  href={CLINIC.phoneHref}
                  className="text-[#F5F5F5] hover:text-[#C9A96E] transition-colors text-lg font-medium"
                >
                  {CLINIC.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center flex-shrink-0">
                <MessageCircle size={18} className="text-[#C9A96E]" />
              </div>
              <div>
                <div className="text-[#888] text-xs uppercase tracking-widest mb-1">WhatsApp</div>
                <a
                  href={CLINIC.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F5F5] hover:text-[#C9A96E] transition-colors"
                >
                  {CLINIC.whatsappNumber}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-[#C9A96E]" />
              </div>
              <div>
                <div className="text-[#888] text-xs uppercase tracking-widest mb-1">Email</div>
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="text-[#F5F5F5] hover:text-[#C9A96E] transition-colors"
                >
                  {CLINIC.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center flex-shrink-0">
                <Clock size={18} className="text-[#C9A96E]" />
              </div>
              <div>
                <div className="text-[#888] text-xs uppercase tracking-widest mb-1">Режим работы</div>
                <div className="text-[#F5F5F5] whitespace-pre-line leading-relaxed">
                  {CLINIC.hours.replace(' · ', '\n')}
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3 pt-2">
              <a
                href={CLINIC.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#888] hover:text-[#C9A96E] hover:border-[#C9A96E]/40 transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href={CLINIC.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#888] hover:text-[#C9A96E] hover:border-[#C9A96E]/40 transition-all"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href={CLINIC.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#888] hover:text-[#C9A96E] hover:border-[#C9A96E]/40 transition-all"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden border border-[#2A2A2A] h-96 lg:h-auto min-h-80"
          >
            <iframe
              src="https://maps.google.com/maps?q=43.2220,76.8512&z=15&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px', filter: 'invert(90%) hue-rotate(180deg) brightness(0.7) contrast(1.2)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Denta Premium на карте"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
