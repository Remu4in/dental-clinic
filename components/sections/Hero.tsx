'use client'
import { motion } from 'framer-motion'
import { Star, ArrowRight, MessageCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import { CLINIC } from '@/lib/constants'

interface HeroProps {
  onBooking: () => void
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.23, 1, 0.32, 1] }
  })
}

const stats = [
  { value: '8 000+', label: 'пациентов' },
  { value: '9 лет', label: 'на рынке' },
  { value: '12', label: 'врачей' },
  { value: '2', label: 'клиники' },
]

export default function Hero({ onBooking }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0C0C0C]">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(201,169,110,0.06) 0%, transparent 70%)' }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2A2A2A] to-transparent" />
      </div>

      {/* Gold vertical line */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 120, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute left-10 top-1/2 -translate-y-1/2 w-px bg-gradient-to-b from-transparent via-[#C9A96E] to-transparent hidden lg:block"
      />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-10 flex flex-col flex-1 justify-center">
        <div className="max-w-3xl">
          {/* Tag */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 mb-6"
          >
            <Star size={12} className="text-[#C9A96E] fill-[#C9A96E]" />
            <span className="text-[#888] text-sm tracking-widest uppercase">
              {CLINIC.tagline}
            </span>
            <Star size={12} className="text-[#C9A96E] fill-[#C9A96E]" />
          </motion.div>

          {/* Heading */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-cormorant text-6xl md:text-7xl lg:text-8xl font-light text-[#F5F5F5] leading-none mb-2"
          >
            Стоматология
          </motion.h1>
          <motion.h1
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-cormorant text-6xl md:text-7xl lg:text-8xl font-light leading-none mb-8"
          >
            <span className="italic gold-text">нового поколения</span>
          </motion.h1>

          {/* Gold line */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="gold-line w-48 mb-8"
          />

          {/* Subtitle */}
          <motion.p
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-[#888] text-lg leading-relaxed max-w-xl mb-10"
          >
            Премиальная стоматологическая клиника в Алматы. Работаем с{' '}
            <span className="text-[#C9A96E]">2015 года</span> — имплантация, виниры, брекеты и лечение без боли.
            Первичная консультация бесплатно.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-4 mb-16"
          >
            <Button variant="gold" size="lg" onClick={onBooking}>
              Записаться бесплатно
              <ArrowRight size={16} className="ml-2" />
            </Button>
            <a href={CLINIC.whatsapp} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg">
                <MessageCircle size={16} className="mr-2" />
                WhatsApp
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="border-t border-[#2A2A2A] pt-8 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className="font-cormorant text-3xl md:text-4xl font-semibold gold-text">
                {stat.value}
              </span>
              <span className="text-[#888] text-sm">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 right-8 flex flex-col items-center gap-2 hidden md:flex"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-[#C9A96E] to-transparent"
        />
        <span className="text-[#555] text-xs tracking-widest uppercase rotate-90 origin-center mt-2">scroll</span>
      </motion.div>
    </section>
  )
}
