'use client'
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import Button from './Button'

const schema = z.object({
  name: z.string().min(2, 'Введите имя (минимум 2 символа)'),
  phone: z.string().min(10, 'Введите корректный номер телефона'),
  service: z.string().min(1, 'Выберите услугу'),
  time: z.string().min(1, 'Выберите удобное время'),
  comment: z.string().optional(),
})

type FormData = z.infer<typeof schema>

interface ModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function Modal({ isOpen, onClose }: ModalProps) {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      setTimeout(() => {
        setSubmitted(false)
        reset()
      }, 300)
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen, reset])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const onSubmit = async (data: FormData) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Form data:', data)
    setSubmitted(true)
  }

  const inputClass = `
    w-full bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl px-4 py-3 text-[#F5F5F5] text-sm
    placeholder-[#555] outline-none transition-all duration-200
    focus:border-[#C9A96E] focus:shadow-[0_0_0_2px_rgba(201,169,110,0.15)]
  `

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="relative w-full max-w-lg bg-[#161616] border border-[#2A2A2A] rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Gold top line */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent" />

            {/* Header */}
            <div className="flex items-center justify-between p-6 pb-4">
              <div>
                <h2 className="font-cormorant text-2xl font-semibold text-[#F5F5F5]">
                  Записаться на приём
                </h2>
                <p className="text-[#888] text-sm mt-1">
                  Первичная консультация — бесплатно
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-[#2A2A2A] text-[#888] hover:text-[#F5F5F5] hover:border-[#444] transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content */}
            <div className="px-6 pb-6">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-10 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                    >
                      <CheckCircle2 size={64} className="text-[#C9A96E] mb-4" />
                    </motion.div>
                    <h3 className="font-cormorant text-2xl font-semibold text-[#F5F5F5] mb-2">
                      Заявка отправлена!
                    </h3>
                    <p className="text-[#888] text-sm leading-relaxed max-w-xs">
                      Мы свяжемся с вами в течение 15 минут для подтверждения записи. Ждём вас в Denta Premium!
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-6 px-8 py-3 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#E8D5A3] text-[#0C0C0C] text-sm font-medium hover:shadow-[0_0_20px_rgba(201,169,110,0.4)] transition-all"
                    >
                      Отлично, спасибо!
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                  >
                    <div>
                      <input
                        {...register('name')}
                        placeholder="Ваше имя *"
                        className={inputClass}
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <input
                        {...register('phone')}
                        placeholder="Номер телефона *"
                        type="tel"
                        className={inputClass}
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <select
                        {...register('service')}
                        className={`${inputClass} appearance-none cursor-pointer`}
                        defaultValue=""
                      >
                        <option value="" disabled className="bg-[#1E1E1E]">Выберите услугу *</option>
                        <option value="therapy" className="bg-[#1E1E1E]">Терапия</option>
                        <option value="implant" className="bg-[#1E1E1E]">Имплантация</option>
                        <option value="veneers" className="bg-[#1E1E1E]">Виниры и эстетика</option>
                        <option value="ortho" className="bg-[#1E1E1E]">Ортодонтия</option>
                        <option value="surgery" className="bg-[#1E1E1E]">Хирургия</option>
                        <option value="children" className="bg-[#1E1E1E]">Детская стоматология</option>
                        <option value="consult" className="bg-[#1E1E1E]">Первичная консультация</option>
                      </select>
                      {errors.service && (
                        <p className="text-red-400 text-xs mt-1">{errors.service.message}</p>
                      )}
                    </div>

                    <div>
                      <select
                        {...register('time')}
                        className={`${inputClass} appearance-none cursor-pointer`}
                        defaultValue=""
                      >
                        <option value="" disabled className="bg-[#1E1E1E]">Удобное время *</option>
                        <option value="morning" className="bg-[#1E1E1E]">Утро (9:00 – 12:00)</option>
                        <option value="afternoon" className="bg-[#1E1E1E]">День (12:00 – 17:00)</option>
                        <option value="evening" className="bg-[#1E1E1E]">Вечер (17:00 – 21:00)</option>
                      </select>
                      {errors.time && (
                        <p className="text-red-400 text-xs mt-1">{errors.time.message}</p>
                      )}
                    </div>

                    <div>
                      <textarea
                        {...register('comment')}
                        placeholder="Комментарий (необязательно)"
                        rows={3}
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <p className="text-[#555] text-xs leading-relaxed">
                      Нажимая кнопку, вы соглашаетесь с{' '}
                      <span className="text-[#C9A96E] cursor-pointer hover:underline">политикой конфиденциальности</span>
                    </p>

                    <Button
                      type="submit"
                      variant="gold"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Отправляем...' : 'Записаться на приём'}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
