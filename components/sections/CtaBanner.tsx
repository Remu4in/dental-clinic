'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface CtaBannerProps {
  onBooking: () => void
}

export default function CtaBanner({ onBooking }: CtaBannerProps) {
  return (
    <section className="py-4">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#C9A96E] via-[#B8935A] to-[#8B6A3E]" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgwLDAsMCwwLjEpIi8+PC9zdmc+')] opacity-30" />

          {/* Big decorative text */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 font-cormorant text-[120px] font-light text-black/10 select-none hidden lg:block leading-none">
            Улыбка
          </div>

          <div className="relative z-10 px-10 py-16 text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[#0C0C0C]/60 text-sm uppercase tracking-widest mb-3 block font-medium"
            >
              Не откладывайте
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-cormorant text-4xl md:text-6xl font-semibold text-[#0C0C0C] mb-4 leading-tight"
            >
              Запишитесь на бесплатную<br />консультацию сегодня
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-[#0C0C0C]/70 text-lg mb-8 max-w-xl mx-auto"
            >
              Врач осмотрит и составит план лечения. Без давления и навязывания.
              Свяжемся в течение 15 минут.
            </motion.p>
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBooking}
              className="inline-flex items-center gap-2 bg-[#0C0C0C] text-[#F5F5F5] px-8 py-4 rounded-full font-medium hover:bg-[#1A1A1A] transition-colors duration-300"
            >
              Записаться бесплатно
              <ArrowRight size={18} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
