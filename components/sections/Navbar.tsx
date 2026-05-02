'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import { CLINIC } from '@/lib/constants'

interface NavbarProps {
  onBooking: () => void
}

const navLinks = [
  { label: 'О клинике', href: '#about' },
  { label: 'Услуги', href: '#services' },
  { label: 'Врачи', href: '#doctors' },
  { label: 'Цены', href: '#prices' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Контакты', href: '#contacts' },
]

export default function Navbar({ onBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    setTimeout(() => {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 300)
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          scrolled
            ? 'bg-[#0C0C0C]/95 backdrop-blur-md border-b border-[#2A2A2A] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#E8D5A3] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C9 2 7 4 7 7c0 2 1 4 2 5.5C10 14 10 17 10 19c0 1.5.5 3 2 3s2-1.5 2-3c0-2 0-5 1-6.5C16 11 17 9 17 7c0-3-2-5-5-5z" fill="#0C0C0C"/>
              </svg>
            </div>
            <span className="font-cormorant text-xl font-semibold text-[#F5F5F5] group-hover:text-[#C9A96E] transition-colors">
              {CLINIC.name}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm text-[#888] hover:text-[#F5F5F5] transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C9A96E] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <a
              href={CLINIC.phoneHref}
              className="hidden lg:block text-sm text-[#888] hover:text-[#C9A96E] transition-colors"
            >
              {CLINIC.phone}
            </a>
            <Button
              variant="gold"
              size="sm"
              onClick={onBooking}
              className="hidden md:flex"
            >
              Записаться
            </Button>

            {/* Mobile burger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-[#2A2A2A] text-[#F5F5F5] hover:border-[#C9A96E] transition-colors"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-[999] bg-[#0C0C0C] flex flex-col"
          >
            {/* Gold top */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent" />

            <div className="flex items-center justify-between px-6 py-4">
              <span className="font-cormorant text-xl font-semibold text-[#F5F5F5]">{CLINIC.name}</span>
              <button
                onClick={() => setMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[#2A2A2A] text-[#F5F5F5]"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="flex flex-col items-center justify-center flex-1 gap-6">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => handleNavClick(link.href)}
                  className="font-cormorant text-3xl font-medium text-[#888] hover:text-[#C9A96E] transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            <div className="px-6 pb-10 flex flex-col gap-3">
              <a
                href={CLINIC.phoneHref}
                className="text-center text-[#888] hover:text-[#C9A96E] transition-colors"
              >
                {CLINIC.phone}
              </a>
              <Button variant="gold" size="lg" onClick={() => { setMenuOpen(false); onBooking() }} className="w-full">
                Записаться на приём
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
