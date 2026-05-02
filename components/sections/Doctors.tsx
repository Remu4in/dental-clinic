'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { DOCTORS } from '@/lib/constants'
import Button from '@/components/ui/Button'

interface DoctorsProps {
  onBooking: () => void
}

export default function Doctors({ onBooking }: DoctorsProps) {
  return (
    <section id="doctors" className="py-24 bg-[#161616]">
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
            Команда профессионалов
          </span>
          <h2 className="font-cormorant text-5xl md:text-6xl font-semibold text-[#F5F5F5] mb-4">
            Наши врачи
          </h2>
          <div className="gold-line w-32 mx-auto mb-4" />
          <p className="text-[#888] max-w-xl mx-auto">
            Каждый специалист прошёл обучение за рубежом и постоянно совершенствует свои навыки
          </p>
        </motion.div>

        {/* Grid — scroll on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOCTORS.map((doctor, i) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="group bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 
                hover:border-[#C9A96E]/30 hover:shadow-[0_0_40px_rgba(201,169,110,0.06)]
                transition-all duration-400 flex flex-col items-center text-center"
            >
              {/* Photo with gold ring */}
              <div className="relative mb-5">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-transparent
                  group-hover:border-[#C9A96E] transition-all duration-400 relative">
                  <Image
                    src={doctor.photo}
                    alt={doctor.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                {/* Experience badge */}
                <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#E8D5A3] flex items-center justify-center text-[#0C0C0C] text-xs font-bold">
                  {doctor.experience}
                </div>
              </div>

              <h3 className="text-[#F5F5F5] font-semibold text-lg mb-1">{doctor.name}</h3>
              <p className="text-[#C9A96E] text-sm mb-1">{doctor.role}</p>
              <p className="text-[#555] text-xs mb-1">{doctor.education}</p>
              <p className="text-[#666] text-xs mb-5">Опыт: {doctor.experience} лет</p>

              <Button
                variant="outline"
                size="sm"
                onClick={onBooking}
                className="w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                Записаться к врачу
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
