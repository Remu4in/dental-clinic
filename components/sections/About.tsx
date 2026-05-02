'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import { CLINIC } from '@/lib/constants'

interface AboutProps {
  onBooking: () => void
}

function Counter({ target, duration = 2 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = target
    const increment = end / (duration * 60)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return <span ref={ref}>{count.toLocaleString('ru-RU')}</span>
}

const stats = [
  { value: CLINIC.stats.patients, suffix: '+', label: 'довольных пациентов' },
  { value: CLINIC.stats.years, suffix: '', label: 'лет на рынке' },
  { value: CLINIC.stats.doctors, suffix: '', label: 'врачей-специалистов' },
  { value: CLINIC.stats.clinics, suffix: '', label: 'клиники в Алматы' },
]

export default function About({ onBooking }: AboutProps) {
  return (
    <section id="about" className="py-24 bg-[#0C0C0C]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#C9A96E] text-sm tracking-widest uppercase mb-3 block">
              О нас
            </span>
            <h2 className="font-cormorant text-5xl md:text-6xl font-semibold text-[#F5F5F5] mb-6">
              Наша история
            </h2>
            <div className="gold-line w-32 mb-8" />

            <div className="space-y-4 text-[#888] leading-relaxed mb-8">
              <p>
                <span className="text-[#F5F5F5] font-medium">{CLINIC.name}</span> — это клиника, созданная людьми, которые сами боялись стоматологов. Именно поэтому мы выстроили всё вокруг комфорта и безопасности пациента.
              </p>
              <p>{CLINIC.founderBio}</p>
            </div>

            {/* Founder */}
            <div className="flex items-center gap-4 mb-10 p-4 rounded-xl bg-[#161616] border border-[#2A2A2A]">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#E8D5A3] flex items-center justify-center text-[#0C0C0C] font-cormorant text-xl font-semibold flex-shrink-0">
                АН
              </div>
              <div>
                <div className="text-[#F5F5F5] font-medium">{CLINIC.founder}</div>
                <div className="text-[#C9A96E] text-sm">{CLINIC.founderTitle}</div>
              </div>
            </div>

            {/* Stats counters */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-4 rounded-xl bg-[#161616] border border-[#2A2A2A]"
                >
                  <div className="font-cormorant text-3xl font-semibold gold-text">
                    <Counter target={stat.value} />{stat.suffix}
                  </div>
                  <div className="text-[#888] text-xs mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <Button variant="gold" size="lg" onClick={onBooking}>
              Записаться к врачу
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </motion.div>

          {/* Right: Photo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Gold frame offset */}
            <div className="absolute -top-4 -right-4 bottom-4 left-4 rounded-2xl border border-[#C9A96E]/20 z-0" />

            <div className="relative z-10 rounded-2xl overflow-hidden aspect-[3/4] bg-[#161616]">
              <Image
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600&h=800&fit=crop"
                alt="Denta Premium клиника"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/60 to-transparent" />

              {/* Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#0C0C0C]/80 backdrop-blur-sm rounded-xl border border-[#2A2A2A] p-4">
                <div className="text-[#C9A96E] text-sm font-medium mb-1">Denta Premium</div>
                <div className="text-[#F5F5F5] text-xs">Алматы · С 2015 года</div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute -left-6 top-1/3 bg-[#161616] border border-[#2A2A2A] rounded-xl p-4 shadow-xl z-20"
            >
              <div className="text-[#C9A96E] text-xs font-medium mb-0.5">Гарантия</div>
              <div className="text-[#F5F5F5] text-sm font-semibold">Пожизненно</div>
              <div className="text-[#888] text-xs">на импланты</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
