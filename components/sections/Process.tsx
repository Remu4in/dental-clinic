'use client'
import { motion } from 'framer-motion'
import { MessageSquare, ClipboardList, Stethoscope, Star } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Консультация',
    description: 'Бесплатный первичный осмотр. Врач выслушает ваши пожелания, проведёт диагностику и расскажет о вариантах лечения.',
  },
  {
    number: '02',
    icon: ClipboardList,
    title: 'План лечения',
    description: 'Составим подробный план с этапами, сроками и ценами. Без скрытых платежей — вы знаете всё заранее.',
  },
  {
    number: '03',
    icon: Stethoscope,
    title: 'Лечение',
    description: 'Проводим процедуры в комфортных условиях. Современная анестезия — вы не почувствуете боли.',
  },
  {
    number: '04',
    icon: Star,
    title: 'Результат',
    description: 'Красивая улыбка и письменная гарантия на все виды работ. Наблюдаем пациентов после лечения.',
  },
]

export default function Process() {
  return (
    <section className="py-24 bg-[#0C0C0C] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A96E] text-sm tracking-widest uppercase mb-3 block">
            Как это работает
          </span>
          <h2 className="font-cormorant text-5xl md:text-6xl font-semibold text-[#F5F5F5] mb-4">
            Ваш путь к идеальной улыбке
          </h2>
          <div className="gold-line w-32 mx-auto" />
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line desktop */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2A2A2A] to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className="relative text-center"
                >
                  {/* Big watermark number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 font-cormorant text-8xl font-light text-[#1E1E1E] select-none pointer-events-none z-0 leading-none">
                    {step.number}
                  </div>

                  {/* Icon circle */}
                  <div className="relative z-10 mx-auto mb-6 w-16 h-16 rounded-full bg-[#161616] border border-[#C9A96E]/30
                    flex items-center justify-center shadow-[0_0_30px_rgba(201,169,110,0.1)]">
                    <Icon size={24} className="text-[#C9A96E]" />
                  </div>

                  {/* Arrow between steps (desktop) */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 -right-4 z-20">
                      <div className="w-8 h-px bg-[#C9A96E]/40" />
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-l-[5px] border-l-[#C9A96E]/40 border-y-[4px] border-y-transparent" />
                    </div>
                  )}

                  <h3 className="text-[#F5F5F5] font-semibold text-lg mb-3 relative z-10">
                    {step.title}
                  </h3>
                  <p className="text-[#888] text-sm leading-relaxed relative z-10">
                    {step.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
