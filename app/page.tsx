'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, ChevronUp } from 'lucide-react'
import Navbar from '@/components/sections/Navbar'
import Hero from '@/components/sections/Hero'
import Features from '@/components/sections/Features'
import Services from '@/components/sections/Services'
import About from '@/components/sections/About'
import Doctors from '@/components/sections/Doctors'
import Process from '@/components/sections/Process'
import Prices from '@/components/sections/Prices'
import Reviews from '@/components/sections/Reviews'
import CtaBanner from '@/components/sections/CtaBanner'
import Contacts from '@/components/sections/Contacts'
import Footer from '@/components/sections/Footer'
import Modal from '@/components/ui/Modal'
import { CLINIC } from '@/lib/constants'

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="bg-[#0C0C0C]">
      <Navbar onBooking={() => setIsModalOpen(true)} />
      <Hero onBooking={() => setIsModalOpen(true)} />
      <Features />
      <Services onBooking={() => setIsModalOpen(true)} />
      <About onBooking={() => setIsModalOpen(true)} />
      <Doctors onBooking={() => setIsModalOpen(true)} />
      <Process />
      <Prices onBooking={() => setIsModalOpen(true)} />
      <Reviews />
      <CtaBanner onBooking={() => setIsModalOpen(true)} />
      <Contacts />
      <Footer />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* WhatsApp floating button */}
      <motion.a
        href={CLINIC.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, type: 'spring', stiffness: 200 }}
        className="fixed bottom-6 right-6 z-[900] w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        {/* Pulse rings */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 animation-delay-300" />
        <MessageCircle size={26} className="text-white relative z-10" />
      </motion.a>

      {/* Scroll to top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 z-[900] w-11 h-11 rounded-full bg-[#161616] border border-[#2A2A2A] flex items-center justify-center text-[#888] hover:text-[#C9A96E] hover:border-[#C9A96E] transition-all shadow-lg"
            aria-label="Наверх"
          >
            <ChevronUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  )
}
