'use client'
import { motion } from 'framer-motion'
import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'gold', size = 'md', children, ...props }, ref) => {
    const base = 'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full cursor-pointer select-none'
    const sizes = {
      sm: 'px-5 py-2 text-sm',
      md: 'px-7 py-3 text-sm',
      lg: 'px-9 py-4 text-base'
    }
    const variants = {
      gold: 'bg-gradient-to-r from-[#C9A96E] to-[#E8D5A3] text-[#0C0C0C] hover:shadow-[0_0_30px_rgba(201,169,110,0.4)] hover:scale-105',
      outline: 'border border-[#C9A96E] text-[#C9A96E] hover:bg-[#C9A96E]/10 hover:scale-105',
      ghost: 'text-[#888888] hover:text-[#F5F5F5] hover:scale-105'
    }
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        className={cn(base, sizes[size], variants[variant], className)}
        {...(props as any)}
      >
        {children}
      </motion.button>
    )
  }
)
Button.displayName = 'Button'
export default Button
