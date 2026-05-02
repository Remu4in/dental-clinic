'use client'
import { motion } from 'framer-motion'
import { Instagram, MessageCircle } from 'lucide-react'
import { CLINIC } from '@/lib/constants'

const navGroups = [
  {
    title: 'Клиника',
    links: [
      { label: 'О нас', href: '#about' },
      { label: 'Врачи', href: '#doctors' },
      { label: 'Отзывы', href: '#reviews' },
      { label: 'Контакты', href: '#contacts' },
    ],
  },
  {
    title: 'Услуги',
    links: [
      { label: 'Терапия', href: '#services' },
      { label: 'Имплантация', href: '#services' },
      { label: 'Виниры', href: '#services' },
      { label: 'Ортодонтия', href: '#services' },
      { label: 'Хирургия', href: '#services' },
      { label: 'Детская', href: '#services' },
    ],
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0C0C0C] border-t border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#E8D5A3] flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C9 2 7 4 7 7c0 2 1 4 2 5.5C10 14 10 17 10 19c0 1.5.5 3 2 3s2-1.5 2-3c0-2 0-5 1-6.5C16 11 17 9 17 7c0-3-2-5-5-5z" fill="#0C0C0C"/>
                </svg>
              </div>
              <span className="font-cormorant text-xl font-semibold text-[#F5F5F5]">
                {CLINIC.name}
              </span>
            </div>
            <p className="text-[#888] text-sm leading-relaxed mb-4 max-w-xs">
              {CLINIC.slogan}. Алматы, с {CLINIC.founded} года.
            </p>
            <div className="flex gap-3">
              <a
                href={CLINIC.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#161616] border border-[#2A2A2A] flex items-center justify-center text-[#888] hover:text-[#C9A96E] hover:border-[#C9A96E]/40 transition-all"
              >
                <Instagram size={16} />
              </a>
              <a
                href={CLINIC.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#161616] border border-[#2A2A2A] flex items-center justify-center text-[#888] hover:text-[#C9A96E] hover:border-[#C9A96E]/40 transition-all"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href={CLINIC.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#161616] border border-[#2A2A2A] flex items-center justify-center text-[#888] hover:text-[#C9A96E] hover:border-[#C9A96E]/40 transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Nav groups */}
          {navGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-[#F5F5F5] text-sm font-semibold mb-4 uppercase tracking-widest">
                {group.title}
              </h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[#888] text-sm hover:text-[#C9A96E] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Gold divider */}
        <div className="gold-line mb-6" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#555] text-xs">
            © {currentYear} {CLINIC.name}. Все права защищены.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#555] text-xs hover:text-[#888] transition-colors">
              Политика конфиденциальности
            </a>
            <a href="#" className="text-[#555] text-xs hover:text-[#888] transition-colors">
              Публичная оферта
            </a>
            <a href="#" className="text-[#555] text-xs hover:text-[#888] transition-colors">
              Лицензии
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
