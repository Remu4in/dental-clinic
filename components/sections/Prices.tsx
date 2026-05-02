'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Info, ArrowRight } from 'lucide-react'
import { PRICES } from '@/lib/constants'
import Button from '@/components/ui/Button'

interface PricesProps {
  onBooking: () => void
}

const categories = ['Все', 'Терапия', 'Имплантация', 'Виниры', 'Ортодонтия', 'Хирургия', 'Детская']

export default function Prices({ onBooking }: PricesProps) {
  const [activeCategory, setActiveCategory] = useState('Все')

  const filtered = activeCategory === 'Все'
    ? PRICES
    : PRICES.filter(p => p.category === activeCategory)

  return (
    <section id="prices" className="py-24 bg-[#161616]">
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
            Прозрачные цены
          </span>
          <h2 className="font-cormorant text-5xl md:text-6xl font-semibold text-[#F5F5F5] mb-4">
            Стоимость лечения
          </h2>
          <div className="gold-line w-32 mx-auto" />
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'text-[#0C0C0C]'
                  : 'text-[#888] hover:text-[#F5F5F5] bg-[#1E1E1E] border border-[#2A2A2A] hover:border-[#444]'
              }`}
            >
              {activeCategory === cat && (
                <motion.span
                  layoutId="activePriceTab"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#E8D5A3]"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </motion.div>

        {/* Table */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-[#2A2A2A] overflow-hidden mb-8"
          >
            {/* Table header */}
            <div className="grid grid-cols-3 bg-[#1A1A1A] border-b border-[#2A2A2A] px-6 py-4">
              <div className="text-[#888] text-xs uppercase tracking-widest">Услуга</div>
              <div className="text-[#888] text-xs uppercase tracking-widest text-center">Категория</div>
              <div className="text-[#888] text-xs uppercase tracking-widest text-right">Стоимость</div>
            </div>

            {filtered.map((item, i) => (
              <motion.div
                key={`${item.name}-${i}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className={`grid grid-cols-3 px-6 py-4 border-b border-[#2A2A2A] last:border-0 items-center
                  ${i % 2 === 0 ? 'bg-[#161616]' : 'bg-[#141414]'}
                  hover:bg-[#1E1E1E] transition-colors duration-200`}
              >
                <div className="text-[#F5F5F5]/90 text-sm pr-4">{item.name}</div>
                <div className="text-center">
                  <span className="text-[#555] text-xs px-2 py-1 rounded-full bg-[#2A2A2A]">
                    {item.category}
                  </span>
                </div>
                <div className={`text-right text-sm font-medium ${
                  item.price === 'Бесплатно' ? 'text-emerald-400' : 'text-[#C9A96E]'
                }`}>
                  {item.price}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Disclaimer */}
        <div className="flex items-start gap-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-4 mb-8">
          <Info size={16} className="text-[#C9A96E] flex-shrink-0 mt-0.5" />
          <p className="text-[#888] text-sm leading-relaxed">
            Цены указаны ориентировочно и могут варьироваться в зависимости от сложности случая. Точную стоимость вы узнаете на бесплатной консультации. Принимаем рассрочку 0% на срок до 12 месяцев.
          </p>
        </div>

        <div className="text-center">
          <Button variant="gold" size="lg" onClick={onBooking}>
            Получить точный расчёт
            <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
