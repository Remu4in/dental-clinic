'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { SERVICES } from '@/lib/constants'
import Button from '@/components/ui/Button'

interface ServicesProps {
  onBooking: () => void
}

export default function Services({ onBooking }: ServicesProps) {
  const [activeTab, setActiveTab] = useState(0)
  const active = SERVICES[activeTab]

  return (
    <section id="services" className="py-24 bg-[#161616]">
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
            Что мы лечим
          </span>
          <h2 className="font-cormorant text-5xl md:text-6xl font-semibold text-[#F5F5F5] mb-4">
            Наши услуги
          </h2>
          <div className="gold-line w-32 mx-auto" />
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {SERVICES.map((service, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === i
                  ? 'text-[#0C0C0C]'
                  : 'text-[#888] hover:text-[#F5F5F5] bg-[#1E1E1E] border border-[#2A2A2A] hover:border-[#444]'
              }`}
            >
              {activeTab === i && (
                <motion.span
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#E8D5A3]"
                />
              )}
              <span className="relative z-10">{service.tab}</span>
            </button>
          ))}
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
          >
            {/* Text */}
            <div>
              <h3 className="font-cormorant text-4xl font-semibold text-[#F5F5F5] mb-4">
                {active.title}
              </h3>
              <p className="text-[#888] leading-relaxed mb-8">
                {active.description}
              </p>
              <ul className="space-y-3 mb-8">
                {active.procedures.map((proc, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-3 text-[#F5F5F5]/80 text-sm"
                  >
                    <CheckCircle2 size={16} className="text-[#C9A96E] flex-shrink-0" />
                    {proc}
                  </motion.li>
                ))}
              </ul>
              <Button variant="gold" onClick={onBooking}>
                Записаться на консультацию
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="relative bg-[#1A1A1A] rounded-2xl border border-[#2A2A2A] overflow-hidden aspect-[4/3] flex items-center justify-center">
                {/* Decorative placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A96E]/5 to-transparent" />
                <div className="text-center relative z-10 p-8">
                  <div className="font-cormorant text-7xl font-light gold-text mb-3 opacity-30">
                    {String(activeTab + 1).padStart(2, '0')}
                  </div>
                  <div className="text-[#888] text-sm uppercase tracking-widest">
                    {active.tab}
                  </div>
                  <div className="gold-line w-24 mx-auto mt-4" />
                  <div className="mt-4 space-y-1">
                    {active.procedures.slice(0, 3).map((p, i) => (
                      <div key={i} className="text-xs text-[#555] truncate">{p}</div>
                    ))}
                  </div>
                </div>
                {/* Corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#C9A96E]/30 rounded-tl-lg" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#C9A96E]/30 rounded-br-lg" />
              </div>
              {/* Offset glow */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-full bg-[#C9A96E]/5 blur-3xl pointer-events-none" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
