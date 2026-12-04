'use client'

import { motion, viewport, fadeUp, fadeDown, slideFromLeft, slideFromRight, scaleUp, scaleFromCenter, blurIn, clipReveal, fadeIn, staggerContainer, staggerContainerFast, staggerContainerSlow, imageReveal } from '@/lib/motion'

const variants = {
  fadeUp,
  fadeDown,
  slideFromLeft,
  slideFromRight,
  scaleUp,
  scaleFromCenter,
  blurIn,
  clipReveal,
  fadeIn,
  imageReveal,
  staggerContainer,
  staggerContainerFast,
  staggerContainerSlow,
}

export default function AnimatedSection({ children, variant = 'fadeUp', className, style, as = 'div', delay, stagger }) {
  const v = variants[variant] || fadeUp

  const isStagger = variant.startsWith('stagger')
  const Tag = motion[as] || motion.div

  return (
    <Tag
      className={className}
      style={style}
      variants={v}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      {...(delay ? { transition: { delay } } : {})}
    >
      {children}
    </Tag>
  )
}

export function AnimatedItem({ children, variant = 'fadeUp', className, style, as = 'div', custom }) {
  const v = variants[variant] || fadeUp
  const Tag = motion[as] || motion.div

  return (
    <Tag className={className} style={style} variants={v} custom={custom}>
      {children}
    </Tag>
  )
}
