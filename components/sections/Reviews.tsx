'use client'
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { REVIEWS } from '@/lib/constants'

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [expanded, setExpanded] = useState<number[]>([])

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % REVIEWS.length)
  }, [])

  const prev = () => {
    setCurrent(c => (c - 1 + REVIEWS.length) % REVIEWS.length)
  }

  useEffect(() => {
    if (paused) return
    const interval = setInterval(next, 5000)
    return () => clearInterval(interval)
  }, [paused, next])

  const toggleExpand = (id: number) => {
    setExpanded(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  // Show 3 cards on desktop, 1 on mobile
  const getVisibleIndices = () => {
    const indices = []
    for (let i = 0; i < 3; i++) {
      indices.push((current + i) % REVIEWS.length)
    }
    return indices
  }

  return (
    <section id="reviews" className="py-24 bg-[#0C0C0C]">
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
            Отзывы пациентов
          </span>
          <h2 className="font-cormorant text-5xl md:text-6xl font-semibold text-[#F5F5F5] mb-4">
            Что говорят о нас
          </h2>
          <div className="gold-line w-32 mx-auto mb-4" />
          <div className="flex items-center justify-center gap-1 mt-4">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={16} className="fill-[#C9A96E] text-[#C9A96E]" />
            ))}
            <span className="text-[#888] text-sm ml-2">5.0 · 200+ отзывов</span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Cards - desktop 3, mobile 1 */}
          <div className="hidden md:grid grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {getVisibleIndices().map((idx, pos) => {
                const review = REVIEWS[idx]
                const isExpanded = expanded.includes(review.id)
                return (
                  <motion.div
                    key={`${review.id}-${current}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: pos * 0.05, duration: 0.4 }}
                    className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6 hover:border-[#C9A96E]/30 transition-all duration-300"
                  >
                    <ReviewCard review={review} isExpanded={isExpanded} onToggle={() => toggleExpand(review.id)} />
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          {/* Mobile single card */}
          <div className="md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6"
              >
                <ReviewCard
                  review={REVIEWS[current]}
                  isExpanded={expanded.includes(REVIEWS[current].id)}
                  onToggle={() => toggleExpand(REVIEWS[current].id)}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-[#2A2A2A] flex items-center justify-center text-[#888] hover:text-[#C9A96E] hover:border-[#C9A96E] transition-all"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 bg-[#C9A96E]' : 'w-1.5 bg-[#2A2A2A]'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-[#2A2A2A] flex items-center justify-center text-[#888] hover:text-[#C9A96E] hover:border-[#C9A96E] transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ReviewCard({
  review,
  isExpanded,
  onToggle,
}: {
  review: typeof REVIEWS[0]
  isExpanded: boolean
  onToggle: () => void
}) {
  return (
    <>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#E8D5A3] flex items-center justify-center text-[#0C0C0C] font-cormorant text-lg font-semibold">
            {review.name[0]}
          </div>
          <div>
            <div className="text-[#F5F5F5] text-sm font-medium">{review.name}</div>
            <div className="text-[#555] text-xs">{review.date}</div>
          </div>
        </div>
        <Quote size={20} className="text-[#C9A96E]/30" />
      </div>

      {/* Stars */}
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} size={12} className="fill-[#C9A96E] text-[#C9A96E]" />
        ))}
      </div>

      {/* Text */}
      <p className={`text-[#888] text-sm leading-relaxed ${!isExpanded ? 'line-clamp-3' : ''}`}>
        {review.text}
      </p>
      {review.text.length > 120 && (
        <button
          onClick={onToggle}
          className="text-[#C9A96E] text-xs mt-2 hover:underline"
        >
          {isExpanded ? 'Свернуть' : 'Читать полностью'}
        </button>
      )}
    </>
  )
}
