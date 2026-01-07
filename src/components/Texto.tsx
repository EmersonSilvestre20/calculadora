import React from 'react'
const textVariants = {
  default: 'text-xl',
  muted: 'text-xl text-(--text-secondary)',
  heading: 'text-2xl',
  blast: 'text-3xl'
}
export default function Texto({
  as = 'span',
  variant = 'default',
  className,
  children = '',
  ...props
}) {
  return React.createElement(
    as,
    {
      className: ` ${textVariants[variant]} ${className || ''}`.trim(),
      ...props
    },
    children
  )
}
