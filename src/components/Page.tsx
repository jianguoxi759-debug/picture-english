import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export function Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className={`mx-auto w-full max-w-3xl px-5 ${className}`}
    >
      {children}
    </motion.main>
  )
}
