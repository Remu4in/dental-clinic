'use client'
import { motion } from 'framer-motion'
import { Scan, Shield, Gem, Award, Percent, FileCheck } from 'lucide-react'
import { FEATURES } from '@/lib/constants'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  scan: Scan,
  shield: Shield,
  gem: Gem,
  award: Award,
  percent: Percent,
  'file-check': FileCheck,
}

export default function Features() {
  return (
    <section className="py-24 bg-[#0C0C0C]">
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
            Наши преимущества
          </span>
          <h2 className="font-cormorant text-5xl md:text-6xl font-semibold text-[#F5F5F5] mb-4">
            Почему выбирают нас
          </h2>
          <div className="gold-line w-32 mx-auto" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon] || Shield
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -4 }}
                className="group relative bg-[#161616] border border-[#2A2A2A] rounded-2xl p-7
                  hover:border-[#C9A96E]/40 hover:shadow-[0_0_40px_rgba(201,169,110,0.08)]
                  transition-all duration-400 cursor-default overflow-hidden"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A96E]/0 to-[#C9A96E]/0 group-hover:from-[#C9A96E]/5 group-hover:to-transparent transition-all duration-400 rounded-2xl" />

                <div className="relative">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center mb-5 group-hover:bg-[#C9A96E]/20 transition-all duration-300">
                    <Icon size={22} className="text-[#C9A96E]" />
                  </div>

                  <h3 className="text-[#F5F5F5] font-semibold text-lg mb-2 group-hover:text-[#C9A96E] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-[#888] text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
